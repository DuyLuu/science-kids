# SK-118 · Nợ ảnh sau đích: con trỏ ảnh mất, ảnh lệch khung/mờ/khó đọc, `cover_image` thiếu `alt`

Trạng thái: review (agent xong, tester đạt mọi tiêu chí trừ lượt iPhone 16: CoreSimulator chết giữa lượt 06/12; chạy lại gộp vào lượt test SK-119, commit SK-118 trước) · Ngày: 2026-12-06 · Phụ trách: dev (liệt kê) → content-editor + designer → dev (pipeline) → tester · Tester: tester
Nguồn: `docs/progress-2026-12-06.md` mục "Kế sau đích" (Duy duyệt làm tiếp 06/12, lượt 11); [SK-117](SK-117-discoverer-play-remaining-35.md) dòng nợ P4; luật ảnh `CLAUDE.md` (CC0/PD/CC BY, không AI).

## Mục tiêu
Trẻ không gặp ảnh trống, ảnh sai, ảnh lệch khung, mờ hoặc khó đọc ở 9 chỗ con trỏ ảnh mất và 3 ảnh designer đã ghi; mọi `cover_image` có `alt` cho VoiceOver.

## Người dùng
Trẻ cả 3 nhóm (Explorer, Discoverer, Scientist) mở bài có các ảnh trên; phụ huynh dùng VoiceOver.

## Phạm vi
- A (dev, bước đầu): chạy `validate` toàn gói, ghi vào mục "Danh sách" dưới đây đúng 9 dòng `image_reuse_target_missing` (file:dòng, khoá ảnh trỏ tới, bài nguồn mong đợi) và 2 dòng `cover_image` thiếu `alt`; với mỗi con trỏ, ghi gói `8c007520b447` hiện đang đưa gì cho app ở chỗ đó (không ảnh / ảnh khác / lỗi).
- B (content-editor): sửa 9 con trỏ trỏ đúng ảnh còn tồn tại (ưu tiên ảnh đã chuyển chỗ ở SK-117, ví dụ `tray_*` → `q*_*`); chỗ nào không còn ảnh hợp nghĩa thì ghi brief `[ảnh thật]`/`[hình vẽ]` cho designer. Viết `alt` EN + VI cho 2 `cover_image`.
- C (designer): `da-va-dat/09` `vocab.resin` cắt lại đúng khung; `tray_book` (*Hô hấp* 03) bỏ mảng mờ (cắt lại hoặc thay ảnh); `tray_blocked` (SK-117 bài 8) làm rõ ở cỡ thẻ (cắt sát chủ thể hoặc thay ảnh/vẽ lại); ảnh mới cho các con trỏ B không gỡ được.
- D (dev): `ids` nếu có khối mới, `validate`, `images check`, tts `--no-review` cho chữ mới (alt không đọc thì không cần), build `--min-app-version 0.4.0`, `check-pack`.
- E (tester): một lượt iPhone 16, tắt tiếng.

## Ngoài phạm vi
41 ảnh `image_small` cũ, `last_not_capstone`, `topic_play_variety`, file `own/` lô 4 (ticket P4 sau, chưa mở; mã SK-119 dùng cho audio); SK-112 mục E; đổi nội dung bài.

## Tiêu chí nghiệm thu
- [ ] `content-cli validate` toàn gói: `image_reuse_target_missing` = 0; luật mới `cover_image_alt_missing` (ảnh được `cover_image` trỏ phải có `alt` EN + VI) có test và báo 0 ở gói; 0 lỗi mới.
- [ ] `images check`: `vocab.resin` hết lệch; lệch khung ≤ 27 (mốc 28); `image_small` ≤ 43 (mốc dev đo 06/12).
- [ ] Ảnh mới/thay: CC0/PD/CC BY có `credit`, không AI, không chữ, không mặt trẻ nhận diện được; designer ghi nguồn.
- [ ] Tester mở bằng mắt (ảnh chụp từ pack hoặc simulator) `vocab.resin`, `tray_book`, `tray_blocked` ở cỡ thẻ và 9 chỗ con trỏ: đúng nghĩa câu, rõ chủ thể.
- [ ] Gói mới build, `check-pack` exit 0, số chủ đề/bài giữ 34/239.
- [ ] iPhone 16 (`3E0435D8…`), cờ SK-113: chơi trọn ≥ 1 bài có ảnh đã sửa (ưu tiên *Hô hấp* 03 hoặc SK-117 bài 8) và bộ UI SK116 quét nhãn không đỏ; 0 fail.

## Phụ thuộc
Không chạy `content-cli build`/`tts` khi ios-dev đang build/test.

## Danh sách (dev điền ở bước A)

Chạy 06/12 (dev): `validate content/explorer content/discoverer content/scientist` = 273 file, 0 lỗi, 853 cảnh báo; `images check content/images/{explorer,discoverer,scientist}`. Gói đối chiếu: `8c007520b447` (`content/.build/pack`, đọc `pack.json` từng chủ đề).

**Phát hiện chung:** cả 9 con trỏ chỉ là chữ trong `image.brief` ("Dùng lại hình `tray_*` ở bài X") đã cũ. Ảnh thật vẫn tồn tại và gói vẫn đưa đúng ảnh cho app ở cả 9 chỗ (có `asset`, đúng chủ thể): file chọn ảnh `content/images/**.json` của từng chỗ đã trỏ sang khoá còn sống (`same_as` hoặc `own`). Cảnh báo chỉ vì brief nhắc khoá cũ; sửa là sửa chữ brief, không đổi ảnh app thấy.

| # | File:dòng (brief) | Brief trỏ tới | Bài nguồn mong đợi | Gói 8c007520b447 đang đưa | Khoá/nguồn hiện có (gợi ý sửa brief) |
|---|---|---|---|---|---|
| 1 | `discoverer/da-va-dat/01-lam-quen-voi-da.md:469` (`q3.q3_iceberg`, quiz/2/options/1) | `tray_iceberg` @ `da-va-dat/vo-trai-dat` | tảng băng trôi trên biển | ảnh thật tảng băng (asset c765a294) | `q3.q3_iceberg` @ `nuoc-doi-dang/bang-tan-nuoc-dong-bang` (StockSnap CC0). Json ảnh đã `same_as` đó |
| 2 | `discoverer/dai-duong/04-ran-san-ho.md:566` (`q5.q5_icy`, quiz/4/options/0) | `tray_iceberg` | idem | ảnh tảng băng (asset c05d920d, cùng ảnh StockSnap, crop riêng) | brief: "ảnh StockSnap iceberg-ocean-SADCRYGJ8O" hoặc `q3_iceberg` bài băng tan |
| 3 | `discoverer/he-mat-troi/05-cac-hanh-tinh-da.md:103` (`w2.w2_ice`, warmup/1/options/1) | `tray_iceberg` | idem | ảnh tảng băng (asset 29cc1e97, cùng ảnh, crop riêng) | idem #2 |
| 4 | `discoverer/nuoc-doi-dang/03-bang-tan-nuoc-dong-bang.md:498` (`q3.q3_iceberg`, quiz/2/options/0) | `tray_iceberg` | idem | ảnh tảng băng (c765a294) | đây là **ảnh gốc**: sửa brief thành mô tả ảnh (bỏ "Dùng lại") |
| 5 | `.../03-bang-tan-nuoc-dong-bang.md:655` (`vocab.ice`, vocab/2) | `tray_iceberg` | idem | c765a294 (`same_as q3.q3_iceberg`) | `q3.q3_iceberg` cùng bài |
| 6 | `.../07-bang-o-hai-cuc-va-tren-nui-cao.md:407` (`q2.q2_iceberg`, quiz/1/bank/0) | `tray_iceberg` | idem | c765a294 (`same_as` bài băng tan) | `q3.q3_iceberg` @ `nuoc-doi-dang/bang-tan-nuoc-dong-bang` |
| 7 | `.../07-bang-o-hai-cuc-va-tren-nui-cao.md:600` (`vocab.iceberg`, vocab/1) | `tray_iceberg` | idem | c765a294 | idem #6 |
| 8 | `explorer/co-the-cua-em/02-bo-phan-ben-ngoai-co-the.md:413` (`q3.q3_mouth`, quiz/2/options/1) | `tray_mouth` @ `ho-hap/duong-di-cua-khong-khi` | hình miệng nhìn nghiêng | hình tự vẽ (asset 6acf81ae, `own/co-the-cua-em/mouth.5x2.jpg`) | `tray_mouth` đã bỏ hẳn ở Discoverer *Hô hấp* 02 (SK-117 ghi dòng 221); nguồn còn sống: `content/images/own/ho-hap/mouth-side.jpg` |
| 9 | `explorer/co-the-cua-em/03-bo-phan-ben-trong-co-the.md:464` (`q4.q4_mouth`, quiz/3/items/2) | `tray_mouth` | idem | hình tự vẽ (asset 8d471463, `own/ho-hap/mouth-side.jpg`) | idem #8, hoặc `q3.q3_mouth` @ `co-the-cua-em/bo-phan-ben-ngoai-co-the` (khung 5:2) |

Nhận xét: không chỗ nào mất ảnh (không ảnh/ảnh khác/lỗi = 0). Việc của B chỉ là viết lại brief 9 chỗ cho đúng khoá/nguồn còn sống; không cần ảnh mới, không cần designer cho mục này. Lưu ý #3: quan hệ "băng" ở hành tinh đá dùng tảng băng trôi (ảnh đúng chủ thể "băng"); content-editor cân nhắc có hợp nghĩa không.

**`cover_image` thiếu `alt` (2 bài):** `validate` không có mã nào báo việc này (không có luật `cover_image_alt`), tìm bằng grep frontmatter (`cover_image:`; toàn repo chỉ 2 bài dùng):
- `content/discoverer/dai-duong/08-sinh-vat-phu-du.md:11` `cover_image: learn.explore.explore_two_kinds`
- `content/explorer/goi-ten-va-nhom-dong-vat/07-con-trung-va-con-vat-nhieu-chan.md:11` `cover_image: learn.explore.explore_insects`

Lưu ý quan trọng cho B/D: `CoverImage` trong `packages/content-schema/schema/lesson.schema.json` (dòng 186) chỉ có `image_key` + `asset`, **không có trường `alt`**; markdown chỉ nhận chuỗi khoá (`convert.ts:1315`). Ảnh được trỏ đã có alt EN+VI riêng ở khối `explore_*` (vd `Two kinds of plankton, magnified many times` / `Hai loại sinh vật phù du, phóng to rất nhiều lần`; `A grasshopper on a leaf` / `Con châu chấu trên lá`). Hai hướng, dev đề xuất hướng 1 (không đổi schema, tương thích ngược với app đang có): (1) app lấy alt của chính ảnh được trỏ (alt đã có ở `learn.explore.*`), không cần trường mới, và thêm luật validate `cover_image_alt_missing` khi ảnh được trỏ thiếu alt; (2) thêm `alt` tuỳ chọn EN/VI vào `CoverImage` + frontmatter `cover_image_alt.en/.vi` (đổi schema: migration không cần, nhưng `ios-dev` phải đọc). Cần pm/ios-dev chốt hướng; nếu hướng 1 thì 2 bài đã đủ alt, mục này gần như không còn việc content.

**Mốc `images check` (06/12, trước khi sửa):** lệch khung **28** (cả 28 dòng ghi "lệch ×2", gồm `da-va-dat/09-nhieu-cach-tao-thanh-hoa-thach` `vocab.resin` 682×1024 dọc 2:3 vào khung 4:3 ngang, mất ~50% ảnh nếu lấp khung); `image_small` **43** (ticket ghi 41: lệch 2 so với lúc viết, tiêu chí "không tăng so với 41" nên đối chiếu 43 hay xác nhận 2 chỗ mới); `image_reused` 388 (places_in_lesson 220, option_and_card 75, twice_in_run 93); exit 0. Lưu ý: tiêu chí "lệch khung 0" cần xử lý cả 28, không chỉ `vocab.resin`; `tray_book` và `tray_blocked` không xuất hiện ở mã lệch khung/image_small (là vấn đề chất lượng hình, tester xem bằng mắt).

## Quyết định đã ghi
- (pm 06/12) Gộp mục 1–3 của "Kế sau đích" vào một ticket, một lượt test, một commit (theo lời main session).
- (pm 06/12, sau bước A) 9 con trỏ: gói đang đưa đúng ảnh ở cả 9 chỗ, chỉ brief cũ → content-editor sửa chữ brief, không đổi ảnh, không cần clip/build cho phần này. #3 (*Các hành tinh đá* w2 "băng") giữ ảnh tảng băng nếu content-editor thấy hợp nghĩa.
- (pm 06/12) `cover_image` alt: chọn **hướng 1** của dev, không đổi schema. Lý do: app chỉ dùng `cover_image` làm ảnh nhỏ cạnh tên bài ở danh sách chủ đề (`Lesson.swift:156`, không đọc alt), tên bài đã là nhãn VoiceOver; ảnh được trỏ đã có alt EN + VI ở khối `explore_*`. dev thêm luật validate `cover_image_alt_missing` (error) để chặn về sau. Không cần ios-dev.
- (pm 06/12) Lệch khung: mốc thật là 28 (không phải 0 như các lượt trước đo theo chủ đề). SK-118 chỉ sửa `vocab.resin`; 27 chỗ còn lại cùng `image_small` 43 chuyển sang ticket P4 sau (chưa mở). Mốc `image_small` lấy 43.
- (pm 06/12, sau tester vòng 1) Lỗi là hạ tầng (CoreSimulator chết, Mach -308, thiếu RAM), không phải code/nội dung; không tính là vòng lỗi. Duy ưu tiên ticket audio SK-119, nên không chạy lại riêng: lượt test SK-119 chạy thêm bộ SK-118 (`SK117DiscovererPlayUITests/testSolarLesson8ThreeBasketsToReward`, `SK116ArrangeLabelsUITests`, `ContentPackTests` gồm `builtPackOpens`) trên gói hiện hành, xác nhận 34 chủ đề / 239 bài từ manifest (log ContentPack ghi "33 topic(s)", cần đối chiếu); đạt thì commit SK-118 trước (danh sách file ở báo cáo tester), rồi SK-119. Trong lúc chờ, SK-119 không sửa các file của SK-118 (`tools/content-cli/README.md`, `src/validate/age-rules.ts`, `test/age-rules.test.ts`).
- (dev 06/12) Thêm luật `cover_image_alt_missing` (error, ở `/cover_image`) trong `tools/content-cli/src/validate/age-rules.ts` (`checkCoverImage`): hình bìa thiếu hoặc rỗng `alt.en`/`alt.vi` thì lỗi; khoá không tồn tại vẫn là `cover_image_unknown`. Thêm 1 test trong `test/age-rules.test.ts` (dương + âm, 633 test: 632 pass; 1 fail là test thời gian D5 "dưới 3 giây" lệch 3,06 s do máy đang bận, chạy lại riêng thì pass) và dòng mã trong README. Validate 2 bài dùng `cover_image`: 0 lỗi.
- (content-editor 06/12) Đã sửa 9 brief `image.brief` (chỉ chữ brief, không đổi ảnh/alt/chữ trẻ đọc): `da-va-dat/01:469`, `dai-duong/04:566`, `he-mat-troi/05:103`, `nuoc-doi-dang/03:498` (ảnh gốc, bỏ "Dùng lại"), `nuoc-doi-dang/03:655`, `nuoc-doi-dang/07:407`, `nuoc-doi-dang/07:600`, `explorer/co-the-cua-em/02:413` (ảnh gốc, `[hình vẽ]`), `explorer/co-the-cua-em/03:464`. Chưa chạy `validate` (cần dev/tester xác nhận `image_reuse_target_missing` = 0).
- (designer 06/12, mục C) `vocab.resin` (`da-va-dat/09`): giữ ảnh USDAgov (Public domain, Wikimedia Commons, `Cedar_Fire-California_(20160824-FS-LSC-1116).jpg`), đặt `crop` {left 0, top 0.38, width 1, height 0.5} trong `content/images/discoverer/da-va-dat/nhieu-cach-tao-thanh-hoa-thach.json`: dải ngang 682×511 (4:3) quanh cục nhựa cam; `images check` da-va-dat lệch khung 0, hết cảnh báo `vocab.resin` (cả `q4.q4_resin` same_as). Cạnh dài 682 > 600 nên không thêm `image_small`. Đã `images fetch` file này.
- (designer 06/12, mục C) `tray_book` (*Hô hấp* 03): mảng mờ là điểm sáng blur trên bìa, lại phóng to từ bản 768 nên mềm. Vẽ lại giấy cắt style E, không blur: ván bàn là dải giấy nâu, quyển truyện mở úp hai mảnh bìa chàm, gáy chàm sẫm, mép trang kem, một dải vàng hoè (không phải chữ). Vẽ tay (`own`, Science Kids), không nguồn ngoài. Hai khổ cùng hình: `content/images/own/ho-hap/tho-khi-chay-nhay.arrange.tray_book.jpg` (vuông 1024, thẻ Chơi) và `content/images/own/ho-hap/book.jpg` (4:3, `q1.q1_reading`, để hai chỗ cùng nét). Mã: `design/illustrations/ho-hap/sk118.mjs`, SVG ở `design/illustrations/ho-hap/svg/tho-khi-chay-nhay.{arrange.tray_book,q1.q1_reading}.svg`. Alt giữ nguyên nghĩa ("A book on a table"), không cần đổi.
- (designer 06/12, mục C) `tray_blocked` (*Nhật thực và nguyệt thực* 08): khó đọc vì khung 640 để ngón cái nhỏ giữa đồng và tóc bạn nhỏ. Cắt lại cùng mảnh giấy cắt ở khung 400 (x0 425, y0 270) trong `design/illustrations/he-mat-troi/sk117.mjs` hàm `blocked()`: ngón cái và quầng đèn chiếm giữa khung, bỏ tóc. Tệp: `content/images/own/he-mat-troi/nhat-thuc-va-nguyet-thuc.tray.tray_blocked.jpg` (1024×1024), SVG cùng tên ở `design/illustrations/he-mat-troi/svg/`. Alt không đổi nghĩa.
- (designer 06/12) Đã `images fetch` cho 3 file chọn ảnh (da-va-dat/nhieu-cach-tao-thanh-hoa-thach, ho-hap/tho-khi-chay-nhay, he-mat-troi/nhat-thuc-va-nguyet-thuc); chưa build/tts. `images check` từng chủ đề: da-va-dat lệch khung 0 · image_small 8; ho-hap lệch 0 · image_small 7; he-mat-troi lệch 0 · image_small 0.
- (dev 06/12, bước D) Diff content-editor + designer còn nguyên (7 file .md, 1 json, 3 jpg own). `validate` explorer + discoverer + scientist `--min-app-version 0.4.0`: **0 lỗi**, 562 cảnh báo (261 md_needs_check, 106 arrange_label_long, 52 topic_play_repeat, 42 key_point_picture, 20 topic_quiz_same_sequence...); `image_reuse_target_missing` **0**, `cover_image_alt_missing` **0**. `images check` toàn gói: lệch khung **27** (28 trước, hết `vocab.resin`), `image_small` **43** (không đổi), `image_reused` 388, exit 0. Không chữ đọc mới: `import` rồi `tts --no-review` en + vi theo chủ đề chỉ để dựng JSON từ cache, không sinh clip mới. `build --min-app-version 0.4.0`: 34 chủ đề · 239 bài, content_version `0c8f9aab8c8f` (trước `8c007520b447`), 5659 ảnh, 58 Image chưa có ảnh (như cũ), 24478 clip en + 24901 clip vi; `check-pack.sh` OK (exit 0, 0 lỗi ảnh). Không commit.

## Thảo luận

- (tester 06/12, 1 lượt) → ios-dev / pm: **chưa đạt tiêu chí cuối (iPhone 16)**. Đạt: review diff, `npm test` content-cli 632/633 (1 fail là test thời gian D5 "dưới 3 giây" 3,15 s, máy bận, không liên quan SK-118), xem ảnh `tray_book`, `book`, `tray_blocked`, `vocab.resin` (asset 9065d9c0 trong gói `0c8f9aab8c8f`) đều đúng nghĩa, rõ chủ thể, không chữ, không mặt trẻ. Không đạt vì môi trường: `xcodebuild test` (UDID 3E0435D8, swap free ~0,84 GB trước khi chạy) báo `Failed to install or launch the test runner ... Invalid device state ... Mach error -308 server died`; CoreSimulator chết giữa lượt, test runner UI không cài được, SK116 + SK117 `testSolarLesson8ThreeBasketsToReward` KHÔNG chạy. ContentPackTests: 9/10 pass, `builtPackOpens` bị ngắt khi simulator restart (không phải lỗi assert). Gói app dùng đúng `0c8f9aab8c8f` (33 topic hiển thị, 55038 asset). Không chạy lại theo luật 1 lượt; cần lượt mới khi máy rảnh RAM. Chưa commit.

- (content-editor 06/12) → pm: #3 *Các hành tinh đá* w2 "ice" (đáp án sai, feedback "Ice floats on the sea, above the crust"). Ảnh tảng băng trôi trên biển hợp nghĩa câu này (băng nổi trên biển), nên giữ nguyên, không đề xuất đổi. Chỉ sửa brief.

- (tester 06/12, lượt 2, iPhone 16 3E0435D8, SK_MUTE_AUDIO=1) SK-118: phần của SK-118 trong lượt chung **đạt**: `SK117DiscovererPlayUITests/testSolarLesson8ThreeBasketsToReward`, `SK116ArrangeLabelsUITests` (cả lớp, gồm Discoverer/Explorer/Scientist board), `ContentPackTests` 16/16 gồm `builtPackOpens`. 0 fail ở các test đó. Giải thích "33 topic(s)": manifest gói `4a9ddf511114` có 34 chủ đề / 239 bài (đếm từ pack.json từng chủ đề); app ghi 33 vì `an-uong-lanh-manh` archived bị bỏ (log "left out: archived", SK-062), không phải thiếu. Chưa commit vì lượt chung có 1 fail của SK-119 (xem ticket SK-119); lỗi đó không liên quan SK-118.

## Câu hỏi còn mở
