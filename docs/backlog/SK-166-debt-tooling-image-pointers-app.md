# SK-166 · Nợ máy kiểm, con trỏ ảnh và app sau soi (A5c, chung Discoverer + Scientist)

Trạng thái: done (pm nghiệm thu 11/12, commit `07ab7bd`) · Ngày: 2026-12-11 · Phụ trách: pm (bước 0, chốt từng dòng nợ) → dev (số trước + máy kiểm) ∥ designer (con trỏ ảnh, ảnh máy đo, `openTop`) ∥ ios-dev (app) → dev (build) → tester · Tester: tester

Nguồn:
- `docs/autopilot.md` dòng A5 (các đoạn "Thêm 09/12 lô 7" tới "Thêm 11/12 SK-164") và dòng A5b (nợ mới SK-165).
- [SK-164](SK-164-explorer-debt-after-review.md) Thảo luận "dev số trước" mục 4 (bảng đủ 19 chuỗi `same_as`, nay còn 17) và Quyết định "Khoảng trống giữa bong bóng mascot và giỏ"; [SK-165](SK-165-explorer-play-variety.md) Quyết định cuối (`same_as` chết chỉ `build` bắt) và mục "Nợ không chặn".
- [SK-118](SK-118-image-debt-after-target.md) Quyết định pm 06/12 (mốc lệch khung 27, `image_small` 43); [SK-128](SK-128-content-cli-terms-report-rubric-warnings.md) nợ ("chuyển `rubric_*` sang error sau các lô").
- Nợ máy và app từ lô viết lại: [SK-151](SK-151-rewrite-scientist-5-earth-history.md) (ô `stack` cắt mép, `sk151-l6-02-play`), [SK-154](SK-154-rewrite-scientist-6-inheritance-adaptation.md) (`audio-opus.test.ts`, `Package.swift` SKKit), [SK-156](SK-156-rewrite-scientist-9-warming-planet.md) (`run-vi.sh` không khoá), [SK-158](SK-158-rewrite-discoverer-12-light-shadows-rainbows.md) và [SK-160](SK-160-rewrite-discoverer-14-protecting-nature.md) (`multi_choice` một đáp án mà "Pick all"), [SK-161](SK-161-review-explorer-1-3-animals-habitats-food-chains.md) (test chập chờn).
- Memory `image-policy` (ảnh CC0/PD/CC BY, không AI).

## Vì sao tách ba ticket (pm 11/12)
Nợ A5 phần Discoverer, Scientist gom được khoảng **90 dòng** (bảng dưới): khoảng 30 bài Discoverer chạm chữ, khoảng 10 bài Scientist, khoảng 37 chỗ cần ảnh mới, 17 chuỗi `same_as`, 10 việc máy kiểm và app. SK-164 (15 bài, 3 phiên content-editor) đã mất ba lượt máy; gộp hết vào một ticket sẽ là 7 phiên content-editor và một lượt máy quá dài. Tách theo loại nợ rồi theo nhóm:
- **SK-166 (ticket này): máy kiểm, con trỏ ảnh, ảnh máy đo, app.** Không đổi chữ bé nghe nên không cần TTS. Làm trước vì (1) kiểm `same_as` chết trong `images check` phải có trước khi SK-167, SK-168 đổi khoá ảnh; (2) khoá chống chạy trùng `run-vi.sh` phải có trước hai lượt TTS sau; (3) dev đo số trước cho cả ba ticket một lần.
- **[SK-167](SK-167-scientist-debt-after-rewrite.md): nợ nội dung và ảnh Scientist** (nhỏ, khoảng 10 bài; có hai lỗi chạm luật nhạy cảm: `q4_fur` nghe như Lamarck, kịch bản tháo nước đầm lầy than bùn). Làm thứ hai.
- **[SK-168](SK-168-discoverer-debt-after-rewrite.md): nợ nội dung và ảnh Discoverer** (lớn nhất, khoảng 30 bài, 5 phiên content-editor). Làm thứ ba.

## Mục tiêu
Team có máy kiểm bắt được lỗi trước khi build (con trỏ ảnh chết, chuỗi `same_as`, `multi_choice` một đáp án), pipeline TTS không chạy trùng, test content-cli xanh ổn định, mọi con trỏ ảnh Discoverer/Scientist trỏ thẳng ảnh gốc, ảnh lệch khung và ảnh nhỏ đã sửa hoặc có lý do, và hai lỗi app (ô `stack` cắt mép, khoảng trống bong bóng và giỏ) đã xử, để hai ticket nội dung SK-167, SK-168 chạy trên nền sạch.

## Bảng nợ A5 phần Discoverer, Scientist (pm gom 11/12 bằng đọc tài liệu; số dòng file có thể đã trôi, dev và editor đọc lại trước khi sửa)

| Nhóm | Số dòng | Ticket | Ghi chú |
| --- | --- | --- | --- |
| Nội dung K Discoverer (chữ, không cần ảnh mới) | ~26 | SK-168 | *Bảo vệ thiên nhiên* O4, O5 ×6, O14 ×2, O20, O32 ×6, O33 ×2, `02:389`, `05:165`, `02:142`; *Ánh sáng* `03:139`, ghi chú "mọi vật" ×6; *Âm thanh* `07:36`, `fact` ×3; *Cây sống* `02` câu gỗ đỏ, `03:195` G5 |
| Nội dung K Scientist (chữ) | ~8 | SK-167 | #9 `07` đoạn 5, `08` so sánh nước có ga, `08:224` `rubric_lead_sentence`, `07` `experiment_material_count`, `02` ba dòng `>` + ghi chú `:721` (đi cùng `read_p4`); `di-truyen-va-thich-nghi/06` nguồn rùa biển; `lich-su-trai-dat…/03` ý 3 ghép |
| K11 / K10 cần ảnh mới Discoverer | ~26 chỗ | SK-168 | *Nước đổi dạng* 5 nhãn (`04` q2 ×2, `06` q3, `07` q1 ×2); *Ánh sáng* 7 câu; *Âm thanh* 4; *Bảo vệ thiên nhiên* O30 5 chỗ; *Cây sống* 5 (`01` q3 cactus, `08` q4 spider plant, `06` q4, `03` q3 moonlight, `02` `q3_soil`) |
| K11 / K10 cần ảnh mới Scientist | ~11 chỗ | SK-167 | #9 `01` q5 ×2 + thẻ than ×2, `03` `q5_fish`, `04` thẻ tảo, **`q4_fur`**, `q1_float`, `q3_wing`, `07` q3, `q5_same`, **`08` q5**; hình `02` `read_p4` vẽ lại 2 : 3 |
| K14 `--unbold group` | 3 bài | SK-167 (2), SK-168 (1) | `vong-doi-va-sinh-san/08` 7, `da-dang-su-song/06` 5; `ho-hap/03` 8 |
| Chuỗi `same_as` | 17 (Discoverer 16, Scientist 1) | **SK-166** | bảng SK-164 dev số trước mục 4, dòng 1–16 và 19 |
| `same_as` chết không bị `images check` bắt (nợ mới SK-165) | 1 việc | **SK-166** | dev thêm kiểm |
| `image_reuse_target_missing` | 2 | **SK-166** (đo) → SK-168 (brief) | *Sông hồ* `01:410`, `06:330` trỏ `q2_cloud` |
| Lệch khung | mốc 27 (06/12) | **SK-166** | 24 dòng `noi` Explorer đã trả ở SK-164; **phần Discoverer/Scientist chưa ai đếm lại** |
| `image_small` | mốc 43 (06/12) | **SK-166** | Explorer 0; biết chắc *Đại dương* `05` `q3_jelly`, `q4_black`; SK-120 đổi kích cỡ WebP nên **cần đo lại** |
| File `own/` lô 4 không còn dùng | chưa đếm | **SK-166** | xoá nếu 0 chỗ trỏ |
| Mục thừa `vocab.ancient` (`su-song-dau-tien.json`) | 1 | **SK-166** | JSON ảnh |
| `multi_choice` một đáp án mà "Pick all" | ≥ 5 (*Ánh sáng* `01`, `05`, `08` q3; *Bảo vệ thiên nhiên* `02:391`, `06:387`) | **SK-166** (luật + quyết định) → SK-167/168 (sửa chữ nếu pm chọn đổi) | `instruction` nằm trong md, không phải app |
| `last_not_capstone`, `topic_play_*` Discoverer/Scientist | chưa đếm | **SK-166** (đo) | đổi dạng Chơi là ticket riêng (tiền lệ SK-165) |
| `same-root-en.txt` thêm `bacterium/bacteria` | 1 | **SK-166** | có thể đổi số K14 Scientist |
| `run-vi.sh` khoá chống chạy trùng | 1 | **SK-166** | |
| `audio-opus.test.ts` đỏ 3 ca + "validate dưới 5 giây" chập chờn | 1 | **SK-166** | |
| `rubric_*` warning → error (nợ SK-128) | 1 quyết định | **SK-166** bước 0 | GĐ 2 đã xong 228/228 bài |
| Ô trống đầu hàng dưới bảng `stack` cắt mép trái | 1 | **SK-166** ios-dev | `sk151-l6-02-play` |
| `swift test` SKKit trên macOS lỗi `Package.swift` | 1 | **SK-166** ios-dev | `Sync` macOS 10.13 vs `Auth` macOS 13.0 |
| `openTop` khoảng trống bong bóng và giỏ ~57 pt (nợ mới SK-165) | 1 | **SK-166** designer (+ ios-dev nếu đổi token) | canvas `Explorer-Play-OneBasket` |
| `image_reused` *Hệ Mặt Trời* 54, *Đại dương* 38; `arrange_layout_mismatch` *Cây sống* `04:502`, `06:481`; K6 "but" *Ánh sáng* `04`, `08`; `06` "fluffy" Scientist; ghép ý gap 1–2 | ~8 | nhận lại (đã nhận ở lô) | bước 0 SK-166 xác nhận, không làm |
| Animation thẻ bay vào chậu `ac525b2` trên iPad; SK-112 mục E | 2 | **chuyển đi** (giữ A5) | cần simulator iPad; luật một simulator iPhone 16 |

Ngoài bảng (Explorer, giữ ở A5): `noi/04`, `ct/03` chưa có lưới 16 cột; `cay-quanh-em/07` q3, `q4_lake`, `q4_old`; `tt/06` `option_and_card` 2.

## Phạm vi (SK-166)

**1. Máy và pipeline (dev; không sửa `content/` trừ `ids`)**
- **Số trước** trên HEAD sau commit SK-165 (`dc8a0a2` hay commit chốt lượt sau đó), **cho cả ba ticket**, dán vào Thảo luận:
  - `validate content --min-app-version 0.4.0 --key-points`: bảng số cảnh báo theo mã × chủ đề cho Discoverer 14 chủ đề và Scientist 9 chủ đề (ít nhất `key_point_picture`, `topic_play_repeat`, `topic_play_variety`, `topic_last_not_capstone`, `arrange_layout_mismatch`, `image_reuse_target_missing`, `rubric_*`, `md_needs_check`).
  - `images check` theo chủ đề Discoverer, Scientist: lệch khung, `image_small`, `image_reused` (ba loại), số file; **liệt kê từng dòng lệch khung và `image_small`** (khoá, kích cỡ, khung).
  - Quét `same_as` toàn `content/images/` (chết, chuỗi): xác nhận 17 chuỗi còn đúng danh sách SK-164.
  - `terms --group discoverer`, `terms --group scientist` (mặc định và `--unbold group`): bài vượt trần.
  - Đếm `multi_choice` có đúng một đáp án đúng ở Discoverer, Scientist (bài, câu, `instruction`).
  - Grep `Cốt-xta` trong `content/**/*.md` (pm thấy 0 ngoài `.audio`: xác nhận để gỡ khỏi nợ); grep hai con trỏ `q2_cloud` *Sông hồ*.
  - File trong `content/images/own/` không còn chỗ trỏ (liệt kê, kích cỡ).
- **`images check` bắt `same_as` chết** (error, như `build`) và **chuỗi `same_as`** (warning `same_as_chain`, in gốc đề xuất). Test dương + âm trong `tools/content-cli/test/`.
- **Luật `multi_choice_single_correct`** (warning): `multi_choice` có đúng một đáp án đúng mà `instruction` là "Pick all…". Làm sau khi pm chốt hướng ở bước 0.
- **`run-vi.sh` khoá chống chạy trùng** (file khoá có PID; lần chạy thứ hai thoát mã khác 0 và in PID đang chạy; khoá tự gỡ khi tiến trình chết).
- **Test content-cli:** `audio-opus.test.ts` 3 ca "so với mẫu Duy đã nghe" (`:215`, MD5 PCM mẫu VI 1–3, đỏ từ `a5b88a1`): sửa test hay mẫu cho đúng ý (không xoá ca); "validate dưới 5 giây" chập chờn khi chạy gộp: nới ngưỡng có lý do hay tách khỏi chạy gộp.
- `same-root-en.txt` thêm `bacterium/bacteria`; ghi bài nào đổi K14.
- Nếu pm chốt ở bước 0: chuyển một số mã `rubric_*` sang error (chỉ mã đang 0 toàn kho).

**2. Ảnh (designer; chỉ JSON chọn ảnh, `content/images/own/`, hình giấy cắt, canvas)**
- 17 chuỗi `same_as` (Discoverer 16, Scientist 1): trỏ thẳng gốc (`DT` `tray.tray_mountain`, `DT` `tray.tray_island`, `GS` `tray.tray_white_cloud`, `mat-troi-o-giua` `learn.read.read_p2`). Khoá trung gian giữ nếu bài của nó còn dùng. Grep `same_as` và brief "Dùng lại hình" trước khi bỏ khoá nào (bài học E2).
- Lệch khung và `image_small` Discoverer/Scientist theo danh sách dev: crop lại hoặc thay ảnh **cùng nội dung** (CC0/PD/CC BY, không AI); dòng nào phải đổi nội dung ảnh (đổi `alt` theo nghĩa, hay chữ bé nghe tả ảnh) thì chuyển SK-167/SK-168, ghi ở Thảo luận. Đo tỉ lệ ảnh sau crop trước khi ghi khung.
- Mục thừa `vocab.ancient` (`su-song-dau-tien.json`): bỏ nếu 0 chỗ trỏ.
- File `own/` lô 4 không còn dùng: xoá sau khi dev xác nhận 0 chỗ trỏ.
- **`openTop`** canvas `Explorer-Play-OneBasket` (và bản Discoverer nếu có): xem lại khoảng `gap` 12 + `openTop` 22 + vành nắp (~57 pt); đổi nếu được mà vẫn đúng style E, ghi số mới vào token/spec; không đổi thì ghi lý do.

**3. App (ios-dev; chỉ `apps/ios`)**
- Ô trống đầu hàng dưới của bảng `stack` bị cắt mép trái (`sk151-l6-02-play`): sửa, UI test chụp và khẳng định khung ô nằm trọn trong màn.
- `Package.swift` SKKit: `swift test` chạy được trên macOS (đồng bộ `platforms`), không đổi hành vi iOS.
- Nếu designer đổi `openTop`: áp token, `OneBasketBubbleFitTests` vẫn 0 cắt.

**4. Tester**
- Review diff dev (luật mới có test dương + âm, `run-vi.sh` khoá thử bằng hai lần chạy giả), ios-dev, designer (con trỏ, giấy phép, mở bằng mắt mọi ảnh mới/crop mới).
- Một lượt iPhone 16 sau build: ảnh ở các chỗ đổi con trỏ vẫn hiện đúng (mẫu: mỗi gốc một chỗ), bảng `stack` `sk151-l6-02`, màn giỏ một giỏ nếu `openTop` đổi.

## Ngoài phạm vi
- Mọi sửa chữ bé đọc hay nghe Discoverer, Scientist: SK-167, SK-168 (kể cả `instruction` của `multi_choice` nếu pm chọn đổi).
- Ảnh mới đổi nội dung (K11, `read_p4`, `q4_fur`…): SK-167, SK-168.
- Đổi dạng Chơi hay lộ trình chủ đề dù `topic_play_*`/`last_not_capstone` cho thấy cần: pm chốt ở bước 0, cần đổi thì mở ticket riêng (tiền lệ SK-165).
- iPad (animation `ac525b2`, SK-112 mục E): giữ A5, cần lượt simulator iPad riêng.
- Nợ Explorer còn ở A5 (lưới 16 cột `noi/04`, `ct/03`, `tt/06` `option_and_card`).
- Upload R2, production, máy thật.

## Nhịp
1. **Bước 0:** dev số trước (mục 1, gạch đầu) ∥ designer đọc mục 2, ước số ảnh cần ∥ ios-dev đọc hai lỗi app, đề xuất cách sửa và test. Ghi vào Thảo luận; chưa sửa.
2. pm chốt từng dòng nợ ở Quyết định: sửa ở SK-166 / chuyển SK-167 hay SK-168 / nhận lại có lý do; chốt hướng `multi_choice`, `rubric_*` → error, `topic_play_*`/`last_not_capstone`.
3. dev máy kiểm ∥ designer ∥ ios-dev code (`build-for-testing` thôi; không build khi dev chạy pipeline).
4. dev `validate`, `images check`, `build` 6 bước (không TTS vì không đổi chữ; nếu có clip mới thì một bản `run-vi.sh` có khoá mới).
5. Tester review + một lượt iPhone 16 → pm nghiệm thu → commit một lần.

## Tiêu chí nghiệm thu

**Bước 0**
- [x] Thảo luận có bảng số trước của dev (mục 1) cho Discoverer, Scientist, và Quyết định có dòng pm cho **mỗi** dòng của bảng nợ trên: sửa ở đâu (SK-166/167/168) hoặc nhận lại (lý do) hoặc chuyển đi. Số lệch khung, `image_small`, `multi_choice` một đáp án, `topic_play_*`, `last_not_capstone`, `own/` là số máy, không phải số ước. (dev số trước trên `51d7239`; phiên chính chốt bước 0; pm gom ở Quyết định 11/12.)

**Máy kiểm**
- [x] Tạo một `same_as` chết giả trong bản chép thư mục ảnh → `images check` exit khác 0, in `file:khoá`; một chuỗi giả → warning in gốc đề xuất. Test content-cli có hai ca này. (`test/same-as.test.ts` 4 ca; tester thử thật trên bản chép `khung-long`: 3 dòng chết, exit 1.)
- [x] `images check` toàn `content/images/` sau sửa: `same_as` chết 0, chuỗi **17 → 0** (dán danh sách trước). (Danh sách 17 ở "dev số trước" mục 3.)
- [x] `multi_choice_single_correct` có test dương + âm; số máy toàn kho dán trước → sau (sau = số pm nhận lại hoặc số SK-167/168 sẽ sửa). (Trước: không có luật; sau: 32 = SK-167 7 + SK-168 25.)
- [x] `run-vi.sh` chạy lần hai khi lần một đang chạy → thoát khác 0, in PID lần một; tiến trình một chết thì lần chạy mới không bị khoá (tester thử bằng lệnh giả không gọi TTS thật). (exit 3, in `PID 77390`; khoá chết tự gỡ.)
- [x] `npm test` content-cli chạy gộp một lần: 0 đỏ (ghi số pass); `audio-opus.test.ts` ba ca mẫu VI xanh có lý do ghi ở Thảo luận. (809 pass = 789 bộ chính + 20 `audio-opus` chạy riêng; lý do tách ở "dev máy kiểm" Bổ sung; nguyên nhân gốc còn nợ, xem Quyết định.)
- [x] `same-root-en.txt` có `bacterium/bacteria`; bảng bài đổi K14 (nếu có) dán vào Thảo luận; không bài nào tăng K14 vì sửa này. (Đã có từ SK-154 `99593bb`; không đổi, K14 không bài nào đổi.)

**Ảnh**
- [x] Lệch khung Discoverer/Scientist **về 0** hoặc mỗi dòng còn lại có lý do ở Quyết định (hoặc chuyển SK-167/168 vì đổi nội dung); `image_small` **không tăng** so số trước và mỗi dòng còn lại có lý do. Dán số theo chủ đề trước → sau. (Lệch khung 0 → 0; `image_small` 42 → 4, 4 dòng `khung-long` chuyển SK-168.)
- [x] `image_reuse_target_missing` toàn kho = 0, hoặc hai dòng *Sông hồ* đã chuyển SK-168 (brief là chữ của content-editor).
- [x] Ảnh mới hay crop mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; tester mở bằng mắt từng ảnh, ghi kết luận. (Mới: CC BY 4.0 bình khí, CC BY 2.5 tranh Antón; ba góp ý ảnh chuyển SK-168.)
- [x] File `own/` không dùng: danh sách đã xoá, `grep` tên file toàn `content/` = 0; `vocab.ancient` bỏ hoặc có lý do. (Xoá 60, giữ `ho-hap/crayons.jpg` có lý do; `vocab.ancient` đã bỏ.)
- [x] `openTop`: số mới trên canvas + token, hoặc lý do giữ ở Quyết định. (22 → 8, hai canvas OneBasket và `OneBasketLayout.openTop`.)

**App**
- [x] Bảng `stack` `sk151-l6-02`: UI test khẳng định ô đầu hàng dưới nằm trọn trong vùng an toàn; tester xem ảnh chụp. (`SK166StripEdgeUITests` 1/1 ở vòng 3, `build/sk166-r3.xcresult`; phiên chính xem diff `ArrangeHoleProbe` và ảnh `sk166-stack-02-end`.)
- [x] `swift test` (thư mục SKKit) chạy trên macOS không lỗi `Package.swift`; test SKKit qua `xcodebuild` trên iPhone 16 vẫn xanh. (`SKKIT_PORTABLE=1 swift test` 205 pass, 5 module; DesignSystem, AudioKit, LessonPlayer chỉ chạy qua xcodebuild, xem Quyết định.)

**Build, test, kết thúc**
- [x] `validate` toàn kho 0 lỗi; `build` 6 bước exit 0; hash gói phẳng và tách trước → sau. (Phẳng `cd2abadcdee5` → `1196abd6afcb`; tách `8c3a62baeff6` → `d0637825415c`.)
- [x] Một lượt iPhone 16 (tắt tiếng SK-113, `pgrep -x xcodebuild` rỗng trước; ghi `memory_pressure` và đĩa trước/sau theo Quyết định (a) SK-164): `ContentPackTests`, `SK116ArrangeLabelsUITests`, UI test `stack` mới, `OneBasketBubbleFitTests` (nếu `openTop` đổi), mẫu ảnh con trỏ đổi xanh. (Lượt 1 39/40, lỗi duy nhất ở test mới; lượt 2 `OneBasketSessionTests` 10/10; vòng 3 `SK166StripEdgeUITests` 1/1. Mẫu ảnh con trỏ chỉ kiểm qua `ContentPackTests` + `images check`, chụp màn chuyển SK-167/168: xem Quyết định.)
- [x] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-166`; không push. (commit `07ab7bd`)
- [x] pm cập nhật `autopilot.md` (A5c, A5 gỡ dòng đã trả), `progress-<ngày>.md`; số trước chép sang SK-167, SK-168 mục Nguồn.

## Phụ thuộc
- SK-165 commit (`dc8a0a2`) trước; số trước đo trên HEAD sau đó.
- SK-167, SK-168 chờ SK-166 commit (máy kiểm `same_as`, khoá `run-vi.sh`); bước 0 đọc bài của SK-167 có thể chạy song song với bước 3–4 của SK-166 (chỉ đọc, không sửa).
- Một simulator iPhone 16; không chạy `build`/`tts` khi ios-dev đang build hay tester đang test.
- Không có việc thuộc "Phải hỏi Duy" (không tiền, không pháp lý, không production).

## Quyết định đã ghi
- (pm 11/12) Tách A5 phần Discoverer, Scientist thành SK-166 (máy, con trỏ ảnh, app), SK-167 (Scientist), SK-168 (Discoverer); lý do ở mục "Vì sao tách ba ticket".
- (pm 11/12) 17 chuỗi `same_as` làm ở SK-166, không chia theo nhóm: cùng một kiểu sửa JSON, cùng gốc (`DT`, `GS`), đi chung với kiểm mới của `images check`.
- (pm 11/12) Đề xuất trước cho bước 0, chờ số dev: `multi_choice` một đáp án giữ dạng nhiều lựa chọn (bé tự quyết có bao nhiêu đáp án là một phần điều hỏi) nhưng `instruction` đổi sang câu không hứa "nhiều" (ví dụ "Pick every right answer."); câu nào không cố ý thì đổi sang `single_choice`. Chốt cuối sau khi có số và ý content-editor.
- (phiên chính 11/12, bước 0) Chốt từng dòng nợ ở Thảo luận "phiên chính chốt bước 0": `multi_choice` đổi `instruction` thành "Pick the right answer or answers." (sửa chữ SK-167 7 câu, SK-168 25 câu); 5 mã `rubric_*` (gồm `number_density`) thành error, `term_ceiling`, `lead_sentence` giữ warning; ngưỡng "validate dưới 5 giây" → 8 s; `bacterium/bacteria` và "Cốt-xta" gỡ khỏi nợ; `image_reuse_target_missing` 2, `alt_words_en` 9 → SK-168; `topic_play_repeat` 14, `topic_play_variety` 2, `topic_last_not_capstone` 3, `topic_quiz_same_sequence` 20, `topic_format_unused` 5, `warmup_same_format` 7, `arrange_layout_mismatch` 4 (Discoverer) → A5, ticket riêng sau SK-168; `image_reused` *Hệ Mặt Trời*, *Đại dương* nhận lại; iPad giữ A5. pm đọc lại, không đổi mục nào.

**pm nghiệm thu 11/12: done, commit `07ab7bd`.**
- (pm 11/12) **`arrange_label_long` Scientist 87 và Discoverer 3: nhận lại, không sửa chữ.** Quét `SK116` trên iPhone 16: Scientist 87 nhãn vượt ngưỡng đều hiện trọn, 0 cắt, dài nhất hiện trọn EN 42 / VI 46; Discoverer 3 nhãn vượt hiện trọn (EN 26 / VI 28). Ngưỡng 22/21 là ước theo cỡ chữ, thấp hơn đo thật. **Dev nâng `authoring.arrange_label_max_chars` nhóm Scientist ở SK-167** (phần dev, đi cùng A1; để đệm dưới số đo, ví dụ EN 38 / VI 42, dev chọn và ghi lý do); Discoverer giữ ngưỡng (chỉ 3 dòng, đo 26/28 sát ngưỡng). Lý do giao SK-167 thay vì ticket tooling riêng: dev đã chạy `validate` ở SK-167, đổi một dòng `rules.json` không cần lượt máy.
- (pm 11/12) **`play_message_long` còn 1** (`cac-vi-sao-va-vu-tru/04:242`, `done` EN 80 > 78): nhận lại; quét `SK116` đo `messages.done` 0 vấn đề. Hai dòng `feedback` thẻ đã hết nhờ luật không đếm `feedback` ở `check_all`.
- (pm 11/12) **Chưa kiểm bằng mắt màn một giỏ với `openTop` 8:** nhận, không chặn. Đã có `OneBasketBubbleFitTests` 2/2 và `OneBasketSessionTests` 10/10 xanh, canvas và code khớp số. Chuyển **SK-167** lượt iPhone 16: thêm `SK071OneBasketUITests` (một lần), tester xem ảnh khoảng bong bóng → vành giỏ và nắp rơi.
- (pm 11/12) **Chưa chụp màn từng gốc `same_as`:** nhận, không chặn. Con trỏ đã kiểm bằng `images check` (chết 0, chuỗi 0) và `ContentPackTests` 16/16 trên gói mới; chỉ đổi dòng `same_as`, ảnh đích không đổi. Chuyển chụp mẫu: **SK-168** lượt máy chụp một chỗ cho mỗi gốc Discoverer (`tray.tray_mountain`, `tray.tray_island`, `tray.tray_white_cloud`); **SK-167** lượt máy chụp `sao-hoa-co-su-song-khong` `w3.w3_earth_middle` (gốc `learn.read.read_p2`).
- (pm 11/12) **Góp ý ảnh tester (không chặn) → SK-168** (cả ba là bài Discoverer): (1) `ho-hap/01` `q4_tank` bình khí lặn crop chỉ thấy van và vai bình, khó nhận ra; (2) `khung-long/04` `tray_flat_teeth` dải trắng trên dưới khoảng 45% khung; (3) `red_soil` (gốc dùng 7 chỗ ở `da-va-dat` và `be-mat-trai-dat/04`) nhoè chuyển động. Designer SK-168 thay hoặc crop lại cùng nội dung; nếu đổi nội dung thì kèm `alt` theo bảng bàn giao. Đi cùng 4 dòng `image_small` còn lại (`mammoth` ×3, `q4_hen_eggs`) designer đã đề xuất ảnh thay.
- (pm 11/12) **`run-vi.sh` khe hở khi hai lượt cùng gỡ khoá chết:** nhận, ghi A5 (tooling). Hiếm (cần hai lượt cùng khởi động sau khi lượt cũ chết), luật chạy chỉ một bản TTS mỗi lúc, và noclobber vẫn chặn trường hợp thường.
- (pm 11/12) **Mask trái 5 pt cắt bóng thẻ cột đầu khi nhấc:** nhận lại. Thẻ nhấc rời vị trí ngay nên gần như không thấy; nới mask thì ô trước đó lại ló vào lề, đúng lỗi vừa sửa.
- (pm 11/12) **`audio-opus` ba ca mẫu VI lệch MD5 khi cả bộ chạy song song:** đóng dòng nợ "test đỏ" (nay `npm test` 809/809 nhờ tách lượt chạy), mở nợ mới ở A5 "tìm nguyên nhân" (dev, không gấp).
- (pm 11/12) **`swift test` trên macOS chỉ 5 module** (`SKKIT_PORTABLE=1`): nhận. DesignSystem, AudioKit, LessonPlayer dùng UIKit/`AVAudioSession`, chạy qua `xcodebuild` trên simulator như trước; bọc `#if canImport(UIKit)` tốn công mà không được gì cho app.
- (pm 11/12) `OneBasketSessionTests.messageRowFitsItsLongestLine`: ios-dev đã siết lại (nhánh `else` khẳng định `layout == before`, đếm ≤ 1), tester lượt 2 xác nhận; không còn là nới test.

## Câu hỏi còn mở
- ~~(→ dev) Số trước mục 1~~ đã trả lời (dev số trước 11/12).
- ~~(→ designer) Ảnh crop được, `openTop`~~ đã trả lời (designer ảnh 11/12).
- ~~(→ ios-dev) Nguyên nhân ô `stack` cắt mép~~ đã trả lời (layout dải cuộn, ios-dev 11/12).
- (→ content-editor, khi mở SK-167/168) Ý về `instruction` của `multi_choice` một đáp án: hướng đã chốt ở bước 0; editor phản biện ở Thảo luận SK-167/168 nếu có câu nên đổi sang `single_choice`.

## Thảo luận

### pm mở ticket (11/12)
- Bảng nợ ở trên gom từ `autopilot.md` A5 và mục "Nợ mới" của SK-151, SK-154, SK-156–SK-160, SK-164, SK-165. Không chạy được lệnh trong phiên pm nên mọi số "chưa đếm" và mốc 06/12 (lệch khung 27, `image_small` 43) để dev đo ở bước 0.
- Đã gỡ khỏi nợ (đọc tài liệu): `trai-dat-dang-nong-len/03`, `06` K14 (về 4 ở SK-156); `image_reuse_target_missing` *Âm thanh* `02:325`, *Ánh sáng* `08:376` (SK-158, SK-159); *Ánh sáng* `01:33`, `:223` "mọi vật" (SK-160). "Cốt-xta Ri-ca": grep `content/**/*.md` không còn, chỉ còn trong `content/.audio` (cache), dev xác nhận.
- Bài học mang sang: designer bàn giao kèm bảng "khoá · ảnh mới · `alt` · chữ bé nghe nào tả ảnh cũ" (E3); grep `same_as` và brief "Dùng lại hình" trước khi bỏ khoá (E2); ghi `memory_pressure` và đĩa trước/sau lượt máy (SK-164 (a)).

### dev số trước (11/12)
Đo trên HEAD `51d7239` (sau commit SK-165 `dc8a0a2`), cây làm việc không đổi `content/`. Máy: `memory_pressure` free 36% trước, 43% sau; đĩa trống 55 GB. Output thô ở `/private/tmp/claude-501/s/235946646309/scratchpad/S166/` (`validate-*.txt`, `images-check.txt`, `same-as-scan.txt`, `terms-*.txt`, `multi-single.txt`, `own-unreferenced.txt`, `npm-test.txt`; script `scan-same-as.ts`, `scan-multi.mjs`, `tally.mjs`). Không sửa gì ngoài ticket này.

**1. `validate --min-app-version 0.4.0 --key-points`** (exit 0, 0 lỗi)

| | Discoverer (108 bài + 15 topic) | Scientist (67 bài + 9 topic) |
| --- | --- | --- |
| cảnh báo tổng | 199 | 180 |
| `md_needs_check` | 111 (rải mọi chủ đề, không tính vào nợ) | 76 |
| `key_point_picture` | 0 | 0 |
| `topic_play_repeat` | 14 | 0 |
| `topic_play_variety` | 2 | 0 |
| `topic_last_not_capstone` | 3 | 0 |
| `topic_format_unused` (`order_sequence`/`fill_blank_bank` chưa có) | 5 | 0 |
| `topic_quiz_same_sequence` | 20 | 0 |
| `rubric_term_ceiling` | 13 | 5 |
| `rubric_lead_sentence` | 1 (`be-mat-trai-dat/05:198`; 8 chỗ đã miễn bằng `>`) | 6 (6 chỗ miễn thêm; `rubric_number_density` 1 miễn) |
| `arrange_layout_mismatch` | 4 | 0 |
| `arrange_label_long` | 3 | **87** |
| `image_reuse_target_missing` | 2 | 0 |
| `warmup_same_format` | 7 | 0 |
| `alt_words_en` / `age_words_en` / `hint_too_long` | 9 / 3 / 2 | 0 / 1 / 0 |
| `play_message_long` / `experiment_material_count` | 0 / 0 | 3 / 2 |

Theo chủ đề Discoverer (không tính `md_needs_check`):
- `be-mat-trai-dat`: `topic_format_unused` 1, `topic_play_repeat` 1 (`_topic.md:111`), `rubric_term_ceiling` 1 (`01:171`), `rubric_lead_sentence` 1 (`05:198`), `age_words_en` 2, `hint_too_long` 2
- `da-va-dat`: `topic_play_repeat` 8 (`_topic.md:248, 272, 281, 290, 299, 308, 317, 326`: bài 1→2, 4→5, 5→6, 6→7, 7→8, 8→9, 9→10, 10→11 đều `sort_into_groups`), `topic_quiz_same_sequence` 5, `rubric_term_ceiling` 2 (`01:507`, `02:196`)
- `dai-duong`: `topic_quiz_same_sequence` 4, `warmup_same_format` 2 (`02:40`, `03:40`), `rubric_term_ceiling` 2 (`05:433`, `07:219`)
- `khung-long`: `topic_format_unused` 1, `topic_quiz_same_sequence` 1, `topic_play_repeat` 2 (`_topic.md:128, 136`), `rubric_term_ceiling` 3 (`01:209`, `02:729`, `03:254`)
- `nao-bo-va-giac-quan`: `topic_play_variety` 1 (`_topic.md:96`, 2 dạng cần 3), `topic_format_unused` 1, `topic_last_not_capstone` 1 (`_topic.md:125`, bài 04), `topic_play_repeat` 1 (`_topic.md:127`), `topic_quiz_same_sequence` 1, `rubric_term_ceiling` 2 (`02:200`, `04:234`), `alt_words_en` 4
- `thoi-tiet-va-thien-tai`: `topic_play_variety` 1 (`_topic.md:114`), `topic_format_unused` 1, `topic_last_not_capstone` 1 (`_topic.md:151`, bài 05), `topic_play_repeat` 2 (`_topic.md:129, 137`), `topic_quiz_same_sequence` 4, `rubric_term_ceiling` 2 (`04:261`, `05:216`)
- `ho-hap`: `topic_format_unused` 1, `topic_last_not_capstone` 1 (`_topic.md:125`, bài 04), `alt_words_en` 5
- `nuoc-doi-dang`: `topic_quiz_same_sequence` 3, `warmup_same_format` 5 (`01:39`, `04:42`, `05:42`, `06:42`, `07:41`)
- `song-ho-va-vong-tuan-hoan-nuoc`: `topic_quiz_same_sequence` 2, `image_reuse_target_missing` 2, `arrange_label_long` 3, `arrange_layout_mismatch` 2 (`06:568`, `07:279`)
- `cay-song-the-nao`: `arrange_layout_mismatch` 2 (`04:502`, `06:481`); `he-mat-troi`: `rubric_term_ceiling` 1 (`01:220`); `an-uong-lanh-manh`: `age_words_en` 1 (`02:353`)
- Không cảnh báo (ngoài `md_needs_check`): `am-thanh-quanh-ta`, `anh-sang-bong-va-cau-vong`, `bao-ve-thien-nhien`.

Theo chủ đề Scientist:
- `cac-vi-sao-va-vu-tru`: `arrange_label_long` 18, `rubric_lead_sentence` 1 (`01:162`), `play_message_long` 1 (`04:242`, 80 > 78), `age_words_en` 1
- `he-mat-troi-va-trong-luc`: `arrange_label_long` 16, `rubric_term_ceiling` 1 (`04:223`)
- `khi-hau-tren-trai-dat`: `arrange_label_long` 23, `rubric_term_ceiling` 1 (`03:197`), `play_message_long` 1 (`07:279`, 80 > 78)
- `trai-dat-chuyen-dong`: `arrange_label_long` 15, `play_message_long` 1 (`07:311`, 82 > 78)
- `vong-doi-va-sinh-san`: `arrange_label_long` 15, `rubric_lead_sentence` 2 (`01:192`, `01:201`), `rubric_term_ceiling` 1 (`01:273`)
- `da-dang-su-song`: `rubric_lead_sentence` 2 (`04:183`, `06:183`), `rubric_term_ceiling` 2 (`01:271`, `08:305`)
- `lich-su-trai-dat-va-su-song`: `experiment_material_count` 1 (`05:337`, 5 món); `trai-dat-dang-nong-len`: `experiment_material_count` 1 (`07:313`, 5 món), `rubric_lead_sentence` 1 (`08:224`, "Carbon sinks can grow again.")
- Không cảnh báo: `di-truyen-va-thich-nghi`.
- Mới so với bảng pm: **`arrange_label_long` 87 ở Scientist** (bảng nợ không nhắc; 5 chủ đề: 18, 16, 23, 15, 15), `play_message_long` 3 và `experiment_material_count` 2 (ghi 09/12 lô 7–9, chưa vào bảng).
- `rubric_*` đang xuất hiện trên kho: chỉ `rubric_term_ceiling`, `rubric_lead_sentence` (và 1 `rubric_number_density` miễn). Các mã khác (`rubric_sentence_length`, `rubric_basis_missing`, `rubric_axis_question`, `rubric_key_point_name`) = **0 trên Discoverer và Scientist** (kho Explorer chưa đo ở đây). Ứng viên chuyển sang error nếu pm chọn: bốn mã này; không động hai mã đang có số.

**2. `images check`** (173 file chọn ảnh: Discoverer 106, Scientist 67; exit 0)
- **Lệch khung: 0** (mốc 06/12 là 27: 24 dòng `noi` Explorer đã trả ở SK-164, 3 dòng Discoverer/Scientist đã hết). Không có dòng "Chưa kiểm".
- **`image_small`: 42** (mốc 43), toàn Discoverer, **Scientist 0**. Theo chủ đề: `be-mat-trai-dat` 7, `da-va-dat` 8, `dai-duong` 2, `ho-hap` 7, `khung-long` 12, `nao-bo-va-giac-quan` 6; `he-mat-troi`, `thoi-tiet-va-thien-tai` 0. Danh sách (file:dòng · khoá · ảnh rộng×cao, mọi dòng cạnh dài < 600):
  - `be-mat-trai-dat/01:443` `q3.q3_pond` 401×501 · `03:98` `w2` 595×595 · `03:134` `w2.w2_shape` 507×477 · `03:290` `q1` 595×595 · `04:45` `w1` 595×595 · `04:273` `tray.tray_not_volcano` 595×595 · `04:328` `tray.tray_red_soil` 499×228
  - `da-va-dat/01:268` `tray.tray_brick` 461×408 · `07:415` `q2.q2_soil` 499×228 · `09:161` `w3.w3_red` 499×228 · `09:230` `learn.explore.explore_red` 499×228 · `09:365` `tray.tray_red_soil` 499×228 · `09:693` `vocab.red_soil` 384×228 · `09:737` `reward.red_soil_card` 499×228 · `13:104` `w2` 595×595
  - `dai-duong/05:461` `q3.q3_jelly` 227×267 · `05:499` `q4.q4_black` 227×267
  - `ho-hap/01:408` `q2.q2_gills` 269×269 · `01:418` `q2.q2_fins` 269×269 · `01:427` `q2.q2_scales` 269×269 · `01:533` `q4.q4_tank` 500×200 · `01:667` `vocab.gills` 269×269 · `04:199` `learn.explore.explore_gills` 269×269 · `04:440` `q2.q2_gills` 269×269
  - `khung-long/02:81` `w1.w1_mammoths` 435×174 · `02:366` `tray.tray_mammoth` 449×465 · `02:561` `q3.q3_mammoth` 449×465 · `02:720` `vocab.scales` 563×341 · `02:756` `vocab.mammoth` 449×465 · `03:592` `q4.q4_hen_eggs` 348×435 · `04:301` `tray.tray_flat_teeth` 346×346 · `04:465` `q2.q2_flat` 384×166 · `04:602` `q5.q5_triceratops` 398×499 · `05:482` `q3` 358×358 · `05:531` `q3.q3_trike` 398×499 · `05:743` `reward.crocodile` 320×399
  - `nao-bo-va-giac-quan/02:567` `q6` 538×468 · `04:355` `tray.tray_cat_whiskers` 435×435 · `04:441` `q2.q2_whiskers` 435×435 · `04:451` `q2.q2_tail` 410×410 · `04:461` `q2.q2_paws` 384×384 · `04:659` `vocab.whiskers` 435×435
  - Ghi chú: *Đại dương* 05 `q3_jelly`, `q4_black` đúng như đã biết (2 chỗ). `red_soil` 499×228 là một ảnh dùng 6 chỗ (`da-va-dat` 04-nui-lua, 07, 09 ×4 + `be-mat-trai-dat/04:328`) nên sửa một gốc là hết 7 dòng. `ho-hap` `gills` 269×269 cũng một gốc, 5 dòng; `khung-long` `mammoth` 449×465 một gốc, 3 dòng.
- **`image_reused` 169** (`places_in_lesson` 60, `option_and_card` 46, `twice_in_run` 63), toàn Discoverer, Scientist 0: `be-mat-trai-dat` 29, `da-va-dat` 14, `dai-duong` 38, `he-mat-troi` 54, `ho-hap` 3, `khung-long` 9, `nao-bo-va-giac-quan` 16, `thoi-tiet-va-thien-tai` 6. Khớp mốc *Hệ Mặt Trời* 54, *Đại dương* 38 trong bảng.

**3. Quét `same_as` toàn `content/images/`** (script `scan-same-as.ts` dùng `SelectionSet.fileOf` + `findKey` của `build`; quét cả phần của hình ghép; 4479 con trỏ, 3 nhóm tuổi)
- **Chết: 0** (cả cùng file lẫn sang bài khác, kể cả mục `lesson`). Nghĩa là mục "chết chỉ `build` bắt" của SK-165 hiện không còn mẫu thật; kiểm mới vẫn cần (cho tương lai), nhưng test phải dựng bản chép giả.
- **Chuỗi: 17**, đúng như SK-164 mục 4 (16 Discoverer + 1 Scientist). Gốc đích: `tray.tray_mountain` ×10, `tray.tray_island` ×4, `tray.tray_white_cloud` ×2, `learn.read.read_p2` ×1.
  1. `be-mat-trai-dat/ben-trong-trai-dat` `q3.q3_mountains` → `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat` `q1.q1_mountain` → `tray.tray_mountain`
  2. `be-mat-trai-dat/cac-chau-luc-va-dai-duong` `w2` → `…/dat-va-nuoc…` `q3.q3_island` → `tray.tray_island`
  3. `…/cac-chau-luc-va-dai-duong` `q1.q1_islands` → `q3.q3_island` → `tray.tray_island`
  4. `da-va-dat/lam-quen-voi-da` `q1` → `q1.q1_mountain` → `tray.tray_mountain`
  5. `dai-duong/day-bien-co-gi` `w3` → `q3.q3_island` → `tray.tray_island`
  6. `dai-duong/day-bien-co-gi` `q3.q3_land` → `q1.q1_mountain` → `tray.tray_mountain`
  7. `he-mat-troi/mat-trang-trang-tron-trang-khuyet` `q2.q2_cloud` → `thoi-tiet-va-thien-tai/giong-sam-va-set` `q1.q1_white` → `tray.tray_white_cloud`
  8. `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` `w2.w2_cloud` → `giong-sam-va-set` `q1.q1_white` → `tray.tray_white_cloud`
  9. `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` `q5.q5_mountain` → `q1.q1_mountain` → `tray.tray_mountain`
  10. `thoi-tiet-va-thien-tai/giong-sam-va-set` `q3.q3_peak` → `q1.q1_mountain` → `tray.tray_mountain`
  11. `thoi-tiet-va-thien-tai/lu-lut-va-han-han` `w1.w1_mountain` → `q1.q1_mountain` → `tray.tray_mountain`
  12. `thoi-tiet-va-thien-tai/mua-mua-bao` `tray.tray_mountains` → `q1.q1_mountain` → `tray.tray_mountain`
  13. `thoi-tiet-va-thien-tai/mua-mua-bao` `q1.q1_mountain` → `q1.q1_mountain` → `tray.tray_mountain`
  14. `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` `w3.w3_island` → `q3.q3_island` → `tray.tray_island`
  15. `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` `w3.w3_mountain` → `q1.q1_mountain` → `tray.tray_mountain`
  16. `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` `q4` → `q1.q1_mountain` → `tray.tray_mountain`
  17. Scientist `he-mat-troi-va-trong-luc/sao-hoa-co-su-song-khong` `w3.w3_earth_middle` → `he-mat-troi-va-trong-luc/mat-troi-o-giua` `arrange.arrange_model` → `learn.read.read_p2`
  - (Ba đích trung gian `q1.q1_mountain`, `q3.q3_island`, `q1.q1_white` đều là `same_as` trong `dat-va-nuoc-tren-trai-dat.json` / `giong-sam-va-set.json`; giữ nếu bài của nó còn dùng.)
- **`image_reuse_target_missing` (brief md, không phải `same_as`): 2**, đã xác minh: `song-ho-va-vong-tuan-hoan-nuoc/01-song-bat-dau-tu-dau.md:410` (hình `q2.q2_cloud`) và `06-vong-tuan-hoan-cua-nuoc.md:330` (`arrange.arrange_cloud`, `image.brief` "Dùng lại hình `q2_cloud` ở bài `be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`"). Lỗi vì bài `be-mat-trai-dat/01` (md) không còn hình `q2_cloud` (SK-131 thay thẻ, `01:382`); khoá `q2.q2_cloud` **vẫn còn** ở `content/images/discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat.json:203` (giữ cho các bài khác). Hai dòng sửa ở md (brief trỏ sang hình đang có hoặc tìm ảnh mới) nên thuộc SK-168 như bảng nợ ghi.

**4. `terms`** (`--group discoverer|scientist`; nhóm Discoverer 97 bài, Scientist 67 bài; lưu ý `--unbold group` phải viết hai token `--unbold group`, một chuỗi trong dấu nháy báo "Unknown option")

| | mặc định (`--unbold topic`) | `--unbold group` |
| --- | --- | --- |
| Discoverer | 13 bài vượt | 30 bài vượt |
| Scientist | 5 bài vượt | 17 bài vượt |

- Mặc định Discoverer (13, trần 3): `be-mat-trai-dat/01` 5, `khung-long/01` 4, `02` 4, `03` 5, `nao-bo-va-giac-quan/02` 5, `04` 4, `thoi-tiet-va-thien-tai/04` 4, `05` 4, `da-va-dat/01` 4, `02` 6, `he-mat-troi/01` 5, `dai-duong/05` 4, `07` 5. Khớp 13 `rubric_term_ceiling` của `validate`.
- Mặc định Scientist (5, trần 4): `he-mat-troi-va-trong-luc/04` 5, `khi-hau-tren-trai-dat/03` 6, `vong-doi-va-sinh-san/01` 5, `da-dang-su-song/01` 6, `08` 5.
- `--unbold group` Discoverer (30): `be-mat-trai-dat` 01 (8), 02 (5), 03 (9), 04 (7), 05 (6); `khung-long` 01 (5), 02 (7), 03 (8), 05 (6); `ho-hap` 02 (5), **03 (8)**, 04 (4); `nao-bo-va-giac-quan` 02 (5), 04 (6); `thoi-tiet-va-thien-tai` 01 (7), 02 (5), 04 (5), 05 (5); `da-va-dat` 01 (6), 02 (7), 05 (5), 06 (4), 09 (4), 11 (5); `he-mat-troi` 01 (5), 02 (6); `dai-duong` 05 (5), 06 (4), 07 (5), 08 (4).
- `--unbold group` Scientist (17): `he-mat-troi-va-trong-luc` 01 (5), 02 (6), 04 (6), 05 (5), 08 (7); `trai-dat-chuyen-dong` 03 (6), 05 (5); `khi-hau-tren-trai-dat` 03 (6), 07 (5); `vong-doi-va-sinh-san` 01 (5), 02 (5), 04 (5), 05 (5), **08 (7)**; `da-dang-su-song` 01 (6), **06 (5)**, 08 (5). In đậm là ba bài ticket đã nêu (`vong-doi/08` 7, `da-dang/06` 5, `ho-hap/03` 8): số khớp.
- `same-root-en.txt`: dòng `bacterium bacteria` **đã có** (`tools/content-cli/data/same-root-en.txt:34`, từ commit SK-154 `99593bb`), không có thay đổi chưa commit. Việc "thêm `bacterium/bacteria`" của bảng nợ đã làm rồi; dev bỏ khỏi phạm vi (xác nhận trước khi sửa).

**5. `multi_choice` chỉ một đáp án đúng** (script `scan-multi.mjs`; tổng 160 câu `multi_choice` Discoverer + Scientist: 41 câu 1 đúng, 64 câu 2 đúng, 55 câu 3 đúng)
- **41 câu** = Discoverer 26, Scientist 15. `instruction.en`: "Pick all the right answers." 32 (Discoverer 25, Scientist 7); "Pick the right answer or answers." 4 (Discoverer 1, Scientist 3); câu không hứa nhiều: "Pick the answer that is true." 3, "Pick the question that works." 1, "Pick the right answer." 1 (cả năm ở Scientist). Nghĩa là chỉ **36 câu** có `instruction` hứa hoặc gợi "nhiều" (32 + 4); 5 câu Scientist đã ổn về chữ. Bảng đủ (file:dòng của `### qN`; `n/m` = đáp án đúng/số lựa chọn):
  - Discoverer "Pick all…" (25): `am-thanh-quanh-ta/01:437` q3 1/4 · `05:413` q3 1/4 · `anh-sang-bong-va-cau-vong/01:418` q3 1/4 · `05:391` q3 1/4 · `08:393` q3 1/4 · `bao-ve-thien-nhien/02:384` q3 1/3 · `06:382` q3 1/4 · `be-mat-trai-dat/01:385` q3 1/4 · `05:490` q3 1/3 · `cay-song-the-nao/04:394` q3 1/4 · `06:379` q3 1/3 · `08:420` q4 1/3 · `da-va-dat/10:489` q3 1/4 · `14:446` q3 1/3 · `dai-duong/03:404` q3 1/4 · `06:424` q3 1/3 · `he-mat-troi/02:417` q3 1/4 · `07:461` q3 1/4 · `ho-hap/03:400` q3 1/4 · `khung-long/05:472` q3 1/4 · `nao-bo-va-giac-quan/01:468` q3 1/4 · `nuoc-doi-dang/07:433` q3 1/4 · `song-ho-va-vong-tuan-hoan-nuoc/07:471` q3 1/3 · `thoi-tiet-va-thien-tai/05-an-toan:467` q3 1/4 · `05-sat-lo-dat:491` q3 1/4
  - Discoverer "Pick the right answer or answers." (1): `nuoc-doi-dang/04:431` q3 1/4
  - Scientist "Pick all…" (7): `cac-vi-sao-va-vu-tru/04:550` q4 1/4 · `08:414` q3 1/4 · `da-dang-su-song/04:432` q4 1/4 · `he-mat-troi-va-trong-luc/03:378` q3 1/4 · `trai-dat-chuyen-dong/04:359` q2 1/4 · `06:420` q3 1/4 · `trai-dat-dang-nong-len/06:407` q4 1/4
  - Scientist "…right answer or answers." (3): `di-truyen-va-thich-nghi/05:416` q4 1/4 · `lich-su-trai-dat-va-su-song/02:455` q4 1/4 · `07:464` q4 1/4
  - Scientist không hứa nhiều (5): `da-dang-su-song/07:596` q4 1/5 "Pick the question that works." · `khi-hau-tren-trai-dat/04:504` q3 1/5 · `07:451` q4 1/5 · `vong-doi-va-sinh-san/07:340` q2 1/5 (cả ba "Pick the answer that is true.") · `trai-dat-dang-nong-len/02:441` q4 1/4 "Pick the right answer."
  - Khác bảng pm (≥ 5 chỉ *Ánh sáng* `01`, `05`, `08`, *Bảo vệ thiên nhiên* `02`, `06`): số thật là **36** câu cần xét chữ, trải 20 chủ đề. Nhiều bài có ghi chú "**một** đáp án đúng (bảng `multi_choice` ở `_topic.md`)": đây là thiết kế có chủ ý của lô viết lại, chỉ `instruction` là lệch. Luật `multi_choice_single_correct` (warning) sẽ in đúng 36 dòng nếu chỉ bắt "Pick all…" và "…or answers", hoặc 41 nếu bắt mọi câu một đúng (dev đề xuất 36; chờ pm).

**6. `topic_play_*`, `topic_last_not_capstone`:** xem bảng mục 1. Scientist **0** cả ba. Discoverer: `topic_play_repeat` 14 (da-va-dat 8, khung-long 2, be-mat-trai-dat 1, nao-bo-va-giac-quan 1, thoi-tiet-va-thien-tai 2), `topic_play_variety` 2 (`nao-bo-va-giac-quan/_topic.md:96`, `thoi-tiet-va-thien-tai/_topic.md:114`), `topic_last_not_capstone` 3 (`ho-hap/_topic.md:125` bài 04, `nao-bo-va-giac-quan/_topic.md:125` bài 04, `thoi-tiet-va-thien-tai/_topic.md:151` bài 05). `da-va-dat` là chủ đề `sort_into_groups` 8 bài liền nhau: đổi dạng Chơi nhiều bài ⇒ ticket riêng như tiền lệ SK-165.

**7. `content/images/own/`: 3083 file ảnh (120 MB, đều đã track git), 61 file không còn mục nào trong `content/images/**/*.json` trỏ tới** (tổng 1.905.267 byte = 1,8 MB). Quét theo `own.file` của mọi file chọn ảnh (`composed` cũng nằm trong JSON này) rồi grep tên file trên `content docs apps packages tools design` (trừ `docs/`, `.build`, `.audio`, `.images`): 60 file 0 chỗ khác; 1 file (`ho-hap/crayons.jpg`) chỉ xuất hiện trong chữ `note` của khoá `q3.q3_crayons` (nói bản `crayons-4x5.jpg` cắt từ nó), không phải con trỏ. Danh sách (`own/<chủ đề>/…`):
  - `bau-troi-ngay-va-dem` 3: `mat-troi-moc-mat-troi-lan.tray.tray_{noon_rest,rooster,windows}.jpg`
  - `vong-doi-va-sinh-san` 5: `di-xa-de-sinh-san.q1.q1_{hibernate,migrate}.jpg`, `hat-ngu-cho-nay-mam.q2.q2_{evaporate,migrate,pollinate}.jpg`
  - `be-mat-trai-dat` 14: `dong-dat-va-song-than.` `q3.q3_stairs`, `q5.q5_hill`, `q5.q5_watch`, `tray.tray_{arms,drawback,kneel,lamp,leg,lift,outside,rocks,shelf,table}`, `vocab.high_ground` (.jpg)
  - `thoi-tiet-va-thien-tai` 9: `mua-mua-bao.` `q1.q1_{dry,rainy,whole_year}`, `q2.q2_rainbow`, `q3.q3_speaker`, `q4.q4_{breezy,light}`, `tray.tray_window`; `nang-mua-gio-may.q2.q2_water.jpg`
  - `anh-sang-bong-va-cau-vong` 1: `can-anh-sang-de-nhin-thay.vocab.bounce.jpg`
  - `da-va-dat` 23: `b01-q5.q5_{bamboo,rock,wood}`, `b01-q6`, `b08-q5_{jar,mud,waves}`, `b12-q4`, `b13-q3_{hose,straw,sweep,trees}`, `b13-q5_{hard,wet}`, `b13-q6`, `b13-tray_{batteries,compost,cracked,ditch,flooded}`, `b14-q2_{all,one,two}` (.jpg)
  - `ho-hap` 5: `baton.jpg`, `bicycle.jpg`, `crayons.jpg`, `fishing.jpg`, `jianzi.jpg` (tạm: có thể là bản gốc của các bản `-4x5` đang dùng; designer kiểm trước khi xoá)
  - `co-the-cua-em` 1: `heart.5x2.jpg`
  - Danh sách đầy đủ đường dẫn: `…/S166/own-unreferenced.txt`. Một phần khớp các ghi chú cũ "giữ, chờ Duy quyết xoá" của SK-047 và SK-063. Theo nhóm tuổi: Discoverer 52 (be-mat-trai-dat 14, da-va-dat 23, thoi-tiet 9, ho-hap 5, anh-sang 1), Scientist 5 (`vong-doi-va-sinh-san`), Explorer 4 (`bau-troi-ngay-va-dem` 3, `co-the-cua-em` 1).
- Mục thừa `vocab.ancient` (`su-song-dau-tien.json`): dev chưa đo (JSON ảnh, việc designer ở mục 2); gợi ý designer grep `ancient` ở `content/scientist/lich-su-trai-dat-va-su-song/02-su-song-dau-tien.md`.

**8. Grep `Cốt-xta`:** `content/**/*.md` nguồn = **0**. Chỉ còn ở (a) `content/.build/tts/vi-asr-flags-sk098.md` (file `.build`, không commit, 1 dòng), (b) `tools/content-cli/tts-vi/variants.json:113755, 113776` (hai câu "ruộng cũ ở Cốt-xta Ri-ca …" là khoá cache TTS biến thể đọc), (c) 2 file trong `content/.audio` (cache). Không phải nợ nội dung: gỡ khỏi bảng.
- `q2_cloud` trong `content/**/*.md`: 15 file nhắc; riêng hai file lỗi thật là hai dòng ở mục 3.

**9. Test content-cli** (`node --test "test/*.test.ts"`, chạy gộp **một** lần, nền): **801 test, 801 pass, 0 fail, 0 skipped**, 127 suite, 63,5 s, exit 0. `audio-opus.test.ts`: ba ca "so với mẫu Duy đã nghe" **xanh** (mẫu 1–3 vi, 4–6 en), "chuyển mã Opus thật" 7,3 s xanh. "validate cả thư mục content/: chạy hết, dưới 5 giây (D5)" **xanh ở 4107 ms** (ngưỡng 5000 ms: chỉ còn 0,9 s đệm, khi máy bận vẫn dễ quá, đúng nghi ngờ chập chờn). Chưa chạy `npm run typecheck`. Một lần chạy không đủ để nói `audio-opus` hết chập chờn: ba ca đó đỏ từ `a5b88a1` theo ticket nhưng nay xanh mà `git status` không có thay đổi mã/mẫu của tôi; nguyên nhân có thể là mẫu `docs/audio-samples` hay `afconvert` đã đổi; cần ghi lại nếu pm muốn đóng dòng này.

**Chốt cho pm (số khác bảng nợ):**
- Lệch khung **0** (mốc 27), `image_small` **42** (mốc 43), chuỗi `same_as` **17** (đúng), `same_as` chết **0**, `image_reuse_target_missing` **2** (đúng).
- `bacterium/bacteria` **đã có**; `Cốt-xta` **0 ở md**; test content-cli **801/801 xanh** (một lần).
- Thêm: `arrange_label_long` Scientist 87, `play_message_long` Scientist 3, `experiment_material_count` Scientist 2, `warmup_same_format` Discoverer 7, `topic_quiz_same_sequence` Discoverer 20, `topic_format_unused` Discoverer 5: ngoài bảng nợ, pm quyết nhận lại hay giao.

### phiên chính chốt bước 0 (11/12)
Theo số dev (HEAD `51d7239`). Designer và ios-dev không đọc riêng ở bước 0; hai việc của họ đủ rõ để làm thẳng ở bước 3, nếu vướng thì ghi lại vào Thảo luận.

**Máy kiểm (dev, SK-166)**
- `images check`:
  - thêm lỗi `same_as` chết, phải khớp cách `build` resolve;
  - thêm warning `same_as_chain`, kèm gốc đề xuất.
  - Có test dương và test âm.
- Luật `multi_choice_single_correct` (warning): bắt câu `multi_choice` chỉ một đáp án đúng mà `instruction` hứa nhiều đáp án ("Pick all…"). Số máy hiện là 32 câu (Discoverer 25, Scientist 7).
  - Câu "…right answer or answers." (4 câu) và 5 câu Scientist không hứa nhiều đáp án: **không bắt**, nhận là đúng.
  - **Hướng sửa chữ:** giữ dạng nhiều lựa chọn, đổi `instruction` thành "Pick the right answer or answers." / "Em chọn đáp án đúng (có thể nhiều hơn một)." Lý do: chữ trung thực mà vẫn để bé tự quyết có bao nhiêu đáp án. Câu nào không cố ý dùng dạng nhiều lựa chọn thì content-editor đổi sang `single_choice`.
  - Phần sửa chữ thuộc SK-167 (7 câu) và SK-168 (25 câu). Sửa xong thì cần TTS.
- `rubric_*` → error:
  - Đổi các mã đang **0 toàn kho**, kể cả Explorer: `rubric_sentence_length`, `rubric_basis_missing`, `rubric_axis_question`, `rubric_key_point_name`. Dev đo lại cả Explorer trước khi đổi; mã nào khác 0 thì giữ warning.
  - `rubric_term_ceiling` và `rubric_lead_sentence` giữ warning (còn dòng).
- `run-vi.sh`: thêm khoá PID như phạm vi.
- `audio-opus.test.ts`:
  - Lượt đo 801/801 xanh, nên **không sửa mẫu**.
  - Dev chạy gộp thêm hai lần. Còn đỏ thì tìm nguyên nhân; xanh cả hai thì ghi "hết đỏ từ khoảng `dc8a0a2`, chưa rõ nguyên nhân, theo dõi".
  - "validate dưới 5 giây": nới lên 8 s. Lý do: kho đã 273 file, máy chạy song song tải cao, còn test này chỉ để bắt thoái hoá lớn.
- Gỡ khỏi nợ: `bacterium/bacteria` (đã có từ SK-154) và "Cốt-xta" (0 trong md).

**Ảnh (designer, SK-166)**
- 17 chuỗi `same_as` trỏ thẳng về gốc, theo danh sách dev.
- Lệch khung đã 0; không còn việc.
- `image_small` 42 (toàn Discoverer):
  - Sửa theo gốc ảnh, ưu tiên ba cụm `red_soil` (7 dòng), `gills` (5), `mammoth` (3).
  - Thay ảnh **cùng nội dung**, lớn hơn, giấy phép CC0/PD/CC BY.
  - Mục tiêu giảm ít nhất 15 dòng. Dòng nào còn lại thì ghi lý do.
  - Dòng nào phải đổi nội dung thì chuyển SK-168.
- `own/` 61 file không ai trỏ:
  - Xoá, sau khi designer xác nhận 5 file `ho-hap` (`baton`, `bicycle`, `crayons`, `fishing`, `jianzi`) không phải nguồn dựng các bản `-4x5`. Nếu đúng là nguồn thì giữ, ghi lý do.
  - Đây là xoá file trong repo đã commit, git còn lịch sử; không phải dữ liệu thật hay production, nên không cần hỏi Duy.
- `vocab.ancient`: bỏ nếu 0 chỗ trỏ.
- `openTop`: designer xem canvas, quyết giảm hay giữ, ghi số hoặc lý do.

**App (ios-dev, SK-166)**
- Sửa ô `stack` bị cắt mép (`sk151-l6-02`), có UI test.
- Sửa `Package.swift` để `swift test` chạy được trên macOS.
- Áp `openTop` nếu designer đổi.

**Chuyển đi hoặc nhận lại**
- `image_reuse_target_missing` 2 (*Sông hồ* brief): chuyển SK-168.
- Đo được, ngoài bảng nợ, ghi vào A5 làm ticket riêng sau SK-168, không làm ở SK-166/167/168. Lý do: đây là đổi dạng Chơi hay lộ trình (tiền lệ SK-165), không phải sửa chữ.
  - Discoverer: `topic_play_repeat` 14, `topic_play_variety` 2, `topic_last_not_capstone` 3, `topic_quiz_same_sequence` 20, `topic_format_unused` 5, `warmup_same_format` 7, `arrange_layout_mismatch` 4.
- `arrange_label_long` Scientist 87 và Discoverer 3, `play_message_long` Scientist 3:
  - Ngưỡng nhãn là ước theo cỡ chữ. SK-116 có `testEveryExplorerBoard`, nhưng Scientist chưa có quét tương tự.
  - ios-dev thêm vào SK-166 một UI test quét mọi bảng Scientist, kiểm nhãn không cắt (khuôn `SK116ArrangeLabelsUITests`).
  - Nếu test xanh: nhận lại cả 87, kèm đề xuất dev nâng ngưỡng nhóm Scientist theo số đo thật.
  - Nếu đỏ: các bài đỏ chuyển SK-167.
- `experiment_material_count` Scientist 2: đã trong bảng SK-167.
- `alt_words_en` Discoverer 9: chuyển SK-168, vì `alt` là chữ của content-editor.
- `image_reused` *Hệ Mặt Trời* 54, *Đại dương* 38: nhận lại như các lô trước.
- iPad: giữ ở A5.

### ios-dev (11/12)
Bước 3, phần app. Chỉ sửa `apps/ios`. Chưa boot simulator; compile bằng `build-for-testing -destination 'generic/platform=iOS Simulator'` (`pgrep -x xcodebuild` rỗng trước): `** TEST BUILD SUCCEEDED **`, exit 0, log `apps/ios/build/sk166-build.log`. Đã chạy `xcodegen generate` (thêm 2 file test mới).

**1. Bảng `stack` cắt mép trái (`sk151-l6-02-play`)**
- Nguyên nhân: do layout, không do số đo canvas. Ngân hàng 5 thẻ trên iPhone là dải cuộn ngang (SK-116 S6), thẻ 96, gap 10, khung nhìn 373 pt (348 + 5 + 20, chạy tới mép phải màn). Dải có `scrollClipDisabled` (để bóng thẻ nhấc lên không bị cắt) và dừng ở bất cứ đâu ngón tay thả. Sau khi đặt thẻ 4–5 (phải kéo dải), dải nằm ở offset cuối 167 pt, không trùng mép thẻ (bước thẻ 106): thẻ 2 nằm ở x −41…55, phần tràn bên trái không bị cắt bởi dải mà bởi mép màn. Ảnh tester là đúng vị trí đó.
- Sửa (`ArrangeBoardView.stripView`, `ArrangeFit.stripTrailingRoom`):
  - Dải dừng theo mép thẻ: `.scrollTargetLayout()` + `.scrollTargetBehavior(.viewAligned(limitBehavior: .never))` (vuốt mạnh vẫn đi xa, chỉ điểm dừng là mép thẻ).
  - Khoảng trống cuối dải tính sao cho điểm dừng cuối cũng là mép thẻ: bằng phần còn lại của khung sau số thẻ vừa trọn (iPhone 16: 3 thẻ = 308, trống 65; trước là 20 cố định). Ở đầu dải vẫn như cũ: 3 thẻ trọn, thẻ 4 ló 55 pt (ý "còn nữa"). Ở cuối dải: 3 thẻ cuối trọn từ lề trang.
  - Thẻ ngay trước thẻ đầu trong khung (đuôi 10 pt của nó nằm ở x 0…10) bị mask từ nửa gap bên trái lề trang; mask rộng 60 pt ở ba cạnh còn lại nên bóng thẻ nhấc lên không bị cắt.
  - Thẻ bị check trả về ngoài màn: `scrollTo(…, anchor: .leading)` (trước không anchor, có thể dừng lệch mép).
  - Không đổi gì ở lưới ngân hàng (≤ 4 thẻ), Explorer, iPad (`ipadBank`).
- Probe mới (DEBUG, `-SKPlayProbe YES`): ô trống của thẻ đã đặt là phần tử `lesson.arrange.hole.<key>` (bình thường vẫn ẩn với VoiceOver). Release không đổi.
- Test:
  - Unit `LessonPlayerTests/StripStopsTests` (6 + 2 ca): điểm dừng cuối là bội số bước thẻ cho khung 373 (iPhone 16), 355 (16e), 420 (Pro Max) với 5 và 6 thẻ; iPhone 16 trống 65; dải không cuộn giữ 20.
  - UI `ScienceKidsUITests/SK166StripEdgeUITests/testStackStripCellsStayInsideThePage`: mở *Lịch sử Trái Đất* bài 6 ở Chơi (probe), đặt cả 5 thẻ bằng `PackPlay.put`, rồi kéo dải về cuối và về đầu. Ở mỗi bước khẳng định: mọi ô hoặc nằm trọn bên trái lề (bị mask) hoặc bắt đầu từ lề trang trở vào (không ô nào cắt mép trái); ở điểm dừng cuối mọi ô trong khung kết thúc trong màn; về đầu thì ô 1 ở đúng lề. Ảnh `sk166-stack-00-start`, `-01-placed`, `-02-end`, `-03-start-again`.
- Chưa kiểm: chạy thật trên simulator (lượt tester), iPhone 16e/Pro Max chỉ kiểm bằng unit test, iPad không đổi.

**2. `Package.swift` SKKit**
- `platforms: [.iOS(.v17), .macOS(.v14)]` (Auth cần macOS 13, `@Observable` cần macOS 14). iOS không đổi.
- Lỗi cũ "Sync cần 10.13, Auth cần 13.0" hết. Nhưng `DesignSystem` (62 lỗi), `AudioKit` (16 lỗi) và `LessonPlayer` (phụ thuộc hai cái trên) dùng UIKit/`AVAudioSession`, không build được trên macOS. Không bọc `#if canImport(UIKit)` vì phải sửa nhiều view mà không được gì cho app.
- Thêm cờ manifest `SKKIT_PORTABLE=1`: bỏ 3 target thuần iOS và test của chúng, giữ ContentModel, LessonEngine, ContentKit, Profiles, Sync + 5 bộ test. Xcode không đặt cờ nên gói của app không đổi (`swift package dump-package` không cờ: 16 target như cũ).
- Kết quả trên macOS (arm64, Swift 6.1, `--scratch-path` riêng trong scratchpad, không đụng `.build` của gói): `cd apps/ios/Packages/SKKit && SKKIT_PORTABLE=1 swift test` → `Test run with 205 tests passed after 32.269 seconds` (gồm `ContentPackTests` trên gói `content/.build/pack`, `LessonEngineTests` theo test vector, `SyncEngineTests`). `swift build --target <X>` riêng: ContentModel, LessonEngine, ContentKit, Profiles, Sync 0 lỗi.
- Phạm vi chạy được trên macOS: 5 module trên. DesignSystemTests, AudioKitTests, LessonPlayerTests chỉ chạy qua `xcodebuild` trên simulator iOS.

**3. Quét mọi bảng Scientist**
- `SK116ArrangeLabelsUITests/testEveryScientistBoard` đã có từ SK-116 (cùng khuôn `testEveryExplorerBoard`); các lượt trước chỉ chạy hẹp theo `SK116_TOPICS` (vd. SK-151: 7 bảng). Không viết test mới; bổ sung vào quét chung:
  - Sau khi đặt đủ thẻ: bấm check, đọc lại probe bong bóng lúc `messages.done` (trước chỉ đo `messages.start`). Một trong 3 `play_message_long` là `messages.done` (`cac-vi-sao-va-vu-tru/04-dai-ngan-ha.md:242`, EN 80 > 78), nên phải đo câu done.
  - Hai `play_message_long` còn lại (`khi-hau-tren-trai-dat/07:279`, `trai-dat-chuyen-dong/07:311`) là `feedback` của thẻ. Ở Discoverer, Scientist, `feedback` chỉ đọc bằng loa (B4.1, `ArrangeStep`), không bao giờ hiện chữ trong bong bóng, nên không cắt được trên màn. Đề xuất dev: luật `play_message_long` không đếm `feedback` thẻ ở `check_all` (hoặc tách mã riêng về độ dài lời đọc).
  - In `SK116 CALIBRATION <group>`: số thẻ vượt `authoring.arrange_label_max_chars` (22/21, đúng mã `arrange_label_long`) hiện trọn hay bị cắt, số thẻ dưới ngưỡng bị cắt, và tên dài nhất hiện trọn (EN, VI). Có số này thì dev nâng ngưỡng nhóm Scientist theo đo thật.
- Cách đọc kết quả cho pm: `overCut = 0` và test xanh → nhận lại cả 87, đề xuất ngưỡng mới ≥ "longest shown whole"; có dòng `SK116 CUT` → bài đó chuyển SK-167 (attachment `SK116-cut-scientist` có file, khoá thẻ, EN, VI).
- Quét Scientist toàn bộ khoảng 34 phút (+ một lần bấm check mỗi bảng).

**4. `openTop`**: đọc lại ticket lúc 11/12 cuối việc, chưa có mục `### designer ảnh (11/12)`: **chờ designer**. Chưa đổi token, không cần `OneBasketBubbleFitTests`. Nếu designer ghi số mới thì áp token và thêm `OneBasketBubbleFitTests` vào lượt máy.

**4b. `openTop` 22 → 8 (sau khi designer chốt)**: `OneBasketLayout.openTop` = 8 (`PlaySort.swift`), stage iPhone 308, iPad `360 + 8`. Số cứng: không test nào ghi 322; sửa một kỳ vọng ở `OneBasketSessionTests.messageRowFitsItsLongestLine` vì trang 16e (745) giờ đủ chỗ cho stage 308 với hàng lời 109, nên câu cần 109 không còn lấy chỗ của giỏ (giỏ chỉ nhường khi câu cao hơn hàng lời trang đã có). Tính tay iPhone 16 (740, 4 thẻ): ô kệ vẫn 104, giỏ mở 282 → 296 cao; 14 pt dư đi vào giỏ, không vào ô kệ (khác ghi chú designer "ô kệ thêm 14 pt"). `build-for-testing` generic: `** TEST BUILD SUCCEEDED **` (log `apps/ios/build/sk166-build2.log`).

**File đổi**
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/PlaySort.swift`, `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/OneBasketSessionTests.swift` (mục 4b)
- `apps/ios/Packages/SKKit/Package.swift`
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/ArrangeFit.swift`
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift`
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/StripStopsTests.swift` (mới)
- `apps/ios/ScienceKidsUITests/SK166StripEdgeUITests.swift` (mới)
- `apps/ios/ScienceKidsUITests/SK116ArrangeLabelsUITests.swift`

**Lệnh cho lượt máy tester** (iPhone 16, `pgrep -x xcodebuild` rỗng, không chạy song song với `content-cli build`/`tts`; gói `content/.build/pack` phải là bản build cuối của dev):
```
cd apps/ios && ./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -derivedDataPath build/DerivedData > build/sk166-tester-build.log 2>&1
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -derivedDataPath build/DerivedData \
  -resultBundlePath build/sk166.xcresult \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:LessonPlayerTests/StripStopsTests \
  -only-testing:LessonPlayerTests/OneBasketBubbleFitTests \
  -only-testing:LessonPlayerTests/OneBasketSessionTests \
  -only-testing:ScienceKidsUITests/SK166StripEdgeUITests \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests \
  TEST_RUNNER_SK_MUTE_AUDIO=1 > build/sk166.log 2>&1
grep -E "SK116 sweep|SK116 CALIBRATION|SK116 CUT" build/sk166.log
```
- `SK116ArrangeLabelsUITests` gồm cả quét Explorer, Discoverer, Scientist và 5 bảng mẫu; muốn ngắn thì thay bằng `-only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryScientistBoard` cộng `testEveryDiscovererBoard` (Discoverer có `arrange_label_long` 3).
- `openTop` đã đổi (mục 4b): `OneBasketBubbleFitTests` và `OneBasketSessionTests` đã có trong lệnh trên; xem bằng mắt màn giỏ một giỏ (`SK071OneBasketUITests`, tuỳ chọn).
- Xem bằng mắt: `sk166-stack-01-placed`, `sk166-stack-02-end` (không ô nào cắt mép trái), so với `sk151-l6-02-play` cũ.
- Kiểm thêm khi xem: kéo dải ngân hàng ở bảng 5–6 thẻ Discoverer khác (vd. SK-116 `testSK106Lesson6RowStrip`, có trong lệnh trên) dừng đúng mép thẻ, bóng thẻ nhấc lên không bị cắt.
- Tuỳ chọn trên Mac (không cần simulator): `cd apps/ios/Packages/SKKit && SKKIT_PORTABLE=1 swift test`.

### dev máy kiểm (11/12)
Làm trong `tools/content-cli`; không đụng `content/`, không build, không TTS, không commit.

**1. `images check`** (`src/images/same-as.ts` mới, gọi từ `check.ts`; resolve bằng chính `SelectionSet` của `build`)
- `same_as` chết là **lỗi**, in `file:khoá / …`, exit 1: file bài đích không có, khoá đích không có, chuỗi mà build từ chối, và file chọn ảnh không nạp được (kể cả same_as trong file chết). Phần hình ghép (`composed.parts`) cũng kiểm.
- `same_as_chain` là **warning** (exit 0): `same_as` sang bài khác mà đích lại là `same_as`; dòng in có gốc đề xuất ("trỏ thẳng `<bài> <khoá gốc>`"). Dòng tổng kết thêm `same_as chết N · same_as_chain N`.
- Test `test/same-as.test.ts` (4 ca): con trỏ tốt; chết (thiếu file, thiếu khoá, same_as trong file) + exit 1; chuỗi + exit 0 + gốc đề xuất; phần hình ghép chết.
- Đo: bản `HEAD` chép ra thư mục tạm → `same_as_chain` **17**, chết 0 (đúng số bước 0). Kho hiện tại (designer đã gỡ) → chain **0**, chết **0**; `image_small` 42 → 25, lệch khung 0, `image_reused` 313.

**2. `multi_choice_single_correct`** (warning, `age-rules.ts`): `multi_choice` ở Khởi động/Quiz có đúng 1 đáp án đúng và `instruction.en` khớp "pick all" hoặc "all (of) the right/correct answers". "…right answer or answers." không bắt. Test dương + âm trong `age-rules.test.ts`; `ISSUE_LEVELS` và README có dòng mới. Đo toàn kho: **32** (Discoverer 25, Scientist 7), đúng kỳ vọng.

**3. `rubric_*` → error** (`validate/rubric.ts`). Đo toàn kho (cả ba nhóm, Explorer gồm): `rubric_sentence_length` 0, `rubric_basis_missing` 0, `rubric_axis_question` 0, `rubric_key_point_name` 0 → **error**. Còn dòng: `rubric_term_ceiling` 19, `rubric_lead_sentence` 7 → giữ warning. `rubric_number_density` cũng 0 hiển thị (1 chỗ miễn bằng `>`) nhưng ngoài danh sách của pm nên **giữ warning**; pm muốn đổi thì một dòng.
- Sửa test bám severity (`rubric.test.ts`). Ba nhóm test dùng bản chép bài 1 không có dòng "Câu hỏi trục" (bản chép bỏ `archived`) nay đỏ vì rubric là error → chúng chạy với `rubric_warnings: false`: thêm `rulesFileWithoutRubric()` vào `test/helpers.ts` (markdown, syllabus, topic-route), `scientist.test.ts` tắt rubric trong rules chép. README và `--help` ghi lại.

**4. `play_message_long` (việc thêm từ ios-dev)**: không đếm `feedback` thẻ của `arrange_board` khi nhóm chơi `check_all` (Discoverer, Scientist, và cả khi rules thiếu khoá `arrange_mode`); Explorer (`one_slot_at_a_time`) vẫn đếm, `sort_into_groups` không đổi. Test âm (Discoverer, Scientist không báo) + dương (Explorer báo, đúng thông điệp 101 > 80). Đo toàn kho: mất `khi-hau-tren-trai-dat/07:279` và `trai-dat-chuyen-dong/07:311`; còn **1** `cac-vi-sao-va-vu-tru/04:242` (`done`, 80 > 78).

**5. `run-vi.sh`**: trong repo chưa có file này (các bản nằm ở thư mục tạm của phiên), nên thêm bản dùng chung `tools/content-cli/scripts/run-vi.sh <thư-mục-tiến-độ> <nhóm/chủ-đề>...` (đúng khuôn các script cũ: TTS VI từng chủ đề, `progress.txt`, `VIDONE`/`FAIL`) có khoá PID ở `content/.build/tts/.run-vi.lock` (đổi bằng `RUN_VI_LOCK`). Lần hai: exit **3**, in `PID <pid>`; khoá của PID đã chết tự gỡ; thoát (kể cả lỗi) thì gỡ khoá; ghi khoá bằng noclobber để hai lượt đồng thời không cùng thắng. `RUN_VI_CMD` thay lệnh TTS. Test `test/run-vi-lock.test.ts` (3 ca, lệnh giả, không gọi TTS thật): lần hai khi lần một đang chạy, khoá chết, lệnh thất bại. Lô sau nên gọi script này thay vì chép tay.

**6. Test content-cli**
- Ngưỡng "validate dưới 5 giây" → **8 s** (`markdown.test.ts`, comment lý do: 273 file, đo 4,0–4,3 s khi chạy gộp, máy hay bận). Có một lượt đo 8,58 s khi cả bộ đang đỏ và chạy lại nhiều tiến trình; hai lượt cuối 4,1 và 3,9 s.
- `npm run typecheck`: sạch.
- Chạy gộp `npm test`, hai lượt cuối (sau khi sửa test như trên): **809 test, 806 pass, 3 fail**, cả hai lượt, đều là ba ca `audio-opus` "mẫu 1/2/3 vi: cùng PCM giải mã" (MD5 PCM của ta ≠ mẫu); mẫu 4–6 en và "chuyển mã Opus thật" xanh. Lượt trước đó (trước khi sửa test rubric) cũng đỏ đúng ba ca này.
- Tìm nguyên nhân: ba ca **xanh** khi chạy riêng file, khi chạy cùng từng nhóm 6 file test, và khi chạy **tuần tự toàn bộ** (`--test-concurrency=1`: **809/809 xanh**, 98 s). Đỏ chỉ khi cả bộ chạy song song. `afconvert` giải mã cho cùng MD5 (12 lượt song song), `ffmpeg` giải mã mẫu ổn định (16 lượt), `transcodeClip` 16 lượt song song cho cùng MD5 với mẫu: không tái hiện được ngoài bộ test đầy đủ. Kết luận: phụ thuộc tải máy, chưa rõ khâu nào (nghi bước mã hoá libopus hoặc `afconvert` khi máy quá tải), không liên quan thay đổi lần này (không đụng mã audio, `docs/audio-samples` không đổi). Không xoá ca. Đề xuất: giữ ca, chưa đóng dòng này; muốn ổn thì chạy `--test-concurrency=2` hoặc tách ba ca khỏi bộ song song. Theo dõi.

**7. Số trước và sau (toàn kho)**
| | trước | sau |
| --- | --- | --- |
| `images check`: `same_as_chain` (HEAD → hiện tại) | 17 | 0 (designer gỡ) |
| `images check`: `same_as` chết | không kiểm | 0 |
| `images check`: `image_small` | 42 | 25 (designer đang sửa) |
| `images check`: lệch khung | 0 | 0 |
| `validate`: lỗi | 0 | 0 (exit 0) |
| `validate`: cảnh báo | 783 (không luật mới) | 813 (+32 `multi_choice_single_correct`, −2 `play_message_long`) |
| `multi_choice_single_correct` | — | 32 (25 + 7) |
| `play_message_long` | 3 | 1 |
| `rubric_*` còn hiển thị | 26 | 26 (`term_ceiling` 19, `lead_sentence` 7), 4 mã đã là error nhưng 0 |

**Còn lại cho pm/tester:** khoá `same_as` đã sẵn cho SK-167, SK-168; SK-167 (7 câu) và SK-168 (25 câu) sẽ hết cảnh báo `multi_choice_single_correct` khi sửa chữ (tắt luật bằng cách đổi sang "Pick the right answer or answers." hoặc `single_choice`). Không đổi chữ ký RPC hay định dạng gói; ios-dev không cần làm gì thêm.

**Bổ sung (11/12, phiên chính chốt):**
- `rubric_number_density` → **error** (0 dòng hiển thị; chỗ miễn bằng `>` giữ). Nay 5 mã rubric là error (`sentence_length`, `axis_question`, `key_point_name`, `basis_missing`, `number_density`), 2 mã warning (`term_ceiling` 19, `lead_sentence` 7). Test `rubric.test.ts` thêm assert severity. `validate` toàn kho vẫn exit 0.
- `npm test` tách `audio-opus.test.ts`: bộ chính chạy song song (`ls test/*.test.ts | grep -v audio-opus`), rồi `npm run test:audio` (file đó chạy riêng) nối bằng `&&`. Comment lý do ở khoá `//test` trong `package.json`. Hai lượt `npm test`: lượt 1 **789 + 20 = 809 pass, 0 fail**, lượt 2 **789 + 20 = 809 pass, 0 fail**; typecheck sạch.
- **Nợ (cho pm chuyển A5):** tìm nguyên nhân `audio-opus` "mẫu 1–3 vi: cùng PCM giải mã" lệch MD5 khi cả bộ chạy song song (xanh khi chạy riêng, theo nhóm, và tuần tự); afconvert/ffmpeg/`transcodeClip` song song không tái hiện được. Hiện chỉ né bằng cách tách lượt chạy.

### designer ảnh (11/12)
Chỉ sửa JSON chọn ảnh, `content/images/own|composed`, canvas. Không sửa md, không build, không TTS, không commit.

**1. `same_as`:** 17 chuỗi đã trỏ thẳng gốc (`tray.tray_mountain` ×10, `tray.tray_island` ×4, `tray.tray_white_cloud` ×2, Scientist `learn.read.read_p2` ×1); chỉ đổi dòng `same_as`, giữ `lesson`. Khoá trung gian (`q1.q1_mountain`, `q3.q3_island`, `q1.q1_white`, `arrange.arrange_model`) giữ nguyên vì bài của nó còn dùng. Script quét của dev: chết 0, chuỗi 0; `images check`: `same_as chết 0 · same_as_chain 0`.

**2. `image_small` 42 → 4** (không đổi nội dung ảnh nào ở 38 dòng đã sửa). Cách: `images fetch <chủ đề> --larger` từng chủ đề (SK-069 mục 5: cache cũ tải bản 1280 px dù gốc Commons lớn hơn). Cách đó sửa 30 dòng: `red_soil` (gốc 2694 px, 7 dòng), `gills` (5), cá chép, mèo, sứa, bé trai q6, voi, v.v. Sau đó chỉnh tay 8 dòng:

| Gốc | Dòng | Cách sửa | Kết quả |
| --- | --- | --- | --- |
| `q3_jelly` (+ `q4_black`) NOAA 1920×1080 | 2 | crop rộng hơn quanh con sứa (0,1771×0,3704 → 0,32×0,6688) | 614×722 |
| `q4_tank` | 1 | thay ảnh 500×667 bằng ảnh hai bình khí lặn CC BY 4.0 (R. Henrik Nilsson, 1904×3892), cắt dải 5:2 hai van và vai bình, bỏ nhãn chữ; alt "Air tanks for diving" vẫn đúng | 1024×409 |
| `tray_brick` (Flickr 1024) | 1 | crop rộng cùng tỉ lệ (0,45×0,6 → 0,7×0,93) | 717×632 |
| `vocab.scales` (Flickr 1024) | 1 | crop rộng thêm 4% | 604×367 |
| `w1_mammoths` | 1 | cùng tranh Mauricio Antón, bản gốc 2584×1263 (`Ice age fauna of northern Spain`, CC BY 2.5), dải bốn con voi | 1024×410 |
| `q2_flat` | 1 | crop rộng thêm 1% trên PNG gốc 1991 px | 617×267 |
| `tray_flat_teeth` (hình ghép) | 1 | dựng lại từ bản 896 px (70% dải răng, đệm trắng vuông) | 630×630 |

Credit ghi đủ trong JSON; `images fetch` 0 lỗi; mở bằng mắt các crop mới (tank, sứa, răng, gạch, thằn lằn, voi): đúng vật, không chữ.

**Còn 4 dòng, chuyển SK-168 (cần đổi nội dung ảnh, nên đổi `alt`):**
- `tray_mammoth`, `q3_mammoth`, `vocab.mammoth` (449×465, 3 dòng): tranh Antón 1320 px chỉ còn bản này; bản 2584 px không cắt được một con voi mà không dính con bên cạnh. Đề xuất ảnh mới: `Woolly mammoth model Royal BC Museum in Victoria.jpg` (CC BY 2.0, 5472×3648, một con, không chữ). Alt "A painting of a mammoth" đổi thành "A model of a mammoth"; thêm VI.
- `q4_hen_eggs` (348×435, Flickr 1024, CC0): ảnh gốc tối đa 1024 và có tay giả, bao tay. Đề xuất `Eggs (5237987733).jpg` (CC BY 2.0, Moyan Brenn, 3840×2390; crop 4:5 left 0,3906 top 0,1129 width 0,375 height 0,7529, tránh dòng chữ bản quyền ở đáy). Trứng nâu trong rơm: alt "Hen's eggs in a basket" đổi thành "in straw", brief ở md còn ghi "rổ mây lót vải đỏ".

**3. `own/`:** xoá 60 file (`git rm`, chưa commit); giữ `ho-hap/crayons.jpg` vì là nguồn của `crayons-4x5.jpg` (note của `q3.q3_crayons` ghi cắt từ nó; không có bản `-4x5` nào khác). `baton`, `bicycle`, `fishing`, `jianzi` không có bản `-4x5`, đã xoá. Grep tên 60 file trên `content/` (trừ `.audio`, `.build`, `.images`) và `tools/`: 0.

**4. `vocab.ancient`** (`su-song-dau-tien.json`): 0 chỗ trỏ, đã bỏ (md bài 02 đã bỏ từ `ancient` ở SK-151).

**5. `openTop` 22 → 8** (ios-dev áp). Lý do: 22 pt trên giỏ mở không chứa gì (đĩa trong giỏ nhô tối đa 22 pt trên vành, bắt đầu từ y 6 của tờ 190×300; "pop" lệch ~3 pt; nắp rơi -36 pt vẫn trong khoảng `gap` 12 phía trên). Khoảng bong bóng → vành: 12 + 8 + 28 = 48 pt (trước 62), có đĩa còn 26 pt. Đã sửa `Explorer-Play-OneBasket.dc.html` và `-RM.dc.html`: sân giỏ 322 → 308, giỏ mở `top` 22 → 8, giỏ nhỏ 212/90 → 198/76, bản xong 140 → 126, `--fy` tính theo 308 (giỏ chờ vẫn -122). Không có bản Discoverer; hai canvas iPad dựng bằng flex, không có `openTop`. Số cho ios-dev: `OneBasketLayout.openTop` = 8; `stage` = 308 (sheet 300 + 8); kiểm `OneBasketBubbleFitTests` vẫn 0 cắt, ô kệ được thêm 14 pt chỗ. Chưa chụp canvas (không dựng lại trong phiên này).

**Số cuối** `images check content/images/*/*/`: 237 file · lệch khung 0 · `image_small` 4 (trước 42). Theo chủ đề: `be-mat-trai-dat` 7 → 0, `da-va-dat` 8 → 0, `dai-duong` 2 → 0, `ho-hap` 7 → 0, `nao-bo-va-giac-quan` 6 → 0, `khung-long` 12 → 4. `image_reused` không đổi (Discoverer 169, không việc của bước này).

File đổi: 11 file chọn ảnh `same_as` (10 Discoverer, 1 Scientist), 5 file chọn ảnh theo mục 2 (`dai-duong/bien-sau-toi-tam`, `ho-hap/vi-sao-ta-phai-tho`, `da-va-dat/lam-quen-voi-da`, `khung-long/khung-long-la-gi`, `khung-long/khung-long-an-gi-song-ra-sao`), `scientist/lich-su-trai-dat-va-su-song/su-song-dau-tien.json`, composed `tray_flat_teeth.jpg`, 60 file `own/` xoá, hai canvas OneBasket.

### dev build (11/12)
Không đổi chữ nên không TTS; `pgrep -x xcodebuild` rỗng. Trước build: `validate` exit 0 (0 lỗi, 813 cảnh báo), `images check` exit 0 (lệch khung 0, `image_small` 4, `same_as` chết 0, chain 0), `npm test` **809/809** (789 + 20 `audio-opus` chạy riêng).
- build phẳng exit 0 (73 s); `--split` exit 0 (63 s); `publish --dry-run` exit 0 (47 s): 54 708 file, 479,2 MB, không upload; `r2-dryrun` đã dựng lại. Ảnh `.webp` trong gói phẳng: 5 705.
- **Hash:** phẳng `cd2abadcdee5` → **`1196abd6afcb`**; tách `8c3a62baeff6` → **`d0637825415c`**.
- `check-pack` phẳng exit 0 (1 728 s); `check-pack` remote exit 0 (1 807 s); `check-bundle` exit 0 (376 s). `ALLDONE` 15:02. Cả 6 bước xanh.

### tester review (11/12)
Đọc `git diff`, `git status` (60 file `own/` đã `git rm`). Không sửa code hay nội dung.

**Đạt**
- `images check`: `same_as` chết là lỗi in `file:khoá`, `same_as_chain` là warning in gốc đề xuất. Thử thật trên bản chép `discoverer/khung-long` với một khoá đích giả: in 3 dòng `same_as chết`, dòng tổng `same_as chết 3 · same_as_chain 0`. Chuỗi liên bài (đích lại có `lesson`) đi qua nhánh lỗi của `build`, không lọt. Test `same-as.test.ts` 4 ca dương và âm, có assert exit 1 và exit 0. Toàn kho: chết 0, chain 0.
- `multi_choice_single_correct`: test dương (3 câu chữ) và âm (3 câu chữ, 2 đáp án đúng, `single_choice`). Chạy `validate` thật: 32 dòng (khớp số máy).
- `play_message_long`: âm Discoverer và Scientist, dương Explorer.
- 5 mã `rubric_*` thành error, test bám severity, bản chép bỏ "Câu hỏi trục" nay exit 1 (đã sửa test cho khớp).
- `run-vi.sh` khoá PID, thử bằng `RUN_VI_CMD` giả (`sleep 8`), không gọi TTS:
  - lần hai khi lần một chạy: exit 3, in `PID 77390` (đúng PID lần một);
  - lần một xong: khoá được gỡ;
  - khoá của PID đã chết: in "khoá cũ ... đã chết, gỡ khoá", chạy exit 0, khoá gỡ.
- `npm test`: bộ chính 789/789, `audio-opus` riêng 20/20, `typecheck` sạch.
- `own/`: 60 file đã xoá, `grep -F` tên file trên `content/`, `tools/`, `design/`, `apps/ios`: 0 chỗ trỏ. Giữ `ho-hap/crayons.jpg` có lý do.
- Giấy phép: mục thêm mới trong diff chỉ có `CC BY 4.0` (bình khí, R. Henrik Nilsson) và bức tranh Antón `CC BY 2.5` (bản gốc lớn hơn, đã có credit). Toàn kho Discoverer/Scientist/Explorer chỉ có CC0, Public domain, PDM, CC BY. Không CC BY-SA, NC.
- Hai canvas OneBasket: sân 322 → 308, giỏ mở top 8, giỏ nhỏ 212/90 → 198/76, bản xong 140 → 126, đều nhất quán; khớp `OneBasketLayout.openTop = 8`.
- Ảnh mở bằng mắt (từ gói `.build/pack`, đã nén còn ≤ 800 px):
  - gạch: đúng chồng gạch nung, rõ;
  - thằn lằn (vảy): rõ, đúng vật;
  - dải voi: bốn con voi ma mút, đúng tranh Antón, không chữ;
  - sứa: đúng, rõ;
  - mang cá: rõ;
  - răng: dải răng hoá thạch trên nền trắng, đúng vật, nhưng hai dải trắng lớn trên dưới (xem góp ý 2);
  - bình khí: xem góp ý 1;
  - đất đỏ: xem góp ý 3.

**Lỗi**
1. **Test mới của chính ticket đỏ** (`ScienceKidsUITests/SK166StripEdgeUITests.swift:46,51,57,58`, `testStackStripCellsStayInsideThePage`). Hai lỗi trong test, không phải lỗi app (đã xem ảnh `sk166-stack-01/02/03`, không ô nào bị cắt):
   - Khung phần tử probe `lesson.arrange.hole.<key>` rộng 110, ô thật 96: mỗi bên thừa khoảng 7 pt (bóng). Ô sát lề trang có `minX` 13 trong khi lề 20, nên `frame.minX >= margin - 0.5` đỏ ở "every card placed", "end stop", "start stop" (`arrange_needle -93`, `arrange_shaped_stone 13`, `arrange_point 13`). Cần trừ phần inflate hoặc đo theo ảnh, không so thẳng khung.
   - Dòng 57: `first = hole.<cards[0]>`. `cards` là thứ tự đáp án (pot, needle, point, ...), còn ngân hàng xáo: ô đầu hàng là `arrange_point` (13), `arrange_pot` nằm cuối (437). Phải lấy ô có `minX` nhỏ nhất trong khung nhìn.
   - Hệ quả: tiêu chí "UI test khẳng định ô nằm trọn" chưa đạt dù hình đúng. Gửi: ios-dev. Lượt máy chỉ chạy một lần theo luật nên chưa chạy lại; cần lượt tester khác sau khi sửa.

**Góp ý**
1. `e7bfd52d` bình khí (`q4_tank`): crop chỉ là hai van và vai bình vàng nối bằng ống, khó nhận ra "bình khí thợ lặn" với bé (không thấy thân bình). Đủ pixel nhưng kém dễ nhận hơn ảnh cũ; designer/editor cân nhắc khi sửa SK-168.
2. `tray_flat_teeth` (hình ghép răng): dải trắng trên và dưới chiếm khoảng 45% khung vuông, răng chỉ chiếm giữa. Hiện ra bé hơn mong đợi trên thẻ.
3. `red_soil` (`f3884015`, 800×365 trong gói): ảnh nhoè chuyển động, độ nét thấp dù qua ngưỡng pixel. Qua `image_small` nhưng nhìn không "sắc" như các ảnh khác.
4. `PlaySort.swift:155`: comment "stage 322" cũ, đổi thành 308.
5. `run-vi.sh`: nếu hai lượt cùng thấy khoá chết thì cùng `rm` và có khe hở nhỏ (lượt A gỡ sau khi lượt B đã ghi khoá mới). Hiếm, ghi nhận.
6. `ArrangeBoardView` mask: lề trái mask chỉ rộng nửa `gap` (5 pt), bóng thẻ ở cột đầu bị cắt bên trái 5 pt khi nhấc thẻ (thẻ nhấc rời khỏi vị trí nên hầu như không thấy). Không chặn.
7. `OneBasketSessionTests.messageRowFitsItsLongestLine`: kỳ vọng bị nới (nhánh `else` giữ `open` không đổi). Lý do ios-dev nêu hợp lý, ghi để pm biết đây là nới test chứ không phải thêm test.

### tester lượt máy (11/12)
iPhone 16, UDID `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, một lượt, không máy khác. Trước: `memory_pressure` free 31%, đĩa còn 54 GiB (10 GiB đã dùng), `pgrep -x xcodebuild` rỗng. Sau: free 43%, đĩa còn 50 GiB. `simctl shutdown`: máy đã ở trạng thái Shutdown (không còn máy nào Booted). Log `/private/tmp/claude-501/s/235946646309/scratchpad/S166/T/` (`bootstrap.log`, `build.log`, `test.log`). Tắt tiếng `TEST_RUNNER_SK_MUTE_AUDIO=1`.

Lệnh: `./bootstrap.sh` exit 0 · `build-for-testing` exit 0 · `test-without-building` exit 65 (một test đỏ). `xcresulttool get test-results summary`: **40 test, 39 pass, 1 fail, 0 skip**.

| Bộ | Kết quả |
| --- | --- |
| `ContentPackTests` | 16/16 pass |
| `StripStopsTests` | pass (3 test) |
| `OneBasketBubbleFitTests` | 2/2 pass |
| `OneBasketSessionTests` | 10/10 pass |
| `SK116ArrangeLabelsUITests` | 8/8 pass (Discoverer 1415 s, Explorer 94 s, Scientist 2291 s, cộng 5 bảng mẫu) |
| `SK166StripEdgeUITests` | **0/1: FAIL** (lỗi trong test, xem review mục Lỗi 1) |

`grep "SK116 sweep|SK116 CALIBRATION|SK116 CUT"`:
```
SK116 sweep discoverer: 48 boards, 376 names measured, 0 problems, 0 names cut
SK116 CALIBRATION discoverer: limit EN 22 VI 21; over the limit: 3 whole, 0 cut; under: 202 whole, 0 cut; longest shown whole EN 26 VI 28
SK116 sweep explorer: 14 boards, 0 names measured, 0 problems, 0 names cut
SK116 sweep scientist: 67 boards, 639 names measured, 0 problems, 0 names cut
SK116 CALIBRATION scientist: limit EN 22 VI 21; over the limit: 87 whole, 0 cut; under: 255 whole, 0 cut; longest shown whole EN 42 VI 46
```
Không có dòng `SK116 CUT`. Với 87 `arrange_label_long` Scientist: nhận lại hết (87 hiện trọn, 0 cắt, 0 vấn đề); `messages.done` đo thêm cũng 0 vấn đề. Đề xuất ngưỡng mới cho nhóm Scientist: nhãn dài nhất hiện trọn EN 42, VI 46, nên nâng được tới mức đó (dev cân nhắc cho có đệm). Discoverer 3 nhãn vượt cũng hiện trọn (EN 26, VI 28).

Ảnh `sk166-stack-*` đã xem:
- `-01-placed` và `-02-end`: ba ô trống đầu hàng dưới nằm trọn từ lề trái, không ô nào bị cắt mép; còn khoảng trống bên phải. So với `sk151-l6-02-play` cũ (ô cắt ở mép trái), lỗi đã hết.
- `-03-start-again` (và `-00-start`): ba ô trọn, ô thứ tư ló ra mép phải ("còn nữa"), ô đầu ở lề 20.
- Chưa có ảnh màn một giỏ (`SK071OneBasketUITests` không nằm trong lệnh); `openTop` 8 chỉ kiểm bằng `OneBasketBubbleFitTests` và `OneBasketSessionTests` (xanh). Khoảng nắp rơi với bong bóng ở giỏ 8 pt: chưa xem bằng mắt.
- Ảnh con trỏ `same_as` đổi: chỉ kiểm qua `ContentPackTests` xanh (gói mở, toàn vẹn) và `images check`; chưa chụp màn nào cho từng gốc (không có UI test trong lệnh). Chưa kiểm bằng mắt.

`SKKIT_PORTABLE=1 swift test` (sau lượt máy, `--scratch-path` riêng): **205 test pass**, 0 fail.
`npm test` content-cli: 789 + 20 (audio riêng) pass; `typecheck` sạch.

Kết luận: **chưa đạt**. App sửa đúng (xem ảnh), nhưng UI test mới đỏ do lỗi trong test; một lỗi, gửi ios-dev.

### ios-dev sửa test (11/12)
Sửa lỗi 1 của tester review (test đỏ do cách đo, app không đổi hình) và góp ý 4, 7. Không chạy simulator.

- **Probe ô trống** (`Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift`, `ArrangeHoleProbe`): phần tử `lesson.arrange.hole.<key>` không còn là chính hình lõm (khung trợ năng của nó ôm cả bóng `sunken`, rộng 110 cho ô 96), mà là một overlay vô hình (cùng kiểu `ProbeMarker`) phủ đúng khung layout của ô; hình lõm vẫn `accessibilityHidden`. Chỉ có dưới `-SKPlayProbe YES` bản DEBUG; release không đổi. Không trừ hằng số, không nới ngưỡng.
- **`SK166StripEdgeUITests`**:
  - đo bề rộng ô trên các thẻ (nút, khung không có bóng) lúc bắt đầu; mỗi lần đo ô trống thì khẳng định `hole.width == cellWidth ± 1`, nên nếu probe lại ôm bóng thì test báo đúng chỗ thay vì báo "cắt lề";
  - điểm dừng đầu: lấy ô trong khung nhìn (không bị mask) có `minX` nhỏ nhất, so với lề trang ± 1; bỏ `cards[0]` (thứ tự đáp án, ngân hàng đã xáo);
  - cùng lỗi ở kiểm "ô cuối nằm trọn" tại điểm dừng cuối (`frames.last` theo thứ tự đáp án): đổi thành ô có `maxX` lớn nhất;
  - tách `isMasked` dùng chung; ngưỡng giữ nguyên (`margin − 0.5`, nửa gap cho mask).
- **Góp ý 4**: comment `OneBasketLayout` ở `PlaySort.swift` "stage 322 … 22 above it" → "stage 308 … 8 above it, `openTop`".
- **Góp ý 7** (`OneBasketSessionTests.messageRowFitsItsLongestLine`): nới là đúng (trang 16e: hàng tin nhắn đã là 109 trước khi đo, nhu cầu 109 không đổi gì) nhưng siết lại: nhánh `else` giờ khẳng định nhu cầu **bằng đúng** hàng cũ và **cả layout** bằng `before` (không chỉ giỏ), và đếm số lần rơi vào nhánh này ≤ 1 trên cả hai trang. Nhu cầu nhỏ hơn hàng cũ đã bị chặn bởi `messageRow == need` ở trên.

Kiểm (máy Mac, không simulator):
- `SKKIT_PORTABLE=1 swift test`: 205 test pass (LessonPlayer không chạy ở chế độ này, xem dưới).
- `xcodebuild build-for-testing -scheme ScienceKids -destination 'generic/platform=iOS Simulator' -derivedDataPath build/DerivedData`: exit 0 (biên dịch `LessonPlayerTests` và `ScienceKidsUITests`). `OneBasketSessionTests` và `SK166StripEdgeUITests` **chưa chạy**: chờ lượt máy tester.

Lệnh cho tester chạy lại (iPhone 16, một lượt):
```
cd apps/ios && ./bootstrap.sh
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -derivedDataPath build/DerivedData > build/sk166-tester-build2.log 2>&1
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination 'platform=iOS Simulator,name=iPhone 16' -derivedDataPath build/DerivedData \
  -resultBundlePath build/sk166-r2.xcresult \
  -only-testing:LessonPlayerTests/OneBasketSessionTests \
  -only-testing:ScienceKidsUITests/SK166StripEdgeUITests \
  TEST_RUNNER_SK_MUTE_AUDIO=1 > build/sk166-r2.log 2>&1
```
Tester cần xem: `SK166StripEdgeUITests` xanh; ảnh `sk166-stack-01/02/03` như lượt trước; nếu đỏ ở "is not the cell's frame" thì probe overlay chưa lấy đúng khung (báo lại ios-dev, kèm frame in ra). `SK116ArrangeLabelsUITests` không dùng probe ô trống nên không cần chạy lại.

### tester lượt máy 2 (11/12)
Máy iPhone 16 `3E0435D8-…` (một lượt, `TEST_RUNNER_SK_MUTE_AUDIO=1`; ngưỡng: free 34%, đĩa trống 51 GB, không có xcodebuild khác). Log: `/private/tmp/claude-501/s/235946646309/scratchpad/S166/T2/` (`build.log`, `test.log`); xcresult `apps/ios/build/sk166-r2.xcresult`. Đã `simctl shutdown`.

**Kết quả: KHÔNG ĐẠT.** xcresulttool: 11 test, 10 pass, 1 fail.
- `LessonPlayerTests/OneBasketSessionTests`: 10/10 pass (gồm `messageRowFitsItsLongestLine` đã siết).
- `ScienceKidsUITests/SK166StripEdgeUITests.testStackStripCellsStayInsideThePage`: FAIL.

**Lỗi (còn): probe `ArrangeHoleProbe` vẫn không phủ đúng khung ô.** Khung đọc được là 0.33 x 1.33 (bằng một ký tự khoảng trắng cỡ 1pt), tâm đúng ô (ví dụ `arrange_pot` x 67.83, y 669.33) nhưng không có bề rộng 96. Lỗi dạng `hole.width == cellWidth ± 1`: "0.333 is not equal to 96.0" ở mọi điểm dừng (start/end/every card placed), cộng lỗi "first cell in view at the page margin: 67.83 vs 20" (do minX lấy theo tâm, hệ quả của cùng lỗi). Kiểm hai chân (khung ô trong lề, ô cuối trọn) không đo được.
- Nguyên nhân khả dĩ: `ArrangeBoardView.swift` `ArrangeHoleProbe.body`: `.accessibilityElement(children: .ignore)` đặt sau `.frame(maxWidth:.infinity…)` trên `Text`; khung trợ năng đang theo nội dung chữ chứ không theo frame mở rộng. Gợi ý ios-dev: đặt `Color.clear.frame(maxWidth:.infinity,maxHeight:.infinity).contentShape(Rectangle())` (hoặc `Rectangle().fill(.clear)`) làm phần tử, rồi mới `.accessibilityElement`/identifier, tức dùng cùng cách với `ProbeMarker` nhưng cho hình phủ đầy; hoặc gán `accessibilityFrame` tường minh.
- Review diff: probe chỉ dưới `#if DEBUG` và `PlayProbe.isOn` (cờ `-SKPlayProbe`), release trả `content.accessibilityHidden(true)` như cũ: đạt. Comment `PlaySort.swift` (308 / 8 / `openTop`) đúng với hằng số `openTop = 8`: đạt. Test `OneBasketSessionTests` siết đúng ý (nhánh kept-row khẳng định `layout == before`, đếm ≤ 1): đạt.

**Ảnh**: `sk166-stack-00..03` (4 ảnh) có; xem `-01-placed` và `-02-end`: dải ô trống bắt đầu đúng lề trái (x 60px = 20pt), ba ô thấy trọn, không cắt mép; bố cục stack 5 thẻ không đổi so với lượt trước. Bằng chứng hình tốt, nhưng test tự động chưa xác nhận được vì probe sai.

Quyết: lỗi 1 chuyển lại ios-dev (vòng 2/3 cho test này). Không sửa code, không commit.

### ios-dev vòng 3 (11/12)
Sửa lỗi còn lại của `tester lượt máy 2`: probe ô trống chỉ có khung 0.33 × 1.33.

- Nguyên nhân: ở vòng 2, phần tử là một `Text(" ")` cỡ 1pt, đặt trong `.frame(maxWidth/maxHeight: .infinity)` rồi mới `.accessibilityElement(children: .ignore)`. Khung trợ năng của nó vẫn theo glyph chứ không theo khung mở rộng. `ProbeMarker` dùng được vì nó chỉ cần một điểm 1 × 1, không cần bề rộng.
- Sửa (`Packages/SKKit/Sources/LessonPlayer/Views/ArrangeBoardView.swift`, `ArrangeHoleProbe`): lớp phủ giờ là `Rectangle().fill(Tokens.Role.surfaceSunken.opacity(0.01)).frame(maxWidth: .infinity, maxHeight: .infinity)`, rồi mới `.accessibilityElement(children: .ignore)`, label, identifier và `.allowsHitTesting(false)`. Khung trợ năng của một hình tô là đường bao của nó, tức đúng cả ô. Hình này không có bóng nên không bị phình như vòng 1. Phần release và nhánh không bật probe không đổi.
- Test không đổi so với vòng 2.

Lượt máy (thay cho lượt tester vòng 3, theo phiên chính): iPhone 16 `3E0435D8-0B03-460B-B11D-6C953E81D0EA`, một lượt, không máy nào khác.
- Trước khi chạy: bộ nhớ trống 44%, đĩa trống 49 GiB, không có `xcodebuild` nào khác, không máy nào đang bật.
- Sau khi boot: bấm VOLUME_DOWN 20 lần; chạy với `TEST_RUNNER_SK_MUTE_AUDIO=1`.
- Xong: `simctl shutdown`, không còn máy Booted; bộ nhớ trống 40%.
- Log: `/private/tmp/claude-501/s/235946646309/scratchpad/S166/I3/` (`bootstrap.log`, `build.log`, `test.log`, `shots/`).
- Lệnh:
  - `./bootstrap.sh` exit 0;
  - `build-for-testing` exit 0;
  - `test-without-building -only-testing:ScienceKidsUITests/SK166StripEdgeUITests -resultBundlePath build/sk166-r3.xcresult` exit 0.
- `xcresulttool get test-results summary`: **result Passed, 1 test, 1 pass, 0 fail, 0 skip** (iPhone 16, iOS 18.3.1).
- Ảnh `sk166-stack-00..03` đã xuất. Ảnh `-02-end`: hàng ô trống bắt đầu đúng lề trái, ba ô trọn, không cắt mép.

Tester: chỉ cần review diff của `ArrangeHoleProbe` và xem ảnh trong `build/sk166-r3.xcresult`, không chạy lại. `OneBasketSessionTests` đã xanh 10/10 ở lượt máy 2, và vòng này không đổi gì trong đó.
