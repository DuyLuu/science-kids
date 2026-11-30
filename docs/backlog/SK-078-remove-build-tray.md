# SK-078 · Bỏ khay `build_tray` khỏi gói và app

Trạng thái: review (*29/11 sáng, PM:* phần dev và app xong, tester rà cả hai, lỗi T1/T2 đã sửa; còn Duy cài bản Release 0.2.0 lên iPhone, Duy commit; PM ghi chú SK-072/SK-073 khi Duy đóng. Chi tiết `docs/overnight-2026-11-29.md`) · Ngày: 2026-11-28 · Phụ trách: dev (schema, `content-cli`, `rules.json`, vector) → ios-dev (app) · Tester: tester · PM nghiệm thu
Nguồn: [docs/quiz-thinking-tools-proposal.md](../quiz-thinking-tools-proposal.md) mục 1 (T08), 10 (khay là Khó ở Discoverer, Quá sức ở Explorer), 11.4, 12 (quyết định 12, Duy 28/11 chiều: "bỏ hẳn trước đi, rồi tạo task để update những phần đó sang dạng mới"); [SK-071](SK-071-explorer-play-sort-into-groups.md) (giỏ Explorer, cảnh báo `explorer_play_legacy`); [SK-012](SK-012-ios-lesson-player.md) (vector `build-tray.json`); [SK-072](SK-072-play-tray-refuse-wrong-fade-zoom.md), [SK-073](SK-073-play-tray-pick-button-and-drag.md) (kệ khay); `technical-plan.md` B4.2 bảng block.

## Mục tiêu

Khay `build_tray` (Duy 28/11: "không hay và khó, phải chọn nhiều đáp án") rút khỏi gói nội dung và app **ngay**, không chờ dạng thay thế. Bài không có Chơi đi thẳng Học → Quiz. Markdown giữ nguyên block khay làm nguyên liệu cho lần đổi sang giỏ (SK-071 bước 2) hay `arrange_board` (SK-079, SK-080).

## Hiện trạng (28/11)

- **Nội dung:** **134** bài còn `## Chơi` → `### tray` → `type: build_tray`: 56 bài Explorer chưa đổi theo SK-071 và **78** bài Discoverer (`content/discoverer`, mọi bài, `success_when: all_required_and_no_limit`; trong đó 11 bài `archived: true`) *(rà 28/11 tối: tester đếm bằng máy; trước ghi 135 = 56 + 79 vì hit thứ 79 là một dòng ghi chú ở `da-va-dat/_topic.md:1088`, không phải bài)*. 8 bài Explorer #1 đã dùng `sort_into_groups`. Scientist chưa có bài.
- **Schema:** `packages/content-schema/schema/lesson.schema.json` dòng 126 ghi `play` trong `required`. `block.schema.json`, zod, fixture, contract test có `build_tray`. Vector `test-vectors/build-tray.json` (SK-012) và hàm `buildTray` trong `test-vectors/tools/reference-engine.mjs`.
- **content-cli:** `src/markdown/check.ts:313` bắt "## Chơi cần đúng một ### (block chơi)"; `validate/age-rules.ts` có `playTypesFor` đọc `rules.<group>.authoring.play_types` (mặc định `["build_tray"]`) và cảnh báo `explorer_play_legacy`; `build_tray` còn ở `images/aspect.ts`, `markdown/syntax.ts`, `markdown/convert.ts`. `content/rules.json`: explorer `play_types: ["sort_into_groups"]`, discoverer và scientist `["build_tray"]`; `image_expected` ba nhóm có `tray_item`.
- **App iOS:** `apps/ios/Packages/SKKit/Sources/ContentModel/Lesson.swift:29` khai báo `public let play: PlayBlock` (bắt buộc). `ContentModel/Blocks.swift:64` `PlayBlock` có ba case `buildTray`, `sortIntoGroups`, `unknown`; với `.unknown` LessonPlayer **đã** bỏ qua bước Chơi (tiền lệ cho đường "không có Chơi"). Engine `LessonEngine/BuildTray.swift`; màn khay trong `LessonPlayer/Views/PlayStep.swift`; `LessonPlayer/ShelfOrder.swift`; XP `computeXP(score:gameCompleted:rules:)` cộng `xp_game_complete` khi `progress.playCompleted` (`LessonSession.swift:700`). Test: `VectorHarness.swift` (vector khay), `PlayTrayPackTests`, UI test khay trong `SK047FlowUITests`, `LessonUITests`, `SK071RealLessonUITests.testOldTrayLessonToQuiz`, fixture `apps/ios/TestContent/explorer/fixture-explorer-ios/01-fixture-explorer-ios-lesson.json`.

## Phạm vi

Thứ tự bắt buộc: **(1) dev → (2) ios-dev → tester → PM → Duy cài bản mới.** Gói mới (bài không có `play`) chỉ đi cùng bản app đã nới `play`; không cài gói mới lên app cũ (app cũ coi `play` là bắt buộc, sẽ không decode được bài).

**1. Schema (dev, `packages/content-schema`)**
- `lesson.schema.json`: bỏ `play` khỏi `required`. Bài không có Chơi thì **không có khoá `play`** (cùng kiểu với `fact` ở SK-070: không có thì không có khoá, không phải `null`). *Brief 28/11 viết "bài thành `play: null`"; PM đề xuất bỏ khoá để theo tiền lệ. Dev chốt một trong hai, ghi vào ticket; nếu chọn `null` thì schema phải cho `null` và app decode cả hai.*
- Bỏ `build_tray` khỏi `block.schema.json`, zod, fixture hợp lệ, contract test. Fixture nào đang dùng khay làm `play` thì đổi sang giỏ hoặc bỏ `play`. Thêm fixture "bài không có `play`" (hợp lệ) và "bài có `play.type: build_tray`" (không hợp lệ).
- **`schema_version` giữ 1.** Đây là nới (trường bắt buộc thành tuỳ chọn), không đổi tên, không thêm trường bắt buộc (README content-schema, mục "Đổi kiểu phá vỡ"). Gói cũ có `build_tray` không được validate lại; app mới đọc gói cũ thì `build_tray` thành `.unknown` → bỏ Chơi.
- **`min_app_version`:** gói mới làm app cũ không decode được bài, nên dev nâng `min_app_version` ở manifest (hoặc bảng format → bản app đã có từ SK-026) lên bản app có SK-078. Ghi số bản vào ticket.
- Vector: xoá `test-vectors/build-tray.json`; bỏ `buildTray` khỏi `reference-engine.mjs`; tester cập nhật `check-vectors.mjs`, README (số file, số case: hiện 9 file, 225 case).

**2. content-cli (dev, `tools/content-cli`)**
- `markdown/check.ts`: bài **không có** `## Chơi` là hợp lệ. Có `## Chơi` thì vẫn cần đúng một `###`.
- `markdown/convert.ts`, `markdown/syntax.ts`: vẫn **đọc qua** block `### tray` `type: build_tray` không lỗi, nhưng **không xuất** vào gói; bài ra không có khoá `play`. Mỗi block bị bỏ cho một cảnh báo `play_legacy_tray` (áp mọi nhóm tuổi; thay `explorer_play_legacy`, bỏ mã cũ). **Thứ tự xử lý** *(rà 28/11 tối)*: block `build_tray` được `convert` bỏ qua **trước** khi `validate` kiểm `play_types`, nên bài khay chỉ ra cảnh báo `play_legacy_tray`, **không** ra lỗi "type không nằm trong `play_types`"; chỉ `type` lạ khác mới lỗi. Bài `archived: true` **không báo** `play_legacy_tray` (giữ `ARCHIVED_SKIPS` ở `validate/age-rules.ts:102`, đổi mã trong danh sách từ `explorer_play_legacy` sang `play_legacy_tray`).
- `validate/age-rules.ts`: `playTypesFor` mặc định bỏ `build_tray` (`PLAY_TYPES_BY_AGE`: explorer `["sort_into_groups"]`, discoverer và scientist `[]` tới khi SK-079, SK-080 thêm). Bài có `## Chơi` nhưng `type` không nằm trong `play_types` của nhóm (và không phải `build_tray`, đã bị bỏ ở bước trên) → lỗi như nay.
- `content/rules.json` (vùng dev/pipeline): discoverer và scientist `play_types: []`; explorer giữ `["sort_into_groups"]`. Bỏ `tray_item` khỏi `image_expected` ba nhóm. `test/rules.test.ts`: bảng `AUTHORING` và test "`PLAY_TYPES_BY_AGE` trùng `rules.json`" sửa theo.
- `images/aspect.ts` và `images check`: ảnh chỉ được block khay trỏ tới (khoá `tray_*`) **không vào gói**, không báo `image_missing`, **không tính chỗ dùng** (luật 7, `places_in_lesson`). File ảnh trong `content/images/` **giữ nguyên** để SK-079 và SK-071 bước 2 dùng lại. Dev ghi vào ticket số dòng `places_in_lesson`, `twice_in_run`, `image_small` trước và sau, vì bảng máy báo của SK-077 và SK-074 sẽ đổi.
- Chạy `validate content`, `build`, `check-pack`; ghi số cảnh báo theo mã vào ticket.

**3. App iOS (ios-dev, `apps/ios`)**
- `Lesson.swift`: `public let play: PlayBlock?` (`decodeIfPresent`). `PlayBlock`: bỏ case `.buildTray` và model `BuildTray`; **giữ** `.unknown` để gói cũ (hoặc gói có dạng mới hơn app) không crash và bỏ Chơi như nay.
- `LessonSession`: `play == nil` → không có bước Chơi; nút sang từ Học (sau `complete_when`) đi thẳng Quiz; `progress.playCompleted` giữ `false`; `computeXP` không cộng `xp_game_complete`. Chỉ báo bước hay thanh tiến trình (nếu có) không hiện ô Chơi.
- Xoá `LessonEngine/BuildTray.swift`; xoá phần khay trong `PlayStep.swift` (`trayRow`, chip nhóm, lời nhắn `full`, `missing`, `has_limited`, `balanced`, cờ `refused`); `ShelfOrder.swift` và `ContentScoring`, `AttemptStore`: xoá phần chỉ khay dùng, giữ `playCompleted`.
- **Giữ** `PlayShelf`, xem to, kéo, nút "Chọn", khoá chạm 0,3 s, lệch 12 pt, bàn tay gợi ý (SK-059, SK-072, SK-073) vì `SortStep` dùng chung. Chỉ xoá đường đi riêng của khay (`added`/`refused` vào khay).
- `Localizable.xcstrings`: chuỗi chỉ khay dùng ("Hết chỗ rồi", "chạm vào để bỏ ra"…) xoá; ios-dev liệt kê chuỗi đã xoá trong ticket. Clip `ui-voice` tương ứng: ghi danh sách, phiên chính dọn khi build.
- Test: bỏ vector khay ở `VectorHarness.swift`, `PlayTrayPackTests`, UI test khay (`testOldTrayLessonToQuiz`, phần khay của `SK047FlowUITests`, `LessonUITests`, test khay của SK-072, SK-073); fixture `TestContent/.../01-fixture-explorer-ios-lesson.json` đổi sang giỏ hoặc bỏ `play`. Các luồng UI Discoverer đi qua Chơi bằng khay thì sửa thành Học → Quiz. Thêm: unit "bài không có `play` → không bước Chơi, `XPAward.gameComplete == 0`"; unit "JSON có `play.type: build_tray` → `.unknown`, không ném lỗi"; UI "một bài Discoverer đi Học → Quiz".
- `apps/ios/README.md`: bỏ nhắc `build_tray`.
- Chạy unit SKKit và UI **một lần trên iPhone 16** (không iPhone 16 Pro, không mở nhiều simulator). Bản Release: phiên chính cài lên iPhone Duy.

**4. Markdown (content-editor, không bắt buộc, không chặn)**
- **Giữ nguyên** block `### tray` ở 134 bài *(rà 28/11 tối)*. Nếu rảnh, thêm một dòng `>` ở đầu block: "Khay không còn vào gói từ SK-078 (28/11); giữ làm nguyên liệu cho SK-071 bước 2 / SK-079." Không đổi gì khác trong bài.
- Không mở bài đang ở lô `fact` của SK-076 (tránh hai phiên sửa cùng file). Cách rẻ nhất: thêm dòng này khi mở bài ở SK-079 hay SK-071 bước 2, không mở lượt riêng.
- `content/TEMPLATE.md` (dòng 383, 616–676, mục khay): đổi thành "đã bỏ (SK-078)" và bỏ luật khay SK-072, khi content-editor mở TEMPLATE lần tới (lượt đầu theo thứ tự sửa TEMPLATE SK-081 → SK-080 → SK-083; SK-079 không mở TEMPLATE, *rà 28/11 tối*). Ghi đề xuất, không chặn.

**5. Tài liệu (pm)**
- `technical-plan.md` B4.2: dòng `build_tray` → bỏ (đã sửa 28/11, cùng lúc mở ticket).
- SK-072, SK-073: ghi chú phần Duy thử khay trên máy thật hết hiệu lực; thao tác của SK-073 (nút Chọn, kéo, khoá chạm) Duy thử trên màn giỏ. PM ghi khi đóng ticket này.

## Ngoài phạm vi

- Dạng Chơi thay thế: giỏ cho 56 bài Explorer (SK-071 bước 2), giỏ và `arrange_board` cho Discoverer (SK-079, SK-080).
- Sửa chữ bài học, ý chính, quiz; xoá ảnh `tray_*` trong `content/images/`.
- Canvas `Discoverer-Play.dc.html` (màn khay): designer sửa khi dựng màn giỏ Discoverer ở SK-079.
- Android; CMS.

## Tiêu chí nghiệm thu

Phần dev:
- [x] content-schema: fixture bài không có `play` qua; fixture có `play.type: build_tray` bị từ chối; test xanh. `schema_version` trong fixture vẫn 1. *(dev 29/11: `fixtures/valid/.../01-thuc-an-cho-ta-nhung-gi.json` là bài không có `play`; `fixtures/invalid/play-build-tray.json` → `/play/type`, `play-null.json` → `/play`, cả Ajv và zod; `npm test` 187/187)*
- [x] Vector: `build-tray.json` không còn; `node test-vectors/tools/check-vectors.mjs` và `run-reference.mjs` OK với số file mới (8 file). *(dev 29/11: 8 file, 170 case, cả hai exit 0; `check-vectors.mjs`, `run-reference.mjs` sửa tối thiểu, tester rà lại, xem Kết quả dev)*
- [x] `content-cli validate content`: 0 lỗi; cảnh báo `play_legacy_tray` = **123** (= 134 block khay − 11 bài Discoverer `archived` không báo nhờ `ARCHIVED_SKIPS`; 134 nếu dev bỏ skip; **dev ghi số thật** vào ticket) *(rà 28/11 tối; trước ghi 135 = 56 + 79)*; không còn mã `explorer_play_legacy`; mọi mã khác giữ số như trước (trừ mã ảnh liên quan khay, có bảng trước/sau trong ticket). *(dev 29/11: số thật **123** = 56 Explorer + 67 Discoverer; 0 lỗi; `explorer_play_legacy` 0; mã khác giữ nguyên trừ `alt_words_en` 20 → 19, dòng bớt là `alt` của `tray.tray_kite`)*
- [x] `content-cli build`: `grep -r build_tray content/.build/pack` = 0; 134 bài không có khoá `play` *(rà 28/11 tối)*; 8 bài Explorer #1 vẫn có `play.type = sort_into_groups`; `check-pack` OK. *(dev 29/11: grep 0 file; 134 bài không có `play`, 0 bài `play: null`; 8 bài giỏ; `check-pack` OK exit 0)*
- [x] `content/rules.json`: discoverer, scientist `play_types: []`; `image_expected` không có `tray_item`; `npm test` content-cli xanh. *(dev 29/11: 502/502)*
- [x] Manifest gói mới có `min_app_version` ≥ bản app SK-078; số bản ghi trong ticket. *(dev 29/11: **0.2.0** ở cả 21 chủ đề; ios-dev nâng `MARKETING_VERSION` 0.1.0 → **0.2.0**)*

Phần app (một lượt trên iPhone 16):
- [x] Mở `song-ho-va-vong-tuan-hoan-nuoc/01` (Discoverer): Khởi động → Học → **Quiz** (không màn Chơi) → Tổng kết → Thưởng. XP cuối = `xp_per_correct` × số đúng + `xp_lesson_complete`, không có `xp_game_complete`. *(ios-dev 29/11: UI `SK071RealLessonUITests.testLessonsWithoutPlayGoFromLearnToQuiz` pass, Thưởng hiện "+80 XP" = 6 × 10 + 20; unit `PlayPackTests.discovererLessonGoesFromLearnToQuiz` pass)*
- [x] Mở `cay-quanh-em/01` (Explorer chưa đổi): Học → Quiz, không màn Chơi. Mở `goi-ten-va-nhom-dong-vat/01`: vẫn chơi giỏ, xong giỏ có `xp_game_complete`. *(ios-dev 29/11: UI `testLessonsWithoutPlayGoFromLearnToQuiz` (cay-quanh-em/01) và `testPlayOnRealLesson` (giỏ) pass; unit `PlayPackTests.explorerLessonsWithAndWithoutBaskets` pass. Explorer không có XP (SK-040), nên "có `xp_game_complete`" kiểm qua `progress.playCompleted = true`)*
- [x] Unit: JSON bài có `play.type: build_tray` decode thành `.unknown`, bài vẫn mở, không crash. *(ios-dev 29/11: `ContentModelTests.retiredTrayDecodesAsUnknown` đọc `fixtures/invalid/play-build-tray.json` → `.unknown`, `skipped = ["/play"]`, 6 câu quiz; pass)*
- [x] `grep -rn "build_tray\|BuildTray\|buildTray" apps/ios` = 0 (trừ ghi chú lịch sử trong README nếu ios-dev giữ). *(ios-dev 29/11: 0 dòng, không tính `.build`, `xcuserdata`, `*.xcodeproj`)*
- [ ] Unit SKKit và UI ScienceKids chạy một lần trên iPhone 16, xanh; số test ghi vào ticket. *(ios-dev 29/11: phần SK-078 xanh; còn 3 test vector đỏ do ca "từng giỏ một" của SK-071 bước 2 gộp vào `sort-into-groups.json` sau lần build, engine chưa làm; xem "Kết quả ios-dev". PM quyết tick hay chờ SK-071 bước 2)*
- [ ] Bản Release cài lên iPhone Duy; Duy mở một bài Discoverer thấy đi thẳng Quiz.

Tài liệu:
- [ ] `technical-plan.md` B4.2 không còn dòng `build_tray` (đã làm 28/11).
- [ ] SK-072, SK-073 có ghi chú 28/11 (PM, khi đóng).

## Phụ thuộc

- Không bị ticket nào chặn. Làm được ngay.
- **Chặn:** SK-079 (cần `play` tuỳ chọn và `play_legacy_tray`); SK-071 bước 2 (56 bài Explorer tạm không có Chơi tới khi đổi giỏ; thứ tự: SK-078 xong rồi mới mở bước 2); SK-080 đợt 1 (gói không còn khay trước khi thêm `arrange_board`; *rà 28/11 tối*).
- **Thứ tự sửa `rules.json` và `age-rules.ts`** *(rà 28/11 tối)*: SK-078 → SK-079 → SK-081 → SK-080 → SK-083; SK-084 (`hint_*`) chen được bất kỳ lúc nào nhưng không cùng lúc với ticket khác.
- **Song song được:** SK-076 D0, SK-077, SK-074 đợt 5–6 (không đụng cùng file; content-editor không mở bài trong ticket này).
- **Mâu thuẫn phải ghi:** SK-072 và SK-073 đang `review`, chờ Duy thử khay trên máy thật; sau ticket này khay không còn. Thao tác SK-073 (nút Chọn, kéo, khoá chạm) đã dùng chung ở màn giỏ nên vẫn còn ý nghĩa, Duy thử trên giỏ. SK-074 ghi "mỗi bài Discoverer mở một lần": không bị ảnh hưởng vì ticket này không mở bài.

## Quyết định đã ghi

- **Duy 28/11 chiều** (đề xuất mục 12, quyết định 12): bỏ hẳn khay trước, ở mọi nhóm tuổi; 78 bài Discoverer *(rà 28/11 tối; trước ghi 79)* và 56 bài Explorer chưa đổi tạm không có Chơi; markdown giữ block khay có ghi chú.
- PM 28/11 (chế độ auto, dev đổi được nếu có lý do kỹ thuật, ghi vào ticket):
  1. Không có Chơi = **không có khoá `play`**, không `null` (tiền lệ `fact`, SK-070).
  2. `schema_version` giữ 1; nâng `min_app_version`.
  3. Ảnh chỉ khay dùng: giữ file, không tính chỗ dùng, không báo thiếu.
  4. Mã cảnh báo chung `play_legacy_tray`, thay `explorer_play_legacy`; không tạo `discoverer_play_legacy` (đề xuất mục 11.4 viết trước khi Duy chốt quyết định 12).
  5. Giữ `PlayBlock.unknown` và đường "bỏ Chơi" sẵn có; `SortStep` và kệ dùng chung không đụng.
  6. *(rà 28/11 tối)* **Giữ `ARCHIVED_SKIPS`** ở `validate/age-rules.ts:102`: bài `archived: true` không báo `play_legacy_tray` (chỉ đổi mã trong danh sách skip). Discoverer có 11 bài lưu kho (*Ăn uống lành mạnh* 2, *Đá và đất* 5, *Hô hấp* 1, *Não bộ* 1, *Thời tiết* 2) → số kỳ vọng 134 − 11 = 123; dev bỏ skip thì 134. Hệ quả cho SK-079: tiêu chí "`play_legacy_tray` = 0 ở chủ đề đã đổi" chỉ tính bài không lưu kho.

## Câu hỏi còn mở

- ~~(dev) Khoá `play` vắng hay `null`~~ → **khoá vắng** (dev 29/11, theo quyết định 1; xem Kết quả dev, quyết định D1).
- (ios-dev) Màn Học sang thẳng Quiz: nút → ở trang cuối Học đổi nhãn/âm gì? Làm theo cách nút sang Chơi hiện tại (giữ `complete_when`, luật nghe hết SK-070), ghi vào ticket; designer không cần vẽ màn mới.
- (Duy, không chặn) Bản test từ SK-078 tới khi SK-071 bước 2 và SK-079 xong sẽ có 134 bài không có Chơi *(rà 28/11 tối)*. Đã chấp nhận ở quyết định 12; nêu lại để Duy biết khi thử app.

## Kết quả dev (28–29/11)

Dev làm phần 1 (schema) và 2 (content-cli) qua đêm. Mọi chỗ nhỏ còn mở dev chốt theo khuyến nghị của ticket; **dev chốt qua đêm, Duy xem lại**.

### Quyết định của dev

- **D1. Không có Chơi = không có khoá `play`** (quyết định 1). JSON Schema bỏ `play` khỏi `required`, zod `play: PlayBlock.optional()`. `play: null` bị cả Ajv và zod từ chối (fixture `play-null`). Không thấy lý do kỹ thuật để chọn `null`: Swift `decodeIfPresent` đọc được khoá vắng (và cả `null`, nên app không crash nếu gặp gói lạ).
- **D2. `min_app_version` = 0.2.0.** iOS hiện `MARKETING_VERSION = 0.1.0` (`apps/ios/Config/Base.xcconfig`, chỉ đọc). content-cli có hằng `PACK_MIN_APP_VERSION = "0.2.0"` (`src/build/command.ts`): mọi chủ đề của gói có `min_app_version` = max(0.2.0, `--min-app-version`, `min_app_version` của block). Áp cho cả 21 chủ đề, kể cả *Gọi tên và nhóm động vật* (8 bài giỏ app cũ vẫn đọc được), cho đơn giản. App đã kiểm số này (`ContentPack.swift:217`, `appTooOld`): app 0.1.0 gặp gói mới thì **bỏ mọi chủ đề**, không crash. Vì vậy **ios-dev phải nâng `MARKETING_VERSION` lên 0.2.0** cùng lúc với `play` tuỳ chọn, nếu không bản mới cũng bỏ hết chủ đề.
- **D3. Bỏ hẳn bốn mã khay của SK-072** (`explorer_tray_rule`, `tray_rule_age`, `tray_message_unused`, `tray_unreachable`) và chỗ hình `tray_item` (`IMAGE_SLOTS`, enum `ImageSlot` của `schema/rules.schema.json`): khay không còn trong JSON nên không còn gì để kiểm. `play_types` trong `rules.schema.json`: enum chỉ còn `sort_into_groups`, được là mảng rỗng.
- **D4. Khay trong markdown vẫn được đọc đầy đủ** (lỗi markdown trong khay, `md_ref_unknown`, id, lệnh `ids`), chỉ không xuất. Mục đích: nguyên liệu cho SK-071 bước 2, SK-079 không mục. `convert` trả `legacyPlay` cho `validate`; `play_legacy_tray` sinh ở `age-rules.ts` nên `ARCHIVED_SKIPS` áp như quyết định 6. Bài có `## Chơi` mà `type` không phải `build_tray` và không có trong `play_types` vẫn là lỗi `play_type_not_allowed` (Discoverer, Scientist chưa có dạng nào).
- **D5. Brief "Dùng lại hình \`tray_x\`" ở chỗ khác của bài vẫn tìm thấy hình của khay cũ** (`legacyPlayRefs` trong `src/images/slots.ts`, chỉ dùng cho việc tìm hình dùng lại, ở `validate` và `images search`). Không làm thì `validate content` ra thêm **366** cảnh báo `image_brief_keywords` giả (đã đo ở lần chạy đầu). File chọn ảnh giữ nguyên nên `same_as: "tray.tray_x"` của chỗ khác vẫn ra ảnh trong gói.
- **D6. `build`: khoá `tray.*` trong file chọn ảnh của bài không có `play` không bị cảnh báo "khoá lạ"** (khoá của khay cũ, giữ làm nguyên liệu). Ảnh chỉ khay dùng không vào gói, không tính chỗ dùng, không `image_missing` (quyết định 3).
- **D7. `## Chơi` không còn là mục bắt buộc** (`src/markdown/syntax.ts`). Hệ quả: xoá dòng `## Chơi` mà còn `### tray` thì khối rơi vào `## Học` và báo `md_unknown_type` (trước: `md_missing_section`).
- **D8. Fixture.** Bài mẫu `fixtures/valid/.../01-thuc-an-cho-ta-nhung-gi.json` mất `play` (khớp bài markdown, vốn Discoverer có khay) và là fixture "bài không có Chơi". Khay cũ giữ làm dữ liệu ở `packages/content-schema/scripts/legacy-build-tray.json` (nguồn của biến thể giỏ và fixture sai). Thêm `fixtures/invalid/play-build-tray.json` (`/play/type`), `play-null.json` (`/play`). Xoá `invalid/tray-item-unknown-group`, `tray-success-when-unknown`, `tray-required-rule-no-missing`, `tray-required-rule-no-full`, `variants/tray-fill-no-limit`. `variants/play-sort-into-groups.json` không đổi byte nào. Fixture luật tuổi của content-cli: Explorer có giỏ, Scientist không có Chơi; bốn ca khay đổi thành một ca `scientist-play-sort-into-groups` (`play_type_not_allowed`). Fixture markdown giữ `### tray` (kiểm đường "đọc qua, không xuất").
- **D9. Gói cũ** để ở `content/.build/pack-before-sk078` (843 MB, gitignore) phòng phải quay lại trước khi ios-dev xong; xoá được khi bản app 0.2.0 chạy.

### File đã đổi

- `packages/content-schema`: `schema/block.schema.json`, `schema/lesson.schema.json`, `src/block.ts`, `src/lesson.ts`, `scripts/lib/refs.mjs`, `scripts/make-invalid-fixtures.mjs`, `scripts/legacy-build-tray.json` (mới), `fixtures/valid/.../01-thuc-an-cho-ta-nhung-gi.json`, `fixtures/invalid/*` và `fixtures/variants/*` (sinh lại), `test/contract.test.mjs`, `test/fixtures.test.mjs`, `test/refs.test.mjs`, `test/formats.test.mjs`, `test/helpers.mjs`, `test/invalid-fixtures.json`, `test/variant-fixtures.json`, `README.md`; xoá `test-vectors/build-tray.json`, bỏ `buildTray` ở `test-vectors/tools/reference-engine.mjs`.
- `tools/content-cli`: `src/markdown/convert.ts`, `syntax.ts`, `check.ts`; `src/validate/age-rules.ts`; `src/build/command.ts`, `rules.ts`; `src/images/slots.ts`, `search.ts`, `aspect.ts` (chú thích); `src/tts/review.ts`; `schema/rules.schema.json`; `scripts/make-age-fixtures.ts` + `test/fixtures/age-rules/*` (sinh lại); `test/fixtures/markdown/expected.json` (ca 23); `test/*.test.ts` (age-rules, build, cache-audio-review, helpers, images, markdown, normalize-vi, rules, spoken, syllabus); `README.md`.
- `content/rules.json`: discoverer, scientist `play_types: []`; bỏ `tray_item` khỏi `image_expected` ba nhóm.

### Lệnh đã chạy (kết quả thật)

| Lệnh | Kết quả |
| --- | --- |
| `npm test` (`packages/content-schema`) | **187/187** pass; `npm run typecheck` sạch; `npm run validate` OK 2 file. (SK-071 ghi 196; dev không chạy lại bản trước khi sửa nên không tách được chênh lệch: bỏ các test và ca khay (2 test `build_tray` của refs, 4 ca `fixtures/invalid/tray-*`, test SK-072 của fixtures), thêm 2 ca `play-build-tray`/`play-null` và test SK-078.) |
| `node test-vectors/tools/check-vectors.mjs` | exit 0 · **8 file, 170 case** · tình huống bắt buộc 76/76 |
| `node test-vectors/tools/run-reference.mjs` | exit 0 · **170/170** case khớp |
| `npm test` (`tools/content-cli`) | **502/502** pass; `npm run typecheck` sạch |
| `validate content` | exit 0 · 163 file · **0 lỗi · 336 cảnh báo** (trước 270), bảng dưới |
| `images check content/images` | exit 0, bảng dưới |
| `import content` → `tts --lang en` → `tts --lang vi` (21 chủ đề) | exit 0; **sinh mới 0 clip** ở cả 42 lượt (mọi clip có sẵn trong `content/.audio`) |
| `build` (mọi chủ đề) → `content/.build/pack` | exit 0 · 21 chủ đề, 142 bài · `content_version bce570ec52a6` · asset 27514 (audio vi 12722, en 12515, ảnh 2277; gói cũ 30903: vi 14443, en 13937, ảnh 2523) · 794 cảnh báo (khoá lạ của file chọn ảnh, ảnh nhỏ/dùng lại…, như trước) · `min_app_version` **0.2.0** ở cả 21 chủ đề |
| `grep -rl build_tray content/.build/pack` (cả `content/.build/json`, `tts`) | **0** file |
| Đếm trong gói | **134** bài không có khoá `play` (11 trong đó lưu kho), **0** bài `play: null`, **8** bài `play.type = sort_into_groups` (*Gọi tên và nhóm động vật* 1–8) |
| `sh tools/content-cli/scripts/check-pack.sh content/.build/pack` | **OK**, exit 0 · 27514 file trong `assets/`, mọi `pack.json` 0 `"brief"`, thiếu file 0 · lang en 12515 = 12515, vi 12722 = 12722 · ảnh 2277 = 2277, kiểm JPEG/metadata/credit/giấy phép lỗi 0 (98 hình ghép, 646 hình tự vẽ) |

**`validate content`, cảnh báo theo mã** (0 lỗi cả hai lần):

| Mã | Trước | Sau | Ghi chú |
| --- | --- | --- | --- |
| `md_needs_check` | 151 | 151 | |
| `explorer_play_legacy` | 56 | 0 | mã bỏ |
| `play_legacy_tray` | – | **123** | 56 Explorer + 67 Discoverer (78 − 11 lưu kho) |
| `key_point_picture` | 42 | 42 | |
| `alt_words_en` | 20 | 19 | dòng bớt: `nuoc-doi-dang/02` `tray.tray_kite` (alt của món khay) |
| `age_words_en` | 1 | 1 | |
| `image_brief_keywords` | 0 | 0 | sẽ là 366 nếu không có D5 |
| **Tổng** | **270** | **336** | |

**`images check content/images`** (số dòng trong dòng tổng của lệnh; bảng máy báo của SK-077, SK-074 đổi theo):

| | Trước | Sau | Ghi chú |
| --- | --- | --- | --- |
| lệch khung | 30 | 30 | |
| `image_small` | 128 | **80** | 48 dòng bớt đều ở `/play/items/*` (ảnh món khay); 80 dòng còn lại trùng từng dòng với trước |
| `image_reused` · `places_in_lesson` | 244 | **171** | 35 dòng ở `/play/*` mất, 38 dòng ở chỗ khác hết vượt ngưỡng 3 vì món khay không còn là một chỗ |
| `image_reused` · `option_and_card` | 86 | 86 | |
| `image_reused` · `twice_in_run` | 95 | 95 | |

### Cho ios-dev (phần 3)

- **Hình JSON bài không có Chơi:** không có khoá `play` (không `null`); các khoá khác giữ thứ tự `… warmup, learn, quiz, vocab, reward`. Bài có Chơi: `play.type = sort_into_groups` như SK-071. Gói mới không còn `build_tray` ở đâu. Gói cũ (trước SK-078) vẫn có thể có `play.type: build_tray`: decode thành `.unknown`, bỏ Chơi.
- **`MARKETING_VERSION` 0.1.0 → 0.2.0** (D2). Thiếu bước này, `ContentPack` bỏ cả 21 chủ đề vì `min_app_version` 0.2.0.
- **Fixture content-schema đổi** (app test đọc thẳng): bài mẫu `fixtures/valid/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json` không còn `play` (test nào đọc `lesson.play` của bài mẫu, `Fixtures.lessonURL`, `LessonSessionTests.lessonURL`, `JourneyProgressAppTests`, `ContentPackTests`… sẽ đổi); app nhúng thư mục `fixtures/valid` làm nội dung dự phòng nên bản app hiện tại (play bắt buộc) không decode được bài mẫu này. `fixtures/variants/tray-fill-no-limit.json` đã xoá. `fixtures/invalid/` có thêm `play-build-tray.json` và `play-null.json` (app không được crash: `build_tray` → `.unknown`, `null` → không có Chơi), bớt bốn file `tray-*`. `variants/play-sort-into-groups.json` không đổi.
- `content/rules.json`: `play_types` của discoverer, scientist là `[]`; nằm trong `authoring`, app bỏ qua.
- Gói mới đã ở `content/.build/pack` (gói cũ ở `content/.build/pack-before-sk078`).

### Cho tester

- `test-vectors/tools/check-vectors.mjs` (vùng tester), dev sửa tối thiểu cho chạy: bỏ dòng `build-tray` trong `SUITES` và 24 dòng `build-tray` của bảng "tình huống bắt buộc". Còn lại code chết: hàm kiểm `'build-tray'(c, r, fail)` và khối đối chiếu bài 1 (`FIXTURE_L1`, chỉ chạy khi có `files['build-tray']`), `build-tray` trong regex `CASE_REF`, mã `SK-012/T1–T4` trong `KNOWN_DECISIONS`. `run-reference.mjs`: bỏ `build-tray` khỏi `SUITE_ORDER`, chú thích "8 bộ". `test-vectors/README.md` chưa sửa (còn dòng `build-tray.json`, "9 file, 225 case"; nay 8 file, 170 case). Dev không đụng `sort-into-groups.json`.
- Kiểm thêm: `validate content` 0 lỗi, `play_legacy_tray` 123; bài lưu kho không báo; xoá `## Chơi` cả mục ở một bài thì vẫn hợp lệ.

### Còn chưa chắc / đề xuất vùng khác

- Test `markdown.test.ts` "bản chép trong `test/fixtures/markdown/valid` trùng `content/`" so từng byte với `content/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.md`. Nếu content-editor thêm dòng `>` ghi chú SK-078 vào khay của bài này (phạm vi 4), dev cần chép lại fixture markdown (số dòng 179 trong vài test sẽ dịch).
- Sàn 0.2.0 áp cả chủ đề không có bài nào thiếu `play` (D2). Nếu Duy muốn app cũ vẫn mở *Gọi tên và nhóm động vật* thì tính sàn theo chủ đề; không cần cho GĐ 0 (chưa phát hành).

## Rà tester phần dev (28–29/11, PM chép từ báo cáo tester)

- Chạy lại: content-schema `npm test` 187/187; content-cli 502/502 (trước khi dev SK-079/SK-084 sửa tiếp); `validate content` 0 lỗi, 336 cảnh báo, `play_legacy_tray` 123 (67 Discoverer + 56 Explorer), `explorer_play_legacy` 0. Gói (chỉ đọc): `grep build_tray` 0 file; 21 chủ đề/142 bài; 134 bài không khoá `play`, 0 `play: null`; `min_app_version` 0.2.0 ở cả 21; `check-pack.sh` exit 0 (27514 asset, lỗi 0). Bản chép bài Discoverer xoá cả `## Chơi`: hợp lệ.
- **Lỗi T1 (dev sửa):** quyết định "ảnh chỉ khay dùng" chỉ áp ở đường markdown. `tools/content-cli/src/validate/age-rules.ts:432` dựa vào `doc.legacyPlay`, JSON đã import không mang cờ này, nên đường JSON (đường `build` dùng, `src/build/command.ts:204`) ra **366** `image_brief_keywords` giả. Tái hiện: `node src/cli.ts validate ../../content/.build/json/*/*/*.json` → 0 lỗi · 438 cảnh báo, `image_brief_keywords` 366. Mong đợi 0.
- **Góp ý T2:** `src/build/command.ts:455` bỏ qua mọi khoá `tray.*` lạ ở mọi bài không có Chơi; rộng hơn cần (cùng gốc T1).
- **Ghi chú T3:** `content/rules.json` discoverer nay là `["sort_into_groups"]` do SK-079 mục B (dev 28/11 đêm) đè lên; tiêu chí "discoverer `[]`" của ticket này đúng tại thời điểm SK-078, không phải hồi quy.
- Vector (tester dọn sau dev): `check-vectors.mjs` bỏ code chết của khay (`build-tray`, `FIXTURE_L1`, `SK-012/T1–T4`); README test-vectors còn 8 bộ. Sau khi gộp 7 ca "từng giỏ một" (SK-071 bước 2): 8 file, 177 case, tình huống bắt buộc 84/84, `run-reference` 177/177.

## Kết quả ios-dev (28–29/11)

ios-dev làm phần 3 qua đêm (hai phiên: phiên đầu sửa code và `build-for-testing`, phiên sau chạy test). Chỗ nhỏ còn mở ios-dev chốt; **ios-dev chốt qua đêm, Duy xem lại**.

### Thay đổi chính

- **Model:** `Lesson.play` là `PlayBlock?`, đọc bằng `decodeIfPresent` (khoá vắng hay `null` đều là không có Chơi). `PlayBlock` bỏ case `.buildTray` và model `BuildTray`, giữ `.sortIntoGroups` và `.unknown` (gói cũ có `build_tray` → `.unknown`, bỏ Chơi, ghi log, không crash).
- **Phiên học:** bài không có Chơi đi Khởi động → Học → Quiz; chỉ báo bước còn 3 ô. `progress.playCompleted` giữ `false`, `computeXP` không cộng `xp_game_complete`. File tiến độ cũ có `play_completed: true` mà bài không còn Chơi thì bị đặt lại `false` khi mở.
- **Nút cuối Học** (câu hỏi còn mở của ios-dev): giữ đúng nút → sang Chơi cũ (vẫn chờ `complete_when` và luật nghe hết SK-070), chỉ đổi đích sang câu 1 của Quiz; VoiceOver đọc "Sang phần câu hỏi". Không cần màn mới của designer.
- **Xoá:** `LessonEngine/BuildTray.swift`, `LessonPlayer/Views/PlayStep.swift`; phần khay trong `LessonSession`, `LessonSpeech`, `AttemptStore`, `ContentScoring`, `ShelfOrder`, `PlayParts`, và đường thả vào khay của `PlayShelf`. Phần kệ dùng chung (xem to, kéo, nút Chọn, khoá chạm, bàn tay gợi ý) chuyển sang `Views/PlayDragParts.swift`; `SortStep` không sửa.
- **Bản app:** `MARKETING_VERSION` 0.1.0 → **0.2.0** (`apps/ios/Config/Base.xcconfig`), khớp `min_app_version` của gói mới (D2).
- **`Localizable.xcstrings`, 12 chuỗi đã xoá:** `lesson.play.tray_label`, `remove %@`, `tray_a11y %lld %lld`, `meter_ok`, `meter_missing`, `need %@`, `a11y.unpick`, `done`, `hint.first.explorer`, `hint.again.explorer`, `hint.first.discoverer`, `hint.again.discoverer`.
- **`ui-voice` (cho phiên chính dọn khi build):** 4 khoá hint (`hint.first/again.explorer/discoverer`) và 8 clip tương ứng (EN + VI). Tới khi dọn, `UIVoiceStringsTests` bỏ qua 4 khoá này qua danh sách `retiredWithTheTray` (và kiểm chúng không còn trong `Localizable`).
- **Test:** bỏ vector khay ở `VectorHarness`, `PlayTrayPackTests` (thay bằng `PlayPackTests`: mọi bài trong gói là giỏ hoặc không có `play`, không `.unknown`), UI khay của SK-059/072/073; các luồng Discoverer (`SK047FlowUITests`, `LessonUITests`, `SK071RealLessonUITests`) đi Học → Quiz. Thêm unit `retiredTrayDecodesAsUnknown`, "không có `play` → không bước Chơi, `gameComplete == 0`", UI `testLessonsWithoutPlayGoFromLearnToQuiz`.
- **Phiên 29/11 sửa thêm (test đỏ của lượt chạy):**
  - `QuizWaveOneTests.resumedAttemptKeepsItsOrders`: bài mẫu không còn Chơi nên Học → Quiz chỉ một `advance()`; test còn hai lượt (Học → Chơi → Quiz) nên dư một câu (`.quiz(index: 3)` thay vì 2). Sửa: `advance()` thêm chỉ khi `hasPlay`, kiểm đứng ở câu 1. Do SK-078.
  - `SK047ShotsUITests` `testWeather02`, `testBreathing04`, `testRocks15`, `testRocks15Vietnamese`: chụp ảnh lượt sửa 16/11 ở `do-thoi-tiet`, `giu-phoi-khoe`, `nha-dia-chat-lam-gi`, ba bài đã `archived: true` từ SK-062, app không hiện nên test chờ 300–400 s rồi đỏ. Không do SK-078 (lỗi có từ SK-062, lượt chạy đầy đủ này mới lộ). Sửa: `Pack.Lesson.archived` đọc cờ trong gói, `shootQuiz` gọi `XCTSkipIf` với bài lưu kho.

### Lệnh đã chạy (kết quả thật, iPhone 16 `3E0435D8…`, iOS 18.3.1, chỉ máy này)

| Lệnh | Kết quả |
| --- | --- |
| `build-for-testing` (`generic/platform=iOS Simulator`), phiên đầu | TEST BUILD SUCCEEDED |
| `test-without-building -parallel-testing-enabled NO` lượt 1 (phiên đầu) | chết giữa chừng khi bàn giao phiên (log dừng ở UI test đầu, xcresult hỏng); chỉ có 97/97 unit app. Không tính. |
| `test-without-building -parallel-testing-enabled NO` lượt 2 (cả bộ, 28/11 22:52 → 29/11 ~00:35) | exit 65 · **unit SKKit 426: 422 pass, 4 fail** · **unit app 97/97** · **UI 68: 56 pass, 4 fail, 8 skip** (8 skip có sẵn: ảnh chụp cần `SK_SCREENSHOT_DIR`, iPad, Giảm chuyển động hệ thống) |
| `build-for-testing` sau khi sửa 2 file test | TEST BUILD SUCCEEDED |
| `test-without-building -only-testing` 7 test đỏ, một lần | exit 65 · `resumedAttemptKeepsItsOrders` **pass** · 4 UI ảnh chụp **skip** (bài lưu kho) · 3 test vector **vẫn đỏ** (dưới) |
| `grep -rnI 'build_tray\|BuildTray\|buildTray' apps/ios` (bỏ `.build`, `xcuserdata`, `*.xcodeproj`) | **0** |
| `xcrun simctl shutdown 3E0435D8…` | máy đã tắt, 0 máy đang bật |

SKKit theo target (lượt 2): DesignSystem 61, ContentModel 33, LessonEngine 24 (21 pass, 3 fail), ContentKit 55, LessonPlayer 190 (189 pass, 1 fail → pass ở lượt chạy lại), AudioKit 23, Profiles 22, Sync 18. `PlayPackTests` chạy trên gói thật: "123 lessons without play, 8 with baskets" (gói nhúng bỏ 11 bài lưu kho, nên 134 − 11 = 123). Lượt cả bộ có `SyncUITests` ghi dữ liệu test lên Supabase của bản build (như mọi lượt trước).

### Còn đỏ, không thuộc SK-078

- `LessonEngineTests` `SharedVectors/suite("sort-into-groups")`, `SharedVectors/allSuitesTogether()`, `HarnessSelfCheck/defaultThresholdFourSixthsStillPasses()`: 129/136 case, 7 ca đỏ là `sort-into-groups-028`…`034` (trạng thái có `current_group`, chế độ "từng giỏ một"). Tester gộp 7 ca này vào `sort-into-groups.json` lúc 29/11 đêm, sau lần build; engine Swift chưa có `current_group`. Đây là việc ios-dev của **SK-071 bước 2** (engine `one_group_at_a_time` + `SortStep`), chưa giao, ios-dev không làm trong ticket này. Khi làm SK-071 bước 2, ba test này phải xanh.
- Vì vậy tiêu chí "Unit SKKit và UI ScienceKids … xanh" để `[ ]`: phần SK-078 xanh, PM quyết tick hay chờ SK-071 bước 2.

### File đổi (phiên 29/11)

- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/QuizWaveOneTests.swift`
- `apps/ios/ScienceKidsUITests/SK047FlowUITests.swift` (`Pack.Lesson.archived`)
- `apps/ios/ScienceKidsUITests/SK047ShotsUITests.swift` (`XCTSkipIf` bài lưu kho)

### Cho Duy / tester

- Duy: cài bản Release 0.2.0 lên iPhone, mở một bài Discoverer thấy đi thẳng Quiz (tiêu chí cuối). Gói mới chỉ chạy với app 0.2.0.
- Phiên chính: dọn 4 khoá hint và 8 clip `ui-voice`, rồi bỏ danh sách `retiredWithTheTray` trong `UIVoiceStringsTests`.
- Tester: rà diff app; xem lại ba test ảnh chụp SK-047 bị skip (có nên chuyển sang bài thay thế `ho-hap/04-moi-loai-tho-mot-kieu` hay bỏ hẳn).
