# SK-164 · Nợ Explorer sau ba lô soi E1–E3 (A5 phần Explorer)

Trạng thái: done (pm nghiệm thu 11/12 sau tester lượt máy 3; commit `4bb7895`) · Ngày: 2026-12-11 · Phụ trách: pm (bước 0, chốt từng dòng nợ) → dev số trước ∥ content-editor ba phiên (P #1 + #4, Q #5 + #6, R #7–#10) ∥ designer ∥ ios-dev → dev (pipeline) → tester · Tester: tester

Nguồn:
- `docs/autopilot.md` dòng A5 (nợ chất lượng; phần "Thêm 10/12 lô E1", "Thêm 11/12 lô E2", "Thêm 11/12 lô E3") và dòng A5a.
- Mục "Nợ còn lại" trong `### pm nghiệm thu` của [SK-161](SK-161-review-explorer-1-3-animals-habitats-food-chains.md), [SK-162](SK-162-review-explorer-4-6-habitats-weather-body.md), [SK-163](SK-163-review-explorer-7-10-plants-growing-land-sky.md) (bảng dòng đỏ, `file:dòng`, lý do nhận).
- `docs/learning-philosophy.md` mục 6.6 (ngưỡng Explorer K1–K16); `content/TEMPLATE.md` mục A; `_topic.md` của mười chủ đề Explorer.
- [SK-121](SK-121-download-pack-per-topic.md) tiêu chí epic (đo `.app` Debug, kiểm `GET`): kèm vào lượt simulator của ticket này.
- Memory `feedback-generic-nature-content` (G1–G5), `image-policy` (ảnh CC0/PD/CC BY, không AI).

## Mục tiêu
Bé Explorer (5–7 tuổi) chơi 64 bài đã soi mà không còn chỗ nghe một điều hình không cho thấy, không thấy lời mascot bị cắt, và mỗi ý chính có hình đúng ở Tổng kết: team trả các nợ nhẹ mà ba lô soi E1–E3 đã nhận để đóng nhanh, trước khi Duy thử bản Explorer trên máy thật.

## Phạm vi
**1. Nội dung (content-editor, ba phiên, mỗi phiên ≤ 7 bài; mỗi phiên làm trọn vòng của mình và `_topic.md` chủ đề mình)**

| Phiên | Bài / file | Việc |
| --- | --- | --- |
| P (#1, #4; 4 bài) | `goi-ten-va-nhom-dong-vat/01` q5 (`:495`, cò), `/04` q6 (`:552`, cá heo); `noi-song-tren-trai-dat/04` (`key_point_picture` `:28`), `/05` (`:184` câu chính ô Deep sea hai ý; `[CẦN KIỂM]` biển sâu); ghi chú `>` còn nhắc `herd` (`noi/_topic.md:611`) | dấu hiệu câu q5, q6 đặt ở ô Học của chính bài (K10, góp ý G5 tester E1); `key_point_picture` hết hoặc lý do; một ý một câu |
| Q (#5, #6; 5 bài) | `thoi-tiet-va-cac-mua/05` (ghi chú `festival` `:629`), `co-the-cua-em/01` (`:192` "Bats and whales…" nói tên chưa có hình), `/03` (`key_point_picture` `:30`, `:32`), `/05` (`:30`; thẻ "Red light" giỏ Danger, G1), `/06` (`:369`, `:561` ví dụ phở, G5); `_topic.md` #5, #6 đồng bộ ý chính mới (`tt/01`, `tt/03`; `ct/02`–`ct/05`; L30 SK-162); `tt/_topic.md:326`, `:387` ghi chú `festival`; `content/TEMPLATE.md` tiêu đề mục "Lời đọc ở `## Học`" nhắc Explorer | như trên; `ct/03` giữ quyết định (c) K14 3 của SK-162, chỉ thử ghép ý chính |
| R (#7–#10; 6 bài) | `cay-quanh-em/01` (`:136` `fact` hạt cọ, hình hạt mít), `/05` (`:153` `fact` mía, hình rau muống), **`/07` dựng lại**: ý chính 3 "Look at flowers, but do not pick them." → một sự thật thấy được (G1), sửa q3, q5 theo (bump), `:198` "many colours" trên hình một hoa; `lon-len/03:192` "…and baby turtles hatch, too." (K3); `nui-song-va-bien/05:175`, `/06:154` hai `fact` giọng dặn an toàn (G1: đổi sang điều thấy được nếu không câu Quiz nào dựa vào), `/06:521` q5 lặp ý q1 (K5); `nui-song-va-bien/_topic.md`: ghi câu giải nghĩa luật "hình bờ biển Việt Nam" (Quyết định SK-163) | sửa tại chỗ trừ `cay/07` |

Ý chính đổi thì `_topic.md` đổi cùng vòng. Đọc lại file ngay trước mỗi lần sửa. Luật soạn như SK-163 (`id:` giữ, `version` HEAD + 1 khi đổi đáp án/lựa chọn/điều hỏi, chỉ đổi lời thì `> version giữ 1 (SK-164): …`, mỗi so sánh mới một `> [CẦN KIỂM]`, dòng miễn đúng tiền tố `> K<số>:`).

**2. Ảnh (designer; chỉ JSON chọn ảnh và hình giấy cắt)**
- `thoi-tiet-va-cac-mua/06` `option_and_card` coat, T-shirt (q1/q4, `:351`, `:372`): hai ảnh dọc mới hoặc đổi thẻ sang `tray_scarf`, `tray_wool_hat` (bàn với Q nếu đổi thẻ).
- `noi-song-tren-trai-dat/05` `q4_deep` trông như "tuyết"/"sao bay": đổi nếu có ảnh biển sâu rõ hơn (CC0/PD/CC BY).
- `thoi-tiet-va-cac-mua/02` thẻ "Hot sun" dùng lại `explore_sunny` (`places_in_lesson` +1 từ E2).
- Lệch khung `noi-song-tren-trai-dat` 24 (thẻ `vocab.*` vuông trong khung 2:1, nợ cũ): crop lại hoặc ghi lý do từng dòng còn lại.
- `co-the-cua-em/05` thẻ "Red light": ảnh dấu hiệu nguy hiểm trong tự nhiên (theo câu Q chọn).
- Hai chuỗi `same_as` Explorer (`sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho` `tray.tray_starfish`, `thoi-tiet-va-cac-mua/mua-lai-ve` `q5.q5_spring`): trỏ thẳng gốc.
- Ảnh cho `cay/07` nếu ý chính 3 mới cần ô/lựa chọn có hình khác; `bau-troi-ngay-va-dem/04` `q5_ball` (bóng có hình in) nếu tìm được bóng trơn một màu trên cỏ; `lon-len/01` `q4_old` nếu thấy rõ vòng cổ.
- Bỏ hay đổi một khoá: grep `same_as` và brief "Dùng lại hình" toàn `content/images/` và `content/` (bài học E2). Bàn giao kèm bảng "khoá · ảnh mới · `alt` đề xuất · chữ bé nghe nào tả ảnh cũ" (bài học E3).

**3. App (ios-dev; chỉ `apps/ios`)**
- Lời mascot màn giỏ bị cắt dòng VI khi nhãn giỏ dài (nợ E1 `sk161-play-gn6` "PLANT-EATER…", E2 `sk162-play-noi6` "EATS LEAVES"): sửa để đủ chữ (cách làm ios-dev đề xuất ở bước 0: nới số dòng, co chữ theo token, hay tách nhãn khỏi lời; theo style E, không cắt lời đọc).
- `SK071RealLessonUITests.testShotsLesson2And5` dựng `Sort` trên *Gọi tên* 02, 05 nay là `arrange_board`: sửa test theo dạng Chơi hiện hành (11/12: thay bằng `testShotsTwoMoreBasketLessons`, chọn bài giỏ từ gói).
- `KeyPointPicturesTests.table` theo số máy A3; UI test `SK164…` (kiểm gói các dấu đổi, chơi trọn `cay/07`, chụp hai giỏ nhãn dài bật VI).

**4. Máy và pipeline (dev; không sửa `content/` trừ `ids`)**
- Số trước trên HEAD sau commit SK-163: `validate --min-app-version 0.4.0 --key-points` mười chủ đề Explorer (in đủ `key_point_picture`, `topic_play_repeat`, `topic_play_variety`, `md_needs_check` theo chủ đề), `terms --group explorer`, `measure-explorer`, `images check` mười thư mục JSON (dán số file), quét `same_as` chết và **in đủ 19 chuỗi** (SK-163 A3 ghi Discoverer 16 nhưng ba nhóm cộng 15).
- **`topic_play_*` (xét sau E3, nợ SK-161):** bảng theo chủ đề Explorer (số dạng Chơi, dạng lặp, bài nào); pm quyết ở bước 0.
- A1/A2/A3 như lô E3 (bảng dòng đỏ theo cột, A3 kẻ lại có cột A3), `tts` EN + VI một bản `run-vi.sh`, `build` 6 bước.

**5. Tester**
- Chấm đủ K1–K16 `cay-quanh-em/01`, `bau-troi-ngay-va-dem/01` (nợ ô tiêu chí SK-163) và mọi bài dựng lại (`cay/07`) hay đổi ý chính; soát K3, K10, K11, K12, K13 các bài còn lại của ticket.
- Mở bằng mắt: 14 ảnh `q4_*` thay ở SK-163 designer vòng 2 (`cay/03`, `04`, `06`, `07`, `lon/01`, `03`, `04`, `nui/02`–`06`), `lon/01` `q5_old_tree`, `lon/02` `q2_calf` trong app, cộng mọi ảnh mới của ticket này.
- Một lượt iPhone 16; **kèm SK-121**: đo kích thước `.app` Debug cùng cách đo SK-120 (ghi số) và xác nhận bộ tải chỉ gửi `GET` file tĩnh, không query, không header định danh (đọc code hoặc log của test tải).

## Ngoài phạm vi
- Nợ A5 Discoverer, Scientist (K11 cần ảnh mới, `multi_choice` một đáp án "Pick all", `read_p4`, *Cây sống*, *Bảo vệ thiên nhiên*…), 17 chuỗi `same_as` Discoverer/Scientist: giữ ở A5, ticket sau.
- **Đổi dạng Chơi** (kể cả khi `topic_play_*` cho thấy cần): pm chốt ở bước 0; cần đổi thì mở ticket riêng, không làm ở đây.
- `md_needs_check`, `examples` app không đọc (`bau/04` "bird", `nui/05:235` "Ha Long Bay"): chỉ sửa khi chạm khối đang sửa.
- Đổi ngưỡng 6.6, đổi thứ tự/tên/số bài; `ct/03` K14 (quyết định (c) SK-162 giữ).
- `audio-opus.test.ts` chập chờn khi chạy gộp (SK-163 dev: không tái hiện khi máy rảnh, 801/801): giữ ở A5 dev.
- Upload R2, production, VoiceOver và iPad thật.

## Nhịp
1. **Bước 0 (bước đầu, song song):** dev số trước (mục 4) ∥ P, Q, R đọc bài, mỗi dòng nợ đề xuất cách sửa hay xin nhận (có lý do), `cay/07` ý chính 3 mới + ảnh cần ∥ ios-dev đọc nợ mascot, đề xuất cách sửa và test chứng minh ∥ designer đọc mục 2, liệt kê ảnh cần tìm. Ghi vào Thảo luận; chưa sửa.
2. pm chốt từng dòng nợ (sửa / nhận lại có lý do), `topic_play_*`, ý chính 3 `cay/07`; P, Q, R vòng 1 ∥ designer ∥ ios-dev code (không build khi dev chạy pipeline).
3. Dev A1 → tester rubric (lưới các bài của ticket) → vòng 2 (editor mới nếu phiên cũ dùng nhiều ngân sách) → dev A2 → tester vòng 2 → vòng 3 nếu cần (tối đa 3).
4. Dev A3 + `tts` + `build` 6 bước; ios-dev sửa bảng test; tester một lượt iPhone 16.
5. pm nghiệm thu; commit một lần.

## Tiêu chí nghiệm thu
Ký hiệu: `EX=content/explorer`.

**Bước 0**
- [x] Thảo luận có bảng mọi dòng nợ ở mục Phạm vi (`file:dòng` · việc · ai · đề xuất) và pm chốt từng dòng ở Quyết định trước vòng 1; có bảng `topic_play_*` mười chủ đề và quyết định pm (nhận có lý do, hay ticket riêng). *(P, Q, R, designer, ios-dev đọc + kế hoạch; dev số trước mục 3; phiên chính chốt bước 0; `topic_play_*` → SK-165.)*

**Nội dung**
- [x] `validate $EX --min-app-version 0.4.0 --key-points`: `key_point_picture` ở Explorer 7 (mốc: `noi/04:28`, `noi/08:29`, `:33`, `ct/03:30`, `:32`, `ct/05:30`, `cay/07:33`) : mỗi dòng hoặc hết (máy), hoặc có lý do pm nhận lại ở Quyết định (`noi/08` hai dòng miễn L6 được giữ); `cay/07` bắt buộc hết. Dán số trước → sau. *(7 → 4: hết `noi/04:28`, `ct/03:30`, `cay/07:33`; còn `ct/03:32`, `ct/05:30` (nhận bước 0), `noi/08:29`, `:33` (miễn L6). Tester vòng 2.)*
- [x] `cay/07` ý chính 3 là một điều bé thấy được trong hình (G1), không phủ định, ≤ 8 từ, ghép được một ô (máy); q3, q5 sửa theo có `version` HEAD + 1; tester chấm đủ K1–K16 bài này. *("Petals are big and soft.", ghép ô Petals; q3, q5 1 → 2; lưới tester vòng 1, 2.)*
- [x] Mỗi dòng K3 trong mục Phạm vi (`cay/01:136`, `cay/05:153`, `cay/07:198`, `lon/03:192`, `ct/01:192`) đã sửa để chữ khớp hình, hoặc có dòng `> K3:` lý do pm nhận. Tester kiểm từng dòng, có khoá ảnh. *(4 sửa, `lon/03:192` nhận có `> K3:`; tester vòng 1 bảng soát.)*
- [x] G1, G5: `grep -niE 'phở|pho\b'` ở chữ bé nghe `co-the-cua-em/06` = 0 hoặc có ví dụ nơi khác đứng cạnh (tester ghi dòng); thẻ "Red light" thay bằng dấu hiệu tự nhiên; hai `fact` dặn an toàn `nui/05:175`, `nui/06:154` đã đổi hoặc có lý do (Quiz dựa vào). *(phở 0; "Lightning"; hai `fact` nhận có `> G1:`, lý do là SK-061 quyết định 3, xem Quyết định (e).)*
- [x] `gn/01` q5, `gn/04` q6: dấu hiệu chọn nằm ở câu chính hoặc `fact` của chính bài (K10), dòng `> dựa trên ô` trỏ đúng; `noi/05:184` câu chính một ý.
- [x] `_topic.md` #5, #6 khớp ý chính hiện tại của `tt/01`, `tt/03`, `ct/02`–`ct/05` (tester so từng dòng); `grep -n 'herd\|festival'` ở ghi chú `>` các dòng đã kê = 0 (trừ dòng lịch sử ghi rõ "đã bỏ"); `nui-song-va-bien/_topic.md` có câu giải nghĩa luật "hình bờ biển Việt Nam"; `content/TEMPLATE.md` tiêu đề mục "Lời đọc ở `## Học`" nhắc Explorer.
- [ ] Tester chấm đủ K1–K16 `cay-quanh-em/01`, `bau-troi-ngay-va-dem/01`, `cay-quanh-em/07` và mọi bài đổi ý chính; lưới mỗi bài một dòng × 16 cột, ô T có `file:dòng`; 0 T nặng. Bài còn lại soát K3, K10, K11, K12, K13. *(Đạt ba bài bắt buộc (`cay/01`, `cay/07` lưới đủ; `bau/01` lưới đủ vòng 1 + chấm lại ô đổi vòng 2), 0 T nặng; bài còn lại soát đủ. **Thiếu một phần:** `noi/04`, `ct/03` (đổi ý chính) chỉ chấm K4, K8, K9, K10, K12, K14 + máy, không lưới 16 cột. pm nhận ở Quyết định (d).)*

**Máy kiểm**
- [x] `validate` toàn kho 0 lỗi; ở mọi bài đã sửa `age_words_en`, `hint_too_long`, `fact_numbers`, `fact_words_en`, `rubric_*` = 0 trước TTS; `measure-explorer` mười thư mục 0 vượt. *(dev A3: 0 lỗi, 505 cảnh báo; measure 0 vượt.)*
- [x] K14 `terms --group explorer`: không bài Explorer nào tăng so số trước; vượt trần cả nhóm vẫn 1 (`ct/03`); Discoverer, Scientist trùng byte. *(dev A1, A2; Discoverer, Scientist: tester chưa tự chạy, theo dev.)*
- [x] Số khối bump đếm bằng grep `^version: ` so `git show HEAD:`, đều HEAD + 1; câu chỉ đổi lời có `> version giữ 1 (SK-164…)`; `ids` 0 trống. *(7 khối; dòng `version giữ` bổ sung ở vòng 2.)*
- [x] Dev bảng dòng đỏ theo cột ở A1, kẻ lại ở A3 có cột A3. *(A1, A2 dev kẻ; A3 dev ghi đoạn văn, pm chép bảng có cột A3 ở `### pm nghiệm thu`, như tiền lệ SK-162.)*

**Ảnh**
- [ ] `images check` mười thư mục JSON Explorer (dán số file, ≥ 64): `option_and_card` 2 → **0**, `twice_in_run` 0, `places_in_lesson` không tăng so số trước và `tt/02` −1; lệch khung `noi-song-tren-trai-dat` 24 → 0 hoặc mỗi dòng còn lại có lý do; `image_small` 0. *(64 file; lệch khung 24 → 0, `twice_in_run` 0, `image_small` 0, `places_in_lesson` 144 không tăng: đạt. **Không đạt theo chữ:** `option_and_card` còn 2 (`tt/06` coat, T-shirt) và `tt/02` không −1: cả hai nhận lại ở bước 0, lý do ở Quyết định (c).)*
- [x] Chuỗi `same_as` Explorer 2 → **0**; toàn kho 19 → 17 (dán danh sách); con trỏ chết toàn `content/images/` 0. *(17 = dòng 1–16 và 19 bảng dev số trước mục 4; 0 chết.)*
- [ ] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; ảnh không mở được trang gốc ghi tên để pm đưa `cho-duy.md` mục 8. Tester mở bằng mắt 14 ảnh `q4_*` SK-163, `q5_old_tree`, `q2_calf` (trong app) và mọi ảnh mới; ghi kết luận từng ảnh. *(Giấy phép, credit, `cho-duy.md` mục 8, mở bằng mắt từ cache: đạt. **Thiếu:** `lon/02` `q2_calf` chưa xem trong app (ba lượt máy không chụp); chuyển sang lượt máy SK-165, Quyết định (d).)*

**App**
- [x] Lời mascot màn giỏ không cắt chữ VI với hai giỏ nhãn dài (`gn/06` "PLANT-EATER", `noi/06` "EATS LEAVES"): UI test bật VI chụp hai màn và khẳng định toàn lời hiện đủ (cách đo ios-dev ghi ở Thảo luận); tester xem ảnh; quét `fit85` hay `WordFitLayoutTests` không có nhãn mới bị cắt. *(Lượt 3: `testLongBasketNamesPrintWholeInVietnamese` đạt, probe `whole`, `moves=0` cả `vi_first`; `OneBasketBubbleFitTests` 53 giỏ, 7 947 dòng, 0 cắt; `LessonPlayerTests` 296 đạt.)*
- [x] `SK071RealLessonUITests.testShotsTwoMoreBasketLessons` xanh (thay `testShotsLesson2And5`: chọn hai bài `sort_into_groups` từ gói, lý do ở ios-dev đọc + đề xuất mục 2). *(Đạt lượt 1, 2.)*

**TTS, build, test**
- [x] Một bản `run-vi.sh`: `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng → dòng `TTS VI: <agent>, bắt đầu <giờ>, PID <n>` ngay khi khởi động → `VIDONE`. Ghi số clip mới EN/VI, số clip VI mới còn cờ, hash gói phẳng và tách trước → sau; sáu bước build exit 0. *(PID 50236, VIDONE 07:03; EN 53, VI 56, 2 cờ; phẳng `8313538f1163` → `60fd33fc3a33`, tách `607c3bca0032` → `fa523b3710ac`.)*
- [x] iPhone 16 (tắt tiếng SK-113, `pgrep -x xcodebuild` rỗng trước): `KeyPointPicturesTests`, `RecapTests`, `ContentPackTests`, `InfoPlistTests`, `SK116ArrangeLabelsUITests` bảng Explorer, `SK161`/`SK162`/`SK163` kiểm gói, `SK071RealLessonUITests.testShotsTwoMoreBasketLessons`, `SK164…` (chơi trọn `cay/07` tới Thưởng, hai màn giỏ nhãn dài VI) xanh; ghi swap trước và sau. *(Ba lượt: lượt 1 `SK124` 4/4, ContentPack, InfoPlist, SK116, kiểm gói SK161–163; lượt 2 SK162, SK163 3/3, SK071; lượt 3 `LessonPlayerTests` 296, SK164 3/3, SK161 3/3, 0 `moves=1`. Tài nguyên ghi theo ngưỡng mới `memory_pressure`/đĩa, Quyết định (a).)*
- [x] **Kèm SK-121:** kích thước `.app` Debug sau build (cùng cách đo SK-120: số byte và MiB) và kết luận về `GET` tĩnh; pm dùng số này để đóng hay giữ SK-121. *(153M, 147.464.489 B, `pack/` 84M; baseline 657 MiB / 577.976.788 B. 1 142 yêu cầu, không phải GET 0, có query 0, không header định danh. SK-121 đóng, Quyết định (f).)*

**Kết thúc**
- [x] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9. *(7 chỗ, `cho-duy.md` mục 9 dòng "Thêm 11/12 SK-164".)*
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-164`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push. *(Phiên chính commit; hash ghi vào `autopilot.md` A5a và progress.)*
- [x] pm cập nhật `autopilot.md` (A5a, A5 gỡ các dòng đã trả), `progress-<ngày>.md`, SK-121 nếu đóng.

## Phụ thuộc
- SK-163 commit trước (số trước đo trên HEAD sau commit đó).
- TTS, build tuần tự; không chạy `build`/`tts` khi ios-dev đang build hay tester đang test; một simulator iPhone 16.
- Không chặn và không bị chặn bởi Duy thử bản Explorer (`cho-duy.md` mục 7), nghe clip (mục 8), chuyên môn (mục 9).

## Quyết định đã ghi
- (pm 11/12) **Việc kế sau SK-163 là A5, cắt phần Explorer thành SK-164.** Lý do: hàng "Ưu tiên sau đích" còn A4 (SK-121, chỉ chờ Duy upload R2 và một số đo) và A5 (nợ chất lượng, mở sau A2, A2 đã done); A5 quá lớn cho một ticket, phần Explorer là nợ mới nhất (ba lô soi vừa nhận), nằm trong P0 "Explorer trên máy" và Duy sắp thử bản Explorer; Discoverer, Scientist để ticket A5 sau.
- (pm 11/12) **Kèm phần đo của SK-121 vào lượt simulator SK-164.** Lý do: một simulator, một lượt test mỗi ticket; SK-123, SK-124 đã done, epic chỉ còn đo `.app` và kiểm `GET`, rẻ khi đã build.
- (pm 11/12) **Ba phiên content-editor theo nhóm chủ đề, mỗi phiên ≤ 7 bài** (P 4, Q 5, R 6). Lý do: bài học E2, E3.
- (pm 11/12) **`topic_play_*` chỉ xét ở bước 0**, đổi dạng Chơi không làm trong ticket này. Lý do: đổi Chơi là dựng lại màn, cần designer và test riêng; ticket này là nợ nhẹ.
- (pm nghiệm thu 11/12) **(a) Ngưỡng tài nguyên trước khi chạy simulator đổi từ "swap free ≥ 0,5 GB" sang "`memory_pressure` free ≥ 20% và đĩa trống ≥ 10 GB".** Lý do: macOS tự cấp thêm file swap (total 11 264 → 12 288 → 14 336 MiB trong ngày), nên chỉ số swap "free" luôn sát đáy dù máy không thiếu RAM; lượt 1 dừng oan vì số này. Phiên chính áp dụng từ lượt test-without-building đầu; ba lượt đều ghi `memory_pressure` và đĩa trước/sau, không lỗi thiếu RAM. Áp dụng cho các ticket sau (dòng "ghi swap trước và sau" trong tiêu chí nay hiểu là ghi hai số này).
- (pm nghiệm thu 11/12) **(b) Không chạy lại quét `SK162`/`SK163` sau sửa vòng 2 của ios-dev.** Lý do: sửa vòng 2 chỉ đổi thời điểm hiện màn trong `OneBasketSortStep` (chờ kích thước đứng yên 120 ms); `SK161` quét cùng mã ở lượt 3 và đạt 3/3, 0 `moves=1`; `SK162`, `SK163` đã đạt 3/3 ở lượt 2; luật một simulator, một lượt mỗi ticket hạn chế số lượt. Ba lượt quét `SK161`/`SK162`/`SK163` `…EveryLessonOpensItsPlay` sẽ chạy lại trong lượt máy của SK-165 (ticket đó đổi bài Explorer nên đằng nào cũng phải quét).
- (pm nghiệm thu 11/12) **(c) Nhận lại `option_and_card` 2 (`tt/06` coat, T-shirt) và `tt/02` `tray_sun` dùng lại `explore_sunny` (`places_in_lesson` không −1).** Chốt ở bước 0 (phiên chính): không có ảnh dọc CC đạt cho coat/T-shirt; trộn ảnh chụp với giấy cắt trong một câu xếp thứ tự không ổn; đổi sang `tray_scarf`/`tray_wool_hat` làm mất trục dày → mỏng của q4; ứng viên `tray_sun` yếu. Ô Ảnh đầu tiên để trống theo chữ (như tiền lệ SK-162), nợ giữ ở A5.
- (pm nghiệm thu 11/12) **(d) Đóng ticket dù hai chỗ kiểm còn thiếu một phần:** (1) `noi/04`, `ct/03` (mỗi bài đổi một ý chính) chưa có lưới 16 cột; tester chấm các cột mà thay đổi chạm tới (K4, K8, K9, K10, K12, K14) và máy (`validate`, `measure`, `rubric_*` 0), kết luận Đạt, không T nặng; hai bài đã chấm đủ 16 cột ở SK-162. (2) `lon/02` `q2_calf` chưa xem trong app (đã mở từ cache: đạt). Lý do: không chỗ nào phát hiện lỗi, phần còn thiếu là độ phủ, không phải lỗi; tiền lệ SK-162, SK-163 đóng với ô nợ nhẹ chuyển đi. Chuyển: (1) vào A5 (ticket A5 sau, tester chấm đủ khi chạm lại); (2) vào lượt máy SK-165 (chủ đề `lon` là ưu tiên của SK-165).
- (pm nghiệm thu 11/12) **(e) Hai `fact` dặn an toàn `nui/05:175`, `nui/06:154` (và `nui/06:155` tester vòng 2 nêu) giữ có `> G1:`.** Lý do thật là SK-061 quyết định 3 và Quyết định 22, 29, 46 (lời dặn an toàn ngắn được giữ, như phần an toàn `ct/05` pm 26/11), không phải "Quiz dựa vào" như ngoặc đơn ở tiêu chí; tester vòng 1 xin pm xác nhận.
- (pm nghiệm thu 11/12) **(f) Đóng SK-121.** Ba tiêu chí epic đạt: SK-123, SK-124 done; `.app` Debug 153M (147.464.489 B, `pack/` 84M) so baseline SK-120 657 MiB (577.976.788 B), ≤ 200 MB; header report 1 142 yêu cầu, 0 không phải `GET`, 0 có query, header chỉ `accept`, `accept-encoding`, `accept-language`, `connection`, `host`, `user-agent`. Upload R2 thật là ngoài phạm vi SK-121 (chờ Duy, `cho-duy.md` mục 1c), không giữ epic mở vì nó.
- (pm nghiệm thu 11/12) **Khoảng trống giữa bong bóng mascot và giỏ (~57 pt) không chặn.** ios-dev đo: bong bóng đã cao bằng hàng lời; khoảng là `gap` 12 + `openTop` 22 của canvas + vành nắp giỏ, giống mọi bài, mọi chế độ. Muốn giảm thì đổi `openTop` trên canvas: việc designer, ghi nợ ở `autopilot.md` A5.

## Câu hỏi còn mở
Không còn (11/12): năm câu dưới đã trả lời ở Thảo luận (dev số trước; R, Q, ios-dev, designer đọc + đề xuất) và chốt ở bước 0.
- ~~(→ dev) Số trước mục 4, bảng `topic_play_*`, danh sách đủ 19 chuỗi `same_as`.~~
- ~~(→ R) Ý chính 3 mới của `cay/07` (điều bé thấy được, ghép một ô) và q3, q5 sửa thế nào; ảnh cần thêm không.~~
- ~~(→ Q) `ct/03:30`, `:32`, `ct/05:30` có ghép được ô mà không đổi ý bài Oak không; thẻ "Red light" thay bằng dấu hiệu gì.~~
- ~~(→ ios-dev) Cách sửa lời mascot bị cắt và cách test chứng minh "không cắt".~~
- ~~(→ designer) Ảnh dọc coat, T-shirt có không, hay đổi thẻ.~~

## Thảo luận

### pm mở ticket (11/12)
- Bài học SK-163 đưa vào phạm vi và tiêu chí: designer bàn giao kèm bảng `alt`/chữ bé nghe tả ảnh cũ; sau mọi lượt sửa chữ kiểm K10 cho câu Quiz dựa vào câu vừa sửa (R3 lỡ bỏ "Bright" ở `cay/04:171`); brief tester liệt kê tên bài bắt buộc chấm đủ (SK-163 thiếu `cay/01`, `bau/01`); designer đo tỉ lệ ảnh sau crop trước khi ghi khung; ghi swap trước và sau.
- Kế: phiên chính giao song song dev số trước + ba content-editor P, Q, R đọc và lập kế hoạch + ios-dev đọc nợ mascot + designer đọc mục 2; pm chốt bước 0 rồi mới sửa.

### content-editor P đọc + kế hoạch (11/12)
Nháp AI, chưa sửa file nào. Phạm vi 4 bài + `noi/_topic.md`. Số dòng theo HEAD hôm nay (đã lệch so với ticket ở vài chỗ, ghi rõ).

| `file:dòng` | Việc | Đề xuất | Bump | Ảnh / designer |
| --- | --- | --- | --- | --- |
| `gn/01:495` q5 (cò) | Dấu hiệu "tự tìm thức ăn" của cò chỉ ở ví dụ ô Wild (app không đọc) và giỏ Chơi | Sửa `fact` ô Wild animals (`gn/01:216`): EN "Doucs and egrets find their own food." (7 từ) · VI "Voọc và cò tự tìm lấy thức ăn." Giữ câu chính ô, giữ hint q5 (voọc vẫn ở ảnh ô). Cập nhật dòng `> dựa trên ô` q5 trỏ `fact` mới; thêm `> K3:` cò có hình ở giỏ Chơi `tray_egret` và lựa chọn `q5_egret` (K10 cho phép tên loài đã gặp ở thẻ Chơi). Soát chéo: các bài khác chỉ lặp "Voọc tự tìm thức ăn" ở explanation riêng (`noi/01:81,83`, `sv/01:101`), không trích `fact` này, nên không lệch | giữ 1 (`> version giữ 1 (SK-164): …`; ô Học đổi chữ, câu q5 giữ đáp án, lựa chọn, điều hỏi) | không |
| `gn/04:552` q6 (cá heo) | Dấu hiệu "cá heo thở không khí, bú sữa" chỉ ở bài `dong-vat-co-vu` | Sửa `fact` ô Fish (`gn/04:147`), thay "Most fish have no eyelids to close." (không câu Quiz nào dựa vào, đã grep): EN "A dolphin comes up to breathe air." (7 từ) · VI "Cá heo ngoi lên mặt nước để thở bằng không khí." Cạnh câu chính ô Gills "Fish breathe in water with gills." bé tự đối chiếu, không nêu đáp án (giữ q6 DOK 2). Hint q6 đổi sang "Remember how fish breathe." (4 từ, trỏ điều đã nghe, không tên đáp án). Dòng `> dựa trên` q6 thêm ô Fish (fact) và ô Gills (câu chính), giữ ô Big and small bài `dong-vat-co-vu` làm dấu ôn. Ghi `> K2:` fact đối chiếu một con dễ nhầm. Tên "dolphin" đã gặp ở thẻ Chơi bài hai và chính q6 (K10 đạt) | giữ 1 (đổi lời ô và hint, cùng đáp án Sai). Nếu pm muốn tránh đổi ô Fish thì phương án phụ: bỏ q6 khỏi nợ, nhận lại K10 (không khuyến nghị: G5 tester E1 đã nêu) | không |
| `noi/04:28` `key_point_picture` | Ý một "Mangroves and swamps are wet places." chung chưa đủ hai từ với ô nào (hai nơi, hai ô) | Tách theo ô: ý một "Mangrove water is salty." (4 từ; VI "Nước rừng ngập mặn thì mặn.") ghép ô Mangrove; ý hai "Swamp water is fresh, like a pond." (7 từ; VI "Nước đầm lầy thì ngọt, giống nước ao.") ghép ô Swamp; ý ba giữ ("Cranes find food. Crabs dig holes."). Hai ý không tranh cùng ô (ý hai chỉ chung `water` với ô Mangrove). Thêm dòng `> Ghép ý chính: ý một ghép ô Mangrove, ý hai ghép ô Swamp, ý ba ghép ô Crane` (máy kiểm `declared_mismatch`). Mất câu "wet places" ở ý chính, nhưng nó còn ở Mục tiêu và câu hỏi trục; so sánh mặn / ngọt vẫn đủ trong hai ý. Đồng bộ `noi/_topic.md:250,252`; grep `wet places` ở `Tổng kết` chỗ khác của bài này = 0 chỗ khác (các hit `sv/05`, `tt/06` là bài khác) | không (ý chính không có `version`); clip EN, VI mới cho hai ý chính | không |
| `noi/05:184` ô Deep sea hai ý | Câu chính "The deep sea is dark, like night. It is cold." hai câu | **Đề xuất A (khuyên):** một câu "The deep sea is dark and cold." (6 từ) · VI "Biển sâu tối và lạnh." Bỏ so sánh "like night" (còn 6 từ trong ô; bỏ luôn dòng `[CẦN KIỂM]` K4 `:188`). Ý chính ba `:32` đã y nguyên câu này nên ghép ô chắc hơn. Sửa chữ trích "dark, like night" ở các dòng `> dựa trên` q4 (`:447`), q5 (`:490`), q6 (`:542`) thành "dark and cold" / "dark"; q2 (`:376`) bỏ phần "like night". Không đổi lựa chọn, đáp án. **Phương án B:** giữ "dark, like night" một ý và bỏ "cold" khỏi ô, nhưng q2 và ý ba còn nói "cold" nên phải sửa q2 (bump 2), ý ba, `_topic` và bài 6 w1: nhiều việc hơn, mất kiến thức "lạnh". Xin pm chọn A hay B | giữ 1 nếu A (đổi lời, cùng điều hỏi); B thì q2 bump 2 | Ảnh `q4_deep` xem dưới |
| `noi/05` `[CẦN KIỂM]` biển sâu | Có 4 cờ: `:35` (ý chính), `:188` (so sánh), `:189` (sứa phát sáng), `:201` (ảnh sứa NOAA, "rất lạnh") | Sau A: bỏ `:188` (so sánh không còn); gộp `:35` và `:201` thành một dòng "biển sâu tối, lạnh" kèm nguồn đề xuất NOAA Ocean Exploration (trang ánh sáng, nhiệt độ vùng nước sâu) **chưa mở được trang từ phiên này** nên không dám bỏ cờ: giữ một cờ cho người chuyên môn; `:189` (sứa phát quang) giữ, nguồn chỉ có tên trang. Net: 4 → 3 cờ, không thêm cờ mới. Số liệu: không nêu số đo, chỉ "dark and cold" | n/a | n/a |
| `noi/_topic.md` ghi chú `herd` | Số dòng trong ticket (`:611`) không còn đúng; `:611` hiện là hàng q6 bài 5. Hàng còn chữ `herd` cũ: `:319` Tên gọi ("đàn (thú) · herd"), `:378` bảng từ vựng bài 6 (còn `herd` ở cột core, thực tế bài 6 thay bằng `dry_season`), `:621` hàng q3 bài 6 ("Which ones walk far in big herds?" dạng Chọn, nhưng bài 6 q3 hiện là Đúng/Sai "Wildebeest walk far in big groups." `06:387`) | Sửa ba chỗ: `:319` ghi "đã bỏ khỏi bài (SK-162); chữ cho bé: group"; `:378` thay `herd` bằng `dry_season`, cột core đúng bài 6; `:621` viết lại hàng theo `06:387` (TF · 1 · Đúng · `explore_herd`; sẽ đọc lại cả bảng bài 6 xem còn lệch dạng, đáp án nào nữa). Dòng `:266`, `:267` ghi lịch sử "herds → groups", giữ; `:439`, `:480`, `:535`, `:656` là khoá ảnh `explore_herd`/`q3_herd`, không sửa | n/a | n/a |

**Ghi chú cho pm**
- Không dòng nào xin nhận lại. Dòng `gn/04` q6 có phương án nhận lại nhưng không khuyến nghị.
- Việc designer của P: không có ảnh mới. `noi/05` `q4_deep` ("tuyết biển") là việc designer ở mục 2; bên chữ: alt hiện "Làn nước tối sâu dưới biển" không nói "tuyết", nên nếu designer thay ảnh thì chỉ cần alt mới, không đổi chữ bé nghe. Brief trong `noi/05:461` còn câu mô tả "tuyết biển", designer báo khoá mới để P sửa brief.
- Clip mới: EN + VI cho `gn/01` fact Wild, `gn/04` fact Fish + hint q6, `noi/04` hai ý chính, `noi/05` câu chính Deep sea (+ giải thích q4 nếu chữ chép đổi). Khoảng 6 EN + 6 VI; dev đếm lại.
- Một lệnh nhắc cho tester: sau sửa, kiểm K10 cho q5 (`gn/01`), q6 (`gn/04`), q2, q4, q5, q6 (`noi/05`), như bài học R3 lỡ "Bright".
- `[CẦN KIỂM]` mới: không có.
- Chờ pm chốt: (1) `noi/05` A hay B; (2) chấp nhận `fact` ô Fish đổi (mất ý mí mắt cá, không câu nào dựa).

### content-editor Q đọc + kế hoạch (11/12)
Nháp AI, chưa sửa file nào. Phạm vi #5 (`tt/05`, `tt/06`, `tt/_topic.md`) và #6 (`ct/01`, `03`, `05`, `06`, `ct/_topic.md`), cộng `content/TEMPLATE.md`. Số dòng theo HEAD hôm nay. Ghép ý chính tôi tự tính bằng đúng thuật toán `key-points.ts` (bỏ từ dừng, cắt đuôi, điểm ≥ 2); dev xác nhận lại bằng `validate --key-points` sau khi sửa.

| `file:dòng` | Việc | Đề xuất (chữ mới EN · VI) | Bump | Ảnh / designer |
| --- | --- | --- | --- | --- |
| `ct/03:30` ý chính 2 | `no_shared_words`: "You can feel your heart beat." chỉ chung `heart` (1 từ) với ô Heart (câu chính "Your heart pumps blood around your body.") | **Sửa.** Ý 2 → "Your heart pumps blood." (4 từ; chung `heart`, `pump`, `blood` = 3 với ô Heart) · "Tim em bơm máu đi khắp cơ thể." Ý "cảm thấy tim đập" không mất: vẫn ở `fact` ô Heart ("Feel your heart beat with your hand.", K4) và câu q5. Không đổi câu chính ô, không thêm từ mới (blood đã ở ô Heart). Phương án phụ nếu pm muốn giữ chữ "feel": đổi câu chính ô Heart thành "Your heart beats and pumps blood." (6 từ, hai động từ nên đụng K6 "một mệnh đề", không khuyên) | không (ý chính không có `version`); clip EN + VI mới cho ý 2 | không |
| `ct/03:32` ý chính 3 | `no_shared_words`: "Each part does its own job." chỉ chung `part` (1 từ) với ô Inside you; mọi ô Học khác chỉ có tên một bộ phận | **Thử ghép rồi xin nhận lại có lý do.** Đã thử bốn câu: (i) "Each inside part has its own job." chung `inside`, `part` với ô Inside you, nhưng tranh cùng ô với ý 1 (`same_best_group`, đổi một cảnh báo lấy một cảnh báo); (ii) "Your lungs help you breathe." / "Your brain helps you think." ghép được ô Lungs hay Brain nhưng bỏ mất ý chung "mỗi bộ phận một việc" và cắt nghĩa cả bài thành một bộ phận; (iii) hai câu nêu hai bộ phận vi phạm K9 (≤ 1 thuật ngữ mỗi ý); (iv) thêm ô thứ sáu: đổi cấu trúc bài, ngoài phạm vi. Ý 3 vốn là câu khái quát từ bốn ô, không có ô đứng riêng cho nó nên không ghép bằng chữ được. **Nhận lại:** giữ chữ, thêm `> K8, K9: ý ba là câu khái quát bốn ô, app lấy ảnh ô Lungs (thẻ còn lại) làm ảnh Tổng kết; chấp nhận` + `> Ghép ý chính: ý một ghép ô Inside you, ý hai ghép ô Heart, ý ba ghép ô Lungs`. Quyết định (c) K14 3 của SK-162 giữ nguyên. Tôi đã tính: ý 1 → Inside you (`inside`, `part`), ý 2 → Heart, ý 3 → Lungs (dự phòng theo vị trí) nên bảng `KeyPointPicturesTests` dòng `ct/03` **không đổi** (vẫn ô 0, 1, 2) | không | không (ios-dev chỉ chạy lại bảng) |
| `ct/05:30` ý chính 2 | `same_best_group`: ý 2 "Your senses can warn us." (`sens`, `warn`) và ý 3 "Keep safe and tell a grown-up." (`keep`, `safe` từ nhãn ô) cùng nhắm ô Keep safe, mỗi ý 2 điểm. App cho ý 3 ô Keep safe; ý 2 rơi xuống ô dự phòng **See (ảnh xoài chín)**, là hình không hợp "giác quan báo nguy hiểm" | **Chưa có cách sửa bằng chữ.** Ô Keep safe cố ý gom cả ý 2 (câu chính) và ý 3 (nhãn, `fact`) theo SK-049 và pm 26/11; không ô nào khác có chữ `warn`, `keep`, `safe`, `tell`. Đã thử: đổi ý 2 sang chữ ô Smell hay Hear (không chung đủ hai từ, và ảnh bánh mì, gà trống không nói "báo nguy hiểm"); thêm từ `danger` vào ý 2 (vẫn cùng ô Keep safe). **Đề xuất nhận lại:** ghi `> K8, K9: ý hai, ý ba cùng thuộc ô Keep safe; ảnh Tổng kết ý hai là ô dự phòng` + ghi trong `ct/_topic.md`. Nếu pm không chịu ảnh xoài cho ý 2: cần ios-dev/dev cho phép dòng `> Ghép ý chính` ép ghép trong app (ngoài lệnh ticket, báo pm). Thêm nhận xét: ý 1 hiện cũng được ảnh ô Smell (bánh mì) vì hoà điểm với ô Hear; chấp nhận (ý khái quát ba giác quan) | không | không |
| `ct/05:270-278` thẻ "Red light" (giỏ Danger, G1) | Đèn giao thông là luật giao thông, V2 đã để chờ pm | **Thay bằng "Lightning" · "Tia chớp".** Lý do: dấu hiệu nguy hiểm **bé thấy bằng mắt** trong tự nhiên, ai cũng gặp, đủ ba giác quan mỗi giỏ (mắt: tia chớp; mũi: mùi khét; tai: còi); việc phải làm khớp `fact` ô Keep safe ("Move away from danger, then tell a grown-up.") và lời dặn chung "thấy tia chớp thì vào trong nhà". Không dùng "dark clouds": bài `tt/04` dạy mây đen mang mưa, dễ lẫn. Chữ: nhãn "Lightning" · "Tia chớp"; `feedback` "Flash! What should you do?" (5 từ) · "Chớp sáng kìa! Em nên làm gì?" (không chứa "danger", "safe"); `alt` "Lightning in a dark sky" (5 từ) · "Tia chớp trên bầu trời tối". Ô Keep safe `examples.3` (app không đọc vì có `fact`) "see a red light, stop and wait" → "see lightning, go inside" · "thấy tia chớp, em vào trong nhà". Sửa `> [CẦN KIỂM]` `:36` bỏ đèn đỏ, thêm một dòng `[CẦN KIỂM]` mới (xem dưới). Sửa các dòng ghi chú nhắc "đèn đỏ" ở `ct/05:25, 34, 213, 276`; `ct/_topic.md` (khoá `tray_red_light`, bảng Hình dùng chung) | khối `tray` 1 → 2 (đổi một thẻ trong giỏ; nếu pm coi thẻ Chơi không là "lựa chọn" thì giữ 1, xin pm chốt); id thẻ đổi `tray_red_light` → `tray_lightning`, chạy `ids` | **Designer:** ảnh tia chớp CC0/PD/CC BY (tia chớp rõ trên trời tối, không người, không nhà cháy, không chữ), thẻ vuông và thẻ 5:2 nếu cần; khoá mới `tray.tray_lightning`; bỏ chỗ dùng `q3` đèn đỏ ở thẻ này (còn q3 của bài *Não bộ* bài 3), `places_in_lesson` cập nhật |
| `ct/01:192` fact ô People | "Bats and whales are mammals, like you!" nói hai tên không có hình (ảnh ô là bạn nhỏ nhìn từ sau) | **Sửa.** `fact` → "Your hair is like a cat's fur." (7 từ; câu chính + fact = 13 từ ≤ 15) · "Tóc em giống bộ lông của con mèo." Hình ô cho thấy đầu, tóc bạn nhỏ nên K3 đạt; vẫn giữ "bất ngờ" (người cũng có lông như mèo) và gọi lại ô Hair or fur ở bài. Không trùng `fact` thẻ tóc ("tóc dài ra mỗi ngày", Chơi) vì khác ý. Không câu Quiz nào dựa vào dơi, cá voi (đã grep `ct/*`: chỉ `ct/01:192-195` và ghi chú). Dòng nguồn SK-111 (NPS, NOAA) giữ làm lưu, ghi "[Đã bỏ, SK-164]". Thêm `> [CẦN KIỂM]` so sánh tóc người và lông mèo (cùng là lông của động vật có vú; nguồn dự kiến: Britannica Kids hay NIH, tôi chưa mở trang trong phiên này) | giữ 1 (ô Học đổi chữ) | không |
| `ct/06:369` hint q1 + `:561` q6 (phở, G5) | Hint "Think of a fruit you squeeze on pho." và giải thích "Eating pho, you see, smell and taste it." chỉ có món Việt Nam; cả `:565` `feedback_true` ("…smells the pho…") | **Sửa cả ba.** `:369` → "Think of a fruit you squeeze into water." (8 từ) · "Em nghĩ tới thứ quả vắt vào cốc nước nhé." `:561` → "Eating soup, you see, smell and taste it." (8 từ) · "Khi ăn bát súp, em vừa nhìn, vừa ngửi, vừa nếm." `:565` → "Your nose smells the soup as you eat." (8 từ) · "Mũi em ngửi thấy mùi món súp khi em ăn." Ảnh q6 vẫn bát phở: là một bát súp mì, ô Many senses (xoài) đứng cạnh nên G5 đạt; `alt` đề xuất "A bowl of noodle soup" · "Bát mì nước" cho `explore_taste` ở q6 (designer sửa `alt` trong JSON; giỏ Taste `:284-287` và `_topic.md` bảng "alt riêng" sửa cùng; `alt` chỉ là nhãn VoiceOver, không phải chữ bé nghe). Câu q6 vẫn DOK 2 (áp ý ô Many senses sang món khác), K10 đạt (`> dựa trên ô Many senses`). Cũng sửa `:23` và `:199` ghi chú nhắc "ăn phở" cho khớp. **Dòng còn "phở" sau sửa:** `:23`, `:199`, `:249`, `:284-287`, `:555-557` là ghi chú, `brief`, `alt`, khoá ảnh; chữ bé nghe = 0 | giữ 1 (chỉ đổi lời, cùng điều hỏi, đáp án) | `alt` ảnh `explore_taste` ở `ct/06` q6 (chốt cùng giỏ Taste) |
| `tt/05:630` (ticket ghi `:629`) ghi chú `festival` | Ghi chú dev "Từ EN có thể ngoài Starters/Movers" còn `festival` (từ đã bỏ ở SK-162) | Bỏ `festival` khỏi danh sách đó; thêm `cold` nếu cần nghe thử. Các dòng `:22, :34, :585, :587` là lịch sử "đã bỏ", giữ | không | không |
| `tt/_topic.md:187` (bảng ý chính) | Cột "Từ `core` · `extra`" bài 5 còn "holiday, festival" | → "holiday, cold" (khớp `tt/05:585`) | không | không |
| `tt/_topic.md:326` | Bảng từ bài 5 còn `festival` · ngày hội, `festival` `explore_tet` | → từ `extra` `cold` · lạnh, hình `explore_cold` (bài 1) | không | không |
| `tt/_topic.md:387` | Bảng ảnh: `explore_tet` "5 (…, từ `festival`)" | → bỏ "từ `festival`" và ghi số chỗ dùng đúng; **designer** đếm lại từ JSON `muoi-hai-thang.json` (tôi thấy `explore_tet` còn 6 lần trong `tt/05`, chưa kịp tách theo chỗ) | không | designer đếm; `:719` `:721` `:681` `:742` `:747` `:751` là lịch sử, giữ |
| `tt/_topic.md:183, 184, 185` + bảng `:262-268` (ý chính #5, L30 SK-162) | Bảng ý chính còn bản cũ. `tt/01` file: "Sunny days are bright and hot." / "Rain falls. Everything gets wet." / "On cold days, we wear warm clothes." (bảng ghi "The weather can be sunny, cloudy or rainy." …). `tt/02` ý 2 file "Spring gets warmer. Many trees have flowers." (bảng "Many trees bloom"). `tt/03` ý 1 file "Cool days with blue skies come in autumn." (bảng "Autumn is cool. Some leaves turn yellow."). `tt/04`, `05`, `06` khớp | Chép đúng chữ file vào `:183`, `:184`, `:185` (EN · VI từng ý; VI lấy từ file). Bảng ghép `:262-268`: thêm dòng bài 1 (đang ghi "chưa sửa") và sửa dòng 2, 3 theo số liệu `validate --key-points` mới (dev in ra; tôi không điền số từ trí nhớ). Sửa dòng `:260` ghi chú "Bài 1 chưa sửa" thành ngày 11/12 | không | không |
| `ct/_topic.md:200, 205, 210, 215, 220` (ý chính #6) | Cả năm bài `ct/02`–`ct/06` bảng `_topic` đều là bản cũ (ticket chỉ kê `ct/02`–`ct/05`; tôi thêm `ct/06`) | Chép chữ file: `ct/02` "Hands and fingers are body parts." / "Elbows and knees help you bend." / "Many parts work together."; `ct/03` "Some parts are hidden inside you." / "Your heart pumps blood." (mới) / "Each part does its own job."; `ct/04` "Eyes see and ears hear." / "Your nose smells and your tongue tastes." / "Skin all over your body can feel."; `ct/05` giữ bản file; `ct/06` "Your tongue tastes sweet and sour." / "Your skin feels soft, hard, prickly or cold." / "You use many senses at the same time." (VI theo file). Sửa luôn `:205` (ý 2 cũ "Your heart, lungs, stomach and brain are inside") và dòng bảng `:383-` nếu nhắc thẻ "Red light" | không | không |
| `content/TEMPLATE.md:73` | Tiêu đề mục "Lời đọc ở `## Học` (Discoverer) và `## Đọc` (Scientist) …" không nhắc Explorer, dù dòng `:77` có mục Explorer | Đổi thành "**Lời đọc ở `## Học` (Explorer, Discoverer) và `## Đọc` (Scientist) theo rubric K1–K16**" (một dòng) | không | không |
| `tt/06` coat, T-shirt `option_and_card` (ticket `:351`, `:372`; nay thẻ ở `:445`, `:452` và option `:351`, `:372`) | Brief `q4_tshirt`, `q4_coat` đã ghi "→ designer (SK-162 vòng 2, L15)" xin ảnh dọc mới; JSON vẫn trỏ `tray.tray_tshirt` và `learn.explore.explore_cold` | **Không đổi thẻ sang `tray_scarf`, `tray_wool_hat`.** Lý do: q4 là `order_sequence` "từ ngày lạnh tới ngày nóng", dựa ô Clothes "ba chiếc áo từ dày tới mỏng" (K10) và đáp án áo khoác, áo tay dài, áo cộc tay; mũ len, khăn len không cùng thang dày mỏng nên mất điều được hỏi (đổi cả `q4_long_sleeve`, K11, DOK). Đề xuất: designer tìm hai ảnh dọc mới (đã có brief). **Phương án dự phòng nếu không tìm được:** sửa phía q1 thay vì q4: q1 lựa chọn "T-shirt" → "scarf"? không được (khăn len cũng giữ ấm, hai đáp án đúng, đúng lý do SK-082 E2 đã đổi); nên dự phòng là chấp nhận `option_and_card` 2 và ghi lý do, không đổi chữ. Dev cho biết hai dòng đang đếm từ `images check` | không | designer (mục 2 của ticket) |

**Ghi chú cho pm**
- Xin nhận lại có lý do: `ct/03:32` và `ct/05:30` (hai ý chính cùng thuộc ô khái quát, không ghép bằng chữ được; ảnh Tổng kết rơi vào ô Lungs, See). `key_point_picture` Q: 2 mốc `ct/03:30`, `ct/05:30` (nếu pm duyệt), `ct/03:32` còn lại hai nhận → số Q: 3 → 2 (chỉ sửa được `ct/03:30`); đã dùng tên mốc ticket `:30`, `:32`, `:30` (`ct/03`, `ct/03`, `ct/05`). Nếu pm muốn hết cảnh báo ở `ct/05`, cần phép ép ghép ý chính ở app/dev (ngoài ticket).
- Việc designer: ảnh tia chớp (thẻ mới, `ct/05`); `alt` `explore_taste` q6 và giỏ Taste (`ct/06`); `tt/06` hai ảnh dọc `q4_coat`, `q4_tshirt`; đếm lại `explore_tet` ở `tt/_topic.md:387`. Bảng "khoá · ảnh mới · `alt` đề xuất · chữ bé nghe nào tả ảnh cũ" tôi ghi khi pm chốt: `ct/05` (`tray_red_light` → `tray_lightning`; ảnh cũ chữ bé nghe: nhãn "Red light" · "Đèn đỏ", `feedback` "What does this light tell you?", ví dụ ba ô Keep safe), `ct/06` (`alt` q6 "bát phở" → "bát mì nước"; `explanation_correct`, `feedback_true`).
- Clip mới: `ct/01` fact EN + VI; `ct/03` ý chính 2 EN + VI; `ct/05` nhãn, `feedback` thẻ mới EN + VI (ví dụ ba không đọc); `ct/06` hint q1, `explanation_correct`, `feedback_true` EN + VI; `tt/*` không. Khoảng 8 EN + 8 VI; dev đếm lại.
- `[CẦN KIỂM]` mới (2): (1) `ct/01` tóc người giống lông mèo (cùng loại lông của động vật có vú); (2) `ct/05` "thấy tia chớp thì vào trong nhà" (lời dặn an toàn cho trẻ). Cộng `cho-duy.md` mục 9.
- Kiểm sau sửa (nhắc tester): K10 cho q3, q5 `ct/05` (có dựa `examples.3` đèn đỏ không: tôi đọc thì không, q3 đã là xoài), q1, q6 `ct/06`; K12 hint q1 `ct/06` ("squeeze into water" không nói tên đáp án); `grep -niE 'phở|pho\b'` chữ bé nghe `ct/06`; `grep -n 'red light\|đèn đỏ'` ở `ct/05` chữ bé nghe = 0; K6 `ct/05` câu chính ô See 9 từ (nợ nhẹ ghi SK-162) tôi đề nghị sửa kèm: "Your eyes see colour and shape." (6 từ) · "Mắt giúp em thấy màu sắc và hình dạng." (không đổi điều hỏi; q3 dựa `fact`).
- Chờ pm chốt: (1) nhận lại `ct/03:32`, `ct/05:30`; (2) thẻ "Lightning" thay "Red light", `tray` bump 1 → 2 hay giữ; (3) `ct/05` ô See câu chính rút còn 6 từ (đề xuất thêm, ngoài ticket); (4) `tt/06` coat, T-shirt: designer tìm ảnh, không đổi thẻ.

### content-editor R đọc + kế hoạch (11/12)
Nháp AI, chưa sửa file nào. Phạm vi `cay/01`, `cay/05`, `cay/07`, `lon/03`, `nui/05`, `nui/06`, `nui/_topic.md`. Số dòng theo HEAD hôm nay (khớp ticket).

| `file:dòng` | Việc | Đề xuất (EN · VI) | Bump | Ảnh / designer |
| --- | --- | --- | --- | --- |
| `cay/01:136` `fact` hạt cọ, hình hạt mít | K3: `fact` nói vật hình ô không có; không câu Quiz nào dựa (grep `palm`/`cọ`: 0 ở Quiz) | "A jackfruit holds lots of big seeds." (7 từ) · "Một quả mít có rất nhiều hạt to." Ô 6 + 7 = 13 từ. Thấy ngay trong ảnh đống hạt mít; không số, không so sánh. Bỏ `[CẦN KIỂM]` hạt dừa biển `:138` (net −1 cờ). Trước khi ghi grep `fact` thẻ mít (nếu trùng thì đổi "lots of" thành "many") | giữ 1 (`> version giữ 1 (SK-164)`) | không; clip EN, VI mới |
| `cay/05:153` `fact` mía, hình rau muống | K3. **Khác `cay/01`: q2 (`:363`) dựa vào chính `fact` này** ("Sugarcane is a stem.", hình bó mía), nên sửa `fact` thì phải dựng lại q2 | `fact`: "Water spinach stems are hollow inside." (6 từ) · "Thân rau muống rỗng ở bên trong." Một `[CẦN KIỂM]` mới (thân rau muống rỗng; nguồn rau, nông nghiệp), bỏ `[CẦN KIỂM]` mía là cỏ. q2 mới (DOK 1, TF, Đúng): "We eat water spinach stems and leaves." · "Mình ăn thân và lá rau muống." dựa trên câu chính ô Stems and leaves + hình bó rau muống; K13 lý do thấy được. Mía chỉ còn ở thẻ thưởng `sugarcane_card` ("Sugar is made from sugarcane stems."), vẫn đúng. **Phương án nhận lại:** giữ cả hai, ghi `> K3:` mía có hình ở q2 và thẻ thưởng. Yếu, vì bé nghe "sugarcane" ở ô Học trước khi thấy hình; không khuyên | q2 1 → 2 (đổi điều được hỏi); `fact` đổi lời, ô giữ 1 | Hình q2 hiện là bó mía (`_topic.md:322`, 5 chỗ): sau sửa chỉ còn thẻ thưởng. q2 cần khung 4:3 từ ảnh rau muống (hoặc ảnh rau muống/rau cải thứ hai, tránh `twice_in_run`); designer đo lại số chỗ dùng. `_topic.md:322` sửa theo |
| `cay/07` ý chính 3 | Xem phương án dưới | Xem dưới | q3, q5 mỗi câu 1 → 2 | Xem dưới |
| `cay/07:198` "many colours" trên hình một hoa giấy | K3: câu chính "Bougainvillea flowers come in many colours." nhưng ảnh hồng tím một màu (brief chủ ý một màu cho món Chơi giỏ màu, nay giỏ màu đã bỏ từ SK-081 nên lý do hết) | Đổi **ảnh**, giữ câu: ảnh giàn hoa giấy có hai, ba màu trên cùng một cổng hay tường (hồng, trắng, tím; **không cam, không vàng** để q1 "yellow petals" còn một đáp án). Chữ phải đổi theo: `alt` ô "Pink bougainvillea over a gate" → "Pink, white and purple bougainvillea" · "Hoa giấy hồng, trắng và tím"; `feedback` `q1_bougainvillea` "These bougainvillea flowers are pink." → "These flowers are pink and white." · "Những bông hoa này màu hồng và trắng."; `feedback` thẻ Chơi `tray_bougainvillea` "Look at the bright bunches on the gate." giữ nếu ảnh vẫn có cổng, không thì "…on the wall."; `alt` thẻ, từ `colour`, q1 theo ảnh mới | giữ 1 (đổi lời `alt`, `feedback`) | **Designer:** 1 ảnh thật mới (CC0/PD/CC BY). Khoá đổi theo: `learn.explore.explore_bougainvillea`, `tray.tray_bougainvillea`, `q1.q1_bougainvillea`, `vocab.colour` (cùng một ảnh, bốn crop). Brief `explore_bougainvillea` ghi "một màu" phải sửa. grep `same_as` và "Dùng lại hình `explore_bougainvillea`" toàn `content/` trước khi đổi |
| `lon/03:192` "…and baby turtles hatch, too." | K3: hình ô là đàn vịt con, không có rùa | Câu chính: "Ducklings hatch from eggs, too." (5 từ) · "Vịt con cũng nở ra từ trứng." Rùa còn ở giỏ Chơi "Hatches" (`tray_turtles`) và q5. q5 (`:460`) giữ đáp án và điều hỏi; sửa dòng `> dựa trên` thành "ô Ducklings (câu chính 'Ducklings hatch from eggs, too.') và giỏ Chơi Hatches (thẻ rùa biển con, cùng hình câu này)"; tên loài đáp án đã gặp ở thẻ Chơi theo K10. Cập nhật chữ trích ở `lon/04:74` (w1) và `nui/05:88`, `:103` (w2, `> ôn bài`). **Rủi ro (xin tester soi):** "rùa nở từ trứng" nay chỉ dạy bằng giỏ Chơi, không ở ô Học; nếu tester cho K10 trượt thì phương án nhận lại là giữ câu cũ kèm `> K3:` như SK-163 đã ghi | giữ 1 (ô, q5, w1, w2 chỉ đổi lời/dòng `>`) | không; clip EN, VI mới cho câu chính |
| `nui/05:175` `fact` ô Rocky beach (dặn an toàn) | G1. Không câu Quiz nào dựa vào `fact`; chỉ `q2` `explanation_correct` (`:410`) nói "Rocky beaches can be slippery" | "Sea rocks can be smooth and round." (6 từ) · "Đá ở biển có thể nhẵn và tròn." Thấy được trong ảnh (tảng đá tròn lớn bên nước lặng); ô 8 + 6 = 14 từ. Bỏ `[CẦN KIỂM]` an toàn `:177` (net −1 cờ). `q2` `explanation_correct` → "Yes! Big rocks lie by the sea." · "Đúng rồi! Tảng đá to nằm bên biển." Bỏ `slippery` khỏi danh sách từ ngoài (`:653`) | giữ 1 (`fact`, giải thích q2 đổi lời) | không; clip mới. Brief ảnh ghi "Ưu tiên bãi đá miền Trung", ảnh thực là Boulders Beach (Nam Phi): giữ |
| `nui/06:154` `fact` ô Cave (dặn an toàn) | G1. Quiz không dựa (q1, q5 dựa câu chính và hình) | "Plants grow around the cave mouth." (6 từ) · "Cây cỏ mọc quanh cửa hang." Brief ảnh có cây cỏ, dây leo quanh cửa; ô 8 + 6 = 14 từ. Bỏ `[CẦN KIỂM]` an toàn `:157` (net −1 cờ) | giữ 1 | không; clip mới |
| `nui/06:521` q5 lặp q1 (K5) | q1 "Which one is a cave?" và q5 "Which one has space inside rock?" cùng ô Cave, cùng đáp án (ảnh `explore_cave`) | Chuyển q5 sang ô Dark and cool (câu chính "Inside a cave, it is dark and cool."), DOK 2 vẫn SC hai lựa chọn: "Which place is dark and cool inside?" · "Nơi nào ở bên trong tối và mát?"; đúng = ảnh bên trong hang (một ảnh trong hang mới, tối, không nhũ đá, không người, không trùng `explore_dark`, `q6` tia nắng, `explore_rock_icicles`); sai = `explore_sandy` (bãi cát nắng, bài 5; hoặc `tray_hill`). Phân biệt bằng một dấu hiệu thấy: tối hay sáng. Hint "Look for the place without much sun." · "Em tìm nơi ít nắng nhé." `feedback` sai "This place is full of sun." · "Nơi này đầy nắng." Giải thích đúng "Yes! The sun does not reach inside." · "Đúng rồi! Ánh nắng không chiếu vào sâu." **Chồng ý với q2** (cùng ô Dark and cool, DOK 1 đúng/sai): q2 kiểm câu, q5 áp dụng vào hai hình; xin pm xem có chấp nhận không. Phương án phụ: q5 ô Stalactites (trùng q3), ô Huge caves (lộ đáp án q6), nên không dùng | q5 2 → 3 | Designer: 1 ảnh bên trong hang mới (CC0/PD/CC BY); lựa chọn sai dùng lại ảnh có sẵn. Cần `q5_cliff` bỏ: grep khoá trước (SK-163 vừa thêm) |
| `nui/_topic.md` luật "hình bờ biển Việt Nam" | Câu giải nghĩa cho người soạn sau (Quyết định SK-163) | Thêm sau `:252`: "Luật này nói **hình đường bờ biển** (dạng bản đồ, ảnh vệ tinh, đường viền lãnh thổ), đi cùng luật bản đồ. Ảnh chụp một bãi biển hay gành đá ở Việt Nam được dùng, miễn không hiện tên nơi trong chữ bé nghe và đạt G5." và sửa `:153` (cùng cụm) trỏ về đó | n/a | n/a |

**`cay/07` ý chính 3 mới (G1, ≤ 8 từ, không phủ định, ghép một ô).** Ý 3 cũ chỉ có `fact` ô Colours ("Picked flowers lose water and soon wilt.") làm chỗ ghép tay (ô Petals, 0 từ chung). Cả hai phương án bỏ `fact` đó (không còn ý nào cần) và đổi bằng "Bougainvillea climbs over walls and gates." · "Hoa giấy leo phủ tường và cổng." (6 từ; thấy được nếu ảnh mới có cổng hay tường; không cờ). Ô Colours 7 + 6 = 13 từ.

| | Phương án 1 (khuyên) | Phương án 2 |
| --- | --- | --- |
| Ý chính 3 | "Petals are bright and soft." · "Cánh hoa tươi và mềm." (5 từ) | "A round sunflower has a brown middle." · "Hoa hướng dương tròn có phần giữa màu nâu." (7 từ) |
| Ô ghép | Petals: chung `petals`, `soft` với câu chính "A lotus has big, soft pink petals." (2 từ chung; ô khác 0). Máy ghép chắc, không cần "ghép tay" | Shapes: chung `round`, `sunflower`. Có `has`, `a` chung với ô Petals: dev kiểm máy không ghép nhầm |
| Ý mới? | Không thêm sự kiện, nhắc lại tả cánh sen (ý đứng được vì cánh hoa là từ `petal` của bài) | Có (phần giữa nâu là điều thấy, chưa ở ô nào; thêm vào ô Shapes thì lệch K15) |
| q3 mới (DOK 1, TF, **Sai**) | "These petals are hard and grey." · "Những cánh hoa này cứng và màu xám." Hình hoa mười giờ hồng (`explore_look`, `cay/04`, đang không dùng ở bài 7); `> dựa trên ô Petals (câu chính; ý chính 3)`; hint "Look at the petals." · "Em nhìn những cánh hoa nhé."; đúng "These petals are soft and pink." · "Cánh hoa này mềm và màu hồng."; sai/`feedback_true` "Look at the colour of the petals." · "Em nhìn màu của các cánh hoa nhé." Đáp án Sai giữ như cũ (cân bằng TF: q2 Đúng, q3 Sai, q6 Sai) | "The middle of a sunflower is blue." · "Giữa bông hướng dương màu xanh dương." Cần ảnh hướng dương cận cảnh thứ ba (sunflower đã ở q1, q2, q4) |
| q5 mới (DOK 2, SC) | Cả hai: ô Colours (ý 2). "Which picture shows flowers of many colours?" · "Hình nào có hoa nhiều màu?" Đúng = luống hoa nhiều màu (khoá `q3` cũ của bài, "A sunny flower bed", dùng lại, hết chỗ cho q3); sai = hoa bí vàng (`tray_pumpkin_flower`, `cay/04`) và một hoa đơn sắc không trùng q1, q3, q4 (designer chọn trong hoa đã có: hoa phượng đỏ đã ở q4, nên ưu tiên hoa mười giờ nếu q3 không dùng). Dấu hiệu ở hình (nhiều màu hay một màu), nói ở câu chính ô Colours (đổi ảnh `:198`); hint "Look for more than one colour." · "Em tìm hình có nhiều hơn một màu nhé."; giải thích đúng "Yes! This bed has many colours." · "Đúng rồi! Luống hoa này có nhiều màu." Bỏ dòng miễn `> K10:` (q5 cũ nối bài 4) | như trái |
| Nhắc lại | `messages.done` giỏ Chơi ("Flowers become fruits.") không còn quiz nào gánh; ý hoa thành quả vẫn ở bài 4, Chơi | |

Chi tiết dùng cho cả hai: q3 `> dựa trên` đổi; q3, q5 `version` 1 → 2; `_topic.md:208` (ý 3 EN, VI), `:515` (ghi chú "Hái hoa" thành lịch sử "đã bỏ"), `07` dòng `> K1–K16` ghi lại, Ghi chú hoạ sĩ ("Không người hái hoa" giữ), ví dụ ô Colours (ví dụ 2 "look, but do not pick", 3 gai: app không đọc, đổi thành "pink, white and purple"/"it climbs up walls" cho sạch) và dòng `> Ngoại lệ ghi ở TEMPLATE` `:206` xoá; `ids` q3, q5 giữ.
- **`recall_from` trỏ vào `cay/07`:** grep `recall_from.lesson: cay-quanh-em/hoa-nhieu-mau-nhieu-hinh` và tên bài toàn `content/**/*.md` = **0** (chỉ `_topic.md` và file ảnh của bài). Không bài nào ôn từ `cay/07`, nên đổi ý 3, q3, q5 không làm lệch Khởi động nơi khác. Các Khởi động của chính `cay/07` (w1 → bài 6, w2 → bài 3, w3 → `tt/02`) không đổi.
- Ý 3 mới ghép ô Petals; `KeyPointPicturesTests` bảng cay/07 `[4,3,1]` giữ nếu phương án 1 (ý 3 → ô 1). Dev đo lại bằng `--key-points`.

**Tổng hợp**
- **Bump:** `cay/07` q3 (1→2), q5 (1→2); `cay/05` q2 (1→2, nếu pm chọn sửa); `nui/06` q5 (2→3). Còn lại chỉ đổi lời, ghi `> version giữ 1 (SK-164): …` (`cay/01` fact; `cay/05` fact; `cay/07` ô Colours fact, `alt`, `feedback`; `lon/03` ô Ducklings; `lon/04` w1, `nui/05` w2 dòng `>`; `nui/05` fact, q2 giải thích; `nui/06` fact). Tổng 4 bump (hoặc 3 nếu `cay/05` nhận lại).
- **`[CẦN KIỂM]`:** bỏ 4 (hạt dừa biển; mía là cỏ; an toàn đá trơn; an toàn hang tối), thêm 1 (thân rau muống rỗng, `cay/05`). Net −3.
- **Clip mới:** EN + VI cho 4 `fact` (`cay/01`, `cay/05`, `nui/05`, `nui/06`), `fact` ô Colours `cay/07`, ý 3 (hai phương án đều cần), q3, q5 `cay/07` (prompt, hint, giải thích, `feedback`, nhãn lựa chọn), q2 `cay/05`, câu chính `lon/03`, q5 `nui/06`, giải thích q2 `nui/05`. Khoảng 15 EN + 15 VI (dev đếm lại).
- **Việc designer (R):** (1) ảnh hoa giấy nhiều màu (4 khoá); (2) bó rau muống cho q2 `cay/05` (hoặc crop), mía rời khỏi q2; (3) `cay/07` q3, q5: dùng lại `explore_look`, `q3` (luống hoa), `tray_pumpkin_flower`, kiểm `twice_in_run`; (4) `nui/06` ảnh trong hang mới cho q5, bỏ `q5_cliff` nếu không còn câu nào dùng (grep); (5) bảng "khoá · ảnh mới · `alt` đề xuất · chữ bé nghe nào tả ảnh cũ" theo bài học E3: ảnh hoa giấy cũ tả "hồng, một màu" ở `alt` ô, thẻ, từ `colour`, q1.
- **Xin pm chốt (3 việc):**
  1. `nui/05:175`, `nui/06:154` đổi `fact` an toàn là **trái** `nui/_topic.md:284`, `:287` (SK-061 quyết định 3, Quyết định 22, 29, 46: mỗi bài #9 4, 5, 6 một lời dặn). Nếu pm đồng ý theo G1, tôi sửa luôn mục "An toàn và nhạy cảm" thành "lời dặn chuyển sang Discoverer #10, Explorer không đọc" và **bài 4 ô River "Rivers can be deep; stay with grown-ups."** còn lại một câu dặn trong chủ đề: ngoài phạm vi R theo ticket, xin pm quyết giữ hay đổi cho nhất quán. Phương án nhận lại: giữ cả hai `fact`, thêm `> G1:` lý do (an toàn gần nước, hang) và ghi ngoại lệ.
  2. `cay/05` đổi `fact` kéo theo dựng lại q2 (bump) và làm mất "mía" khỏi Học: chọn sửa hay nhận lại.
  3. `nui/06` q5 mới chồng ý với q2 (cùng ô Dark and cool): chấp nhận hay chọn cách khác.
- Rủi ro đã thấy: `lon/03` K10 (rùa chỉ dạy ở giỏ Chơi sau sửa); `cay/07` ảnh hoa giấy mới phải không có màu vàng, cam (q1); mọi `fact` mới cần dev chạy `fact_words_en`, `fact_numbers` (đều không số).

### dev số trước (11/12)
(dev 11/12, HEAD `40903f4` (sau commit SK-163). Chỉ lệnh đọc: không sửa `content/`, không tts/build, không commit; `pgrep content-cli|cli.ts|run-vi|xcodebuild` rỗng. **Swap trước: 11 791 MiB / 13 312 MiB dùng (free 1 520 MiB); sau: 11 751 MiB (free 1 560 MiB)**; lệnh chạy tuần tự, mỗi lệnh dưới 2 s, không tải ảnh. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/S164/` (`validate-ex.txt`, `validate-all.txt`, `terms.json` = mốc K14 từng bài, `images.txt`, `measure.txt`, `play.py`, `chain.mjs`, `refs.mjs`). Ký hiệu: `gn` = `goi-ten-va-nhom-dong-vat`, `sv` = `sinh-vat-song-o-dau`, `ctd` = `chuoi-thuc-an`, `noi` = `noi-song-tren-trai-dat`, `tt` = `thoi-tiet-va-cac-mua`, `ct` = `co-the-cua-em`, `cay` = `cay-quanh-em`, `lon` = `lon-len`, `nui` = `nui-song-va-bien`, `bau` = `bau-troi-ngay-va-dem`.)

**Lệnh (từ gốc repo)**
```sh
node tools/content-cli/src/cli.ts validate content/explorer --min-app-version 0.4.0 --key-points
node tools/content-cli/src/cli.ts validate content --min-app-version 0.4.0
node tools/content-cli/src/cli.ts terms content/explorer --group explorer [--json]
node tools/content-cli/scripts/measure-explorer.ts content/explorer --fail
node tools/content-cli/src/cli.ts images check content/images/explorer/<mười thư mục>
```

**1. Số tổng (mốc "trước" của SK-164)**
- `validate` Explorer (74 file = 10 `_topic.md` + 64 bài): **0 lỗi, 129 cảnh báo** = `md_needs_check` 74 · `topic_play_repeat` 38 · `topic_play_variety` 9 · `key_point_picture` 7 · `rubric_term_ceiling` 1 (`ct/03`). Toàn kho: **0 lỗi, 508 cảnh báo** (273 file; miễn 26 chỗ bằng dòng `>`: `rubric_key_point_name` 3, `rubric_lead_sentence` 22, `rubric_number_density` 1).
- `terms --group explorer` (64 bài): K14 phân bố 0 từ ×28 bài, 1 ×19, 2 ×16, 3 ×1. **Chỉ 1 bài vượt trần: `ct/03` = 3 (trần 2, đã nhận (c) SK-162).** Mốc từng bài ở `S164/terms.json`.
- `measure-explorer --fail`: **64 bài · 259 ô Học · 532 màn Khởi động/Quiz · 0 vượt, exit 0.** Ô Học dài nhất 15 từ EN (`bau/02:119`); màn dài nhất 11 từ (`cay/02:430`); giọng đầu trang dài nhất EN 8,8 s (`noi/02:175`), VI 8,5 s (`sv/02:195`) (trần 12 s); ký tự dài nhất ô Học EN 55 (`cay/04:123`), VI 61 (`noi/03:135`).
- `images check` (mười thư mục): **`64 file chọn ảnh` · lệch khung 24 · `image_small` 0 · `image_reused` 146 = `places_in_lesson` 144 + `option_and_card` 2 + `twice_in_run` 0**, exit 0.

**2. Bảng theo chủ đề** (số máy; `kp` = `key_point_picture`, `rep` = `topic_play_repeat`, `var` = `topic_play_variety` (1 = có cảnh báo, kèm số dạng), CK = số dòng `[CẦN KIỂM]` ở các bài / ở `_topic.md`, `places` = `image_reused places_in_lesson`)
| Chủ đề | bài | `kp` (file:dòng) | `rep` | `var` | CK bài / topic | lệch khung | `places` | `option_and_card` |
|---|---|---|---|---|---|---|---|---|
| gn #1 | 8 | 0 | 0 | 0 (3 dạng) | 37 / 11 | 0 | 1 | 0 |
| sv #2 | 7 | 0 | 6 | 1 (1 dạng) | 42 / 5 | 0 | 19 | 0 |
| ctd #3 | 4 | 0 | 1 | 1 (2 dạng) | 20 / 5 | 0 | 9 | 0 |
| noi #4 | 8 | `04:28`, `08:29`, `08:33` (3) | 7 | 1 (1 dạng) | 130 / 38 | **24** | 23 | 0 |
| tt #5 | 6 | 0 | 4 | 1 (2 dạng) | 53 / 22 | 0 | 16 | **2** (`06:351`, `06:372`) |
| ct #6 | 6 | `03:30`, `03:32`, `05:30` (3) | 5 | 1 (1 dạng) | 31 / 26 | 0 | 10 | 0 |
| cay #7 | 7 | `07:33` (1) | 5 | 1 (2 dạng) | 64 / 18 | 0 | 20 | 0 |
| lon #8 | 6 | 0 | 2 | 1 (2 dạng) | 49 / 17 | 0 | 14 | 0 |
| nui #9 | 6 | 0 | 5 | 1 (1 dạng) | 45 / 18 | 0 | 20 | 0 |
| bau #10 | 6 | 0 | 3 | 1 (2 dạng) | 37 / 15 | 0 | 12 | 0 |
| **Cộng** | **64** | **7** | **38** | **9** | **508 / 175** | **24** | **144** | **2** |
- `key_point_picture` đủ 7 dòng, đúng mốc ticket. Mã: `no_shared_words` 5 (`noi/04:28`, `noi/08:33`, `ct/03:30`, `ct/03:32`, `cay/07:33`), `same_best_group` 2 (`noi/08:29` ý 1 và 2 cùng nhắm ô 2 "Hot and dry", app chọn ý 1 → ô 3, ý 2 → ô 2; `ct/05:30` ý 2 và 3 cùng nhắm ô 4 "Keep safe", app chọn ý 2 → ô 1 "See", ý 3 → ô 4).
- **Lệch khung 24: cả 24 là thẻ từ vựng `vocab.*` ảnh vuông 1:1 (601–1024 px) trong khung 2:1 ngang, đều ở `noi`, lệch ×2 (lấp khung mất khoảng 50% ảnh).** Theo bài: `01-bac-cuc` 4 (`arctic`, `ice`, `polar_bear`, `arctic_fox`) · `02-nam-cuc` 2 (`huddle`, `seal`) · `03-rung-mua-nhiet-doi` 5 (`rainforest`, `treetop`, `sloth`, `hornbill`, `gibbon`) · `04-rung-ngap-man-va-dam-lay` 3 (`mud`, `fiddler_crab`, `crane`) · `05-bien-va-dai-duong` 5 (`ocean`, `coral_reef`, `deep_sea`, `whale`, `sea_turtle`) · `06-dong-co-xavan` 2 (`zebra`, `dry_season`) · `07-sa-mac` 2 (`oasis`, `fennec_fox`) · `08-moi-con-vat-mot-noi-song` 1 (`cold`). Máy gợi ý đặt `crop` trong `content/images/explorer/noi-song-tren-trai-dat/<bài>.json`. Ngoài `noi`: 0 lệch. Crop 2:1 từ ảnh vuông mất khoảng nửa ảnh nên designer đo từng ảnh (đầu con vật có chịu cắt không) rồi mới chọn crop hay đổi ảnh.
- `image_reused` theo loại: `option_and_card` 2 (`tt/06:351` `q1_coat`/`q4_coat`; `:372` `q1_tshirt`/`q4_tshirt`), `twice_in_run` 0, `places_in_lesson` 144 (gồm dòng `explore_sunny` "Hot sun" ở `tt/02`).
- `md_needs_check`: 64 bài và 10 `_topic.md` đều còn (508 + 175 = 683 dòng `[CẦN KIỂM]`); chỉ để so với số khối mới.

**3. `topic_play_*` theo chủ đề Explorer** (đọc từ khối `## Lộ trình` của `_topic.md`; SORT = `sort_into_groups/one_group`, AB = `arrange_board/<row|cycle|axis>`). Dữ kiện để pm quyết; ticket cấm đổi dạng Chơi.
| Chủ đề | Dạng Chơi theo bài 01→hết | Số dạng (cần ≥ 3) | Lặp liền nhau | Bài SORT / AB |
|---|---|---|---|---|
| gn #1 | SORT · AB-axis · SORT · AB-cycle · AB-axis · SORT · AB-axis · SORT | **3** (đủ) | 0 | 4 / 4 |
| sv #2 | SORT ×7 | 1 | 6 (02–07) | 7 / 0 |
| ctd #3 | SORT · SORT · AB-row · SORT | 2 | 1 (02) | 3 / 1 |
| noi #4 | SORT ×8 | 1 | 7 (02–08) | 8 / 0 |
| tt #5 | SORT ×4 · AB-cycle · AB-cycle | 2 | 4 (02, 03, 04, 06) | 4 / 2 |
| ct #6 | SORT ×6 | 1 | 5 (02–06) | 6 / 0 |
| cay #7 | AB-row · SORT ×6 | 2 | 5 (03–07) | 6 / 1 |
| lon #8 | AB-cycle · SORT ×3 · AB-cycle · SORT | 2 | 2 (03, 04) | 4 / 2 |
| nui #9 | SORT ×6 | 1 | 5 (02–06) | 6 / 0 |
| bau #10 | SORT · SORT · AB-row · SORT ×3 | 2 | 3 (02, 05, 06) | 5 / 1 |
- **Tổng: 38 lặp, 9 chủ đề thiếu dạng (1 chủ đề đủ: gn); SORT 53 bài (83%), AB 11 bài (17%)**. Bốn chủ đề thuần một dạng: sv, noi, ct, nui (27 bài). Mọi lặp là SORT=SORT, trừ `tt/06=tt/05` (AB-cycle). Dạng AB đã có `row` (ctd, cay, bau), `cycle` (gn, tt, lon), `axis` (gn): engine đủ, nên đổi một bài SORT sang AB là đổi `type:` Chơi + lời + ảnh thẻ của bài đó, không phải sửa app; nhưng bài phải có thứ tự, chu kỳ hay trục thật (sv, noi, ct, nui khó: phần lớn là phân loại).
- **Đề xuất dev:** nhận nợ `topic_play_*` ở SK-164 (cả hai mã là `warning`, không chặn phát hành); nếu Duy muốn đa dạng hơn thì mở ticket riêng cho Chơi, thứ tự dễ trước: `cay` (07 hay 05 có thể thành `row` hay `cycle` ra hoa→quả), `tt` (đã 2 AB), `lon`.

**4. `same_as`: quét toàn `content/images/` (`S164/chain.mjs`, đọc 4 375 con trỏ trong mọi file JSON ba nhóm tuổi)**
- **Con trỏ chết: 0.** Chuỗi (con trỏ trỏ vào một mục lại có `same_as`): **19**, 0 chuỗi trong lô E3.
- **Giải thích 16/15:** SK-163 A3 ghi "Discoverer 16" nhưng liệt kê `q1_mountain` 9 + `q3_island` 4 + `q1_white` 2 = 15. **Số đúng: `q1_mountain` có 10 con trỏ đi qua (không phải 9)**; con trỏ thứ 10 bị sót là `thoi-tiet-va-thien-tai/giong-sam-va-set` `q3.q3_peak`. 10 + 4 + 2 = **16 Discoverer**, cộng Explorer 2, Scientist 1 = **19**. Đích SK-164 "19 → 17" đúng.
- **Đủ 19 chuỗi** (nguồn → qua (mục trung gian, tự có `same_as`) → gốc). `DT` = `discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat`, `GS` = `discoverer/thoi-tiet-va-thien-tai/giong-sam-va-set`:
| # | Nhóm | Nguồn (bài : khoá) | Qua | Gốc |
|---|---|---|---|---|
| 1 | Discoverer | `be-mat-trai-dat/ben-trong-trai-dat` : `q3.q3_mountains` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 2 | Discoverer | `be-mat-trai-dat/cac-chau-luc-va-dai-duong` : `w2` | `DT` : `q3.q3_island` | `DT` : `tray.tray_island` |
| 3 | Discoverer | `be-mat-trai-dat/cac-chau-luc-va-dai-duong` : `q1.q1_islands` | `DT` : `q3.q3_island` | `DT` : `tray.tray_island` |
| 4 | Discoverer | `da-va-dat/lam-quen-voi-da` : `q1` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 5 | Discoverer | `dai-duong/day-bien-co-gi` : `w3` | `DT` : `q3.q3_island` | `DT` : `tray.tray_island` |
| 6 | Discoverer | `dai-duong/day-bien-co-gi` : `q3.q3_land` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 7 | Discoverer | `he-mat-troi/mat-trang-trang-tron-trang-khuyet` : `q2.q2_cloud` | `GS` : `q1.q1_white` | `GS` : `tray.tray_white_cloud` |
| 8 | Discoverer | `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` : `w2.w2_cloud` | `GS` : `q1.q1_white` | `GS` : `tray.tray_white_cloud` |
| 9 | Discoverer | `he-mat-troi/mat-troi-la-ngoi-sao-gan-ta-nhat` : `q5.q5_mountain` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 10 | Discoverer | `thoi-tiet-va-thien-tai/giong-sam-va-set` : `q3.q3_peak` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 11 | Discoverer | `thoi-tiet-va-thien-tai/lu-lut-va-han-han` : `w1.w1_mountain` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 12 | Discoverer | `thoi-tiet-va-thien-tai/mua-mua-bao` : `tray.tray_mountains` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 13 | Discoverer | `thoi-tiet-va-thien-tai/mua-mua-bao` : `q1.q1_mountain` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 14 | Discoverer | `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` : `w3.w3_island` | `DT` : `q3.q3_island` | `DT` : `tray.tray_island` |
| 15 | Discoverer | `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` : `w3.w3_mountain` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 16 | Discoverer | `thoi-tiet-va-thien-tai/sat-lo-dat-va-lu-quet` : `q4` | `DT` : `q1.q1_mountain` | `DT` : `tray.tray_mountain` |
| 17 | **Explorer** | `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho` : `tray.tray_starfish` | `goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` : `learn.explore.explore_spiny` | cùng bài : `q6` |
| 18 | **Explorer** | `thoi-tiet-va-cac-mua/mua-lai-ve` : `q5.q5_spring` | `thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` : `q5.q5_spring` | cùng bài : `q3.q3_buds` |
| 19 | Scientist | `he-mat-troi-va-trong-luc/sao-hoa-co-su-song-khong` : `w3.w3_earth_middle` | `mat-troi-o-giua` : `arrange.arrange_model` | `mat-troi-o-giua` : `learn.read.read_p2` |
- Hai chuỗi Explorer: #17 sửa thành `same_as: q6`, `lesson: goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`; #18 sửa thành `same_as: q3.q3_buds`, `lesson: thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`. Chỉ đổi hai file JSON của `sv/bao-ve-nhung-noi-song-nho` và `tt/mua-lai-ve`. Khoá trung gian `explore_spiny` (`oc-bach-tuoc`) và `q5.q5_spring` (`mua-xuan`) **giữ nguyên**: bài của chúng dùng chúng (cũng `sv/nhung-noi-song-nho-xiu` trỏ `q6` của `oc-bach-tuoc` trực tiếp, `tt/mua-thu-va-mua-dong` trỏ thẳng `q3.q3_buds`).

**5. Grep chỗ trỏ vào ba khối nợ (ai mượn khoá ảnh hay `recall_from`)** (`S164/refs.mjs`: `same_as` + `lesson`, brief "Dùng lại hình … ở bài …", `recall_from.lesson`, mọi `.md` và `.json` trong `content/`, bỏ `.build`, `.audio`)
- **`cay/07` q3, q5, ý chính 3: 0 người mượn.** Không `same_as`, brief "Dùng lại", `recall_from` hay bảng "Hình dùng chung" nào ngoài chính bài và JSON của nó trỏ tới slug `hoa-nhieu-mau-nhieu-hinh`. Nên dựng lại q3, q5, đổi hay bỏ khoá ảnh của hai câu và ô được ý chính 3 ghép đều không ảnh hưởng bài khác; **riêng `recall_from` của chính bài (`w1` → `cay/la-cay-nhieu-hinh-nhieu-co`, `w2` → `cay/cay-to-re-than-canh-la`, `w3` → `tt/mua-xuan-va-mua-he`) là chiều đi ra, không đụng.** Ảnh hiện có: `q3` (hình câu) ảnh riêng Wikimedia (Vannes 2011, giàn hoa giấy, CC BY 3.0, crop top 0,41); `q5` (hình câu) `same_as` `gn/dong-vat-co-vu` `q6` (hàng rào tre, CC BY 3.0); `q5.q5_roots`, `q5.q5_fruit` ảnh riêng; `q5.q5_leaves` `same_as` `sv/dang-song-da-chet-chua-tung-song` `vocab.leaf`. **Lệch brief ↔ JSON (nhẹ):** brief `q3` ghi "Dùng lại `q1_flowers` ở `sv/bao-ve-nhung-noi-song-nho`" mà JSON `q3` là ảnh riêng; brief `q5` ghi "Dùng lại `w1` ở `gn/con-vat-nuoi-trong-nha`" mà JSON `q5` `same_as` `gn/dong-vat-co-vu` `q6` (cùng một file hàng rào tre; `q6` là bản crop 4:3 tách khỏi `w1`). Designer sửa brief khi đổi.
- **`tt/06` `option_and_card` coat, T-shirt: 0 người mượn khoá của `tt/06`; chiều ngược lại `tt/06` mượn của `tt/01`:** `q1.q1_coat` → `tt/01` `q1.q1_coat`; `q4.q4_coat` → `tt/01` `learn.explore.explore_cold`; `q1.q1_tshirt` → `tt/01` `q1.q1_tshirt`; `q4.q4_tshirt` → `tt/01` `tray.tray_tshirt`. Các bài khác dùng áo khoác (`tt/02` `q4.q4_coat`, `tt/03`, `tt/05` `muoi-hai-thang.json:68`, `:226`) trỏ về `tt/01`, không trỏ `tt/06`. Vì vậy đổi hai khoá thành ảnh dọc mới hay thẻ `tray_scarf`, `tray_wool_hat` chỉ đụng `mua-lai-ve.json` (và `tt/06:351`, `:372`); **chưa kiểm hai khoá `tray_scarf`, `tray_wool_hat` đã có ở bài nào** (designer grep). Duy nhất `bau/06` mượn một khoá khác của `tt/06`: `tray.tray_star_lantern` → `mua-lai-ve` `reward.star_lantern_card`: giữ nguyên khoá này.
- **`ct/05` thẻ "Red light" (`tray.tray_red_light`, giỏ Danger): 0 người mượn.** Chỉ `_topic.md:528`, `:792` (bảng Hình dùng chung của chính chủ đề) nhắc. Thẻ hiện `same_as` Discoverer `nao-bo-va-giac-quan/giac-quan-gui-tin-ve-nao` `q3` (đèn giao thông đỏ, ghi `q3_red`). Khoá khác của `ct/05` có người mượn, đừng đổi: `ct/06` mượn `tray_burnt` (`06:48` `recall_from.lesson`, brief `:52`, `:345`) và `explore_bread` (`06:401`; `nem-va-so.json:71`, `:111`, `:215`, `:514`); `bau/06` mượn `q1_rainbow` (`06:394`, nhắc `:643`). `recall_from` vào `ct/05` chỉ từ `ct/06` (`06:48`).
- `recall_from` vào `cay/07`: 0; vào `tt/06`: 0 (chỉ `bau/06` trích `tt/06` ở `:643` và `tray_star_lantern`).

**6. Kết luận cho pm**
- Số trước khớp mọi mốc tiêu chí: `key_point_picture` 7, `option_and_card` 2, lệch khung 24 (toàn `noi`, toàn thẻ `vocab` vuông), `same_as` Explorer 2 trong 19 (Discoverer 16 là số đúng), `places_in_lesson` 144 (mốc "không tăng", `tt/02` cần −1), K14 chỉ `ct/03` vượt.
- `topic_play_*`: 38 lặp, 9 chủ đề thiếu dạng; đề xuất nhận nợ (mục 3), mở ticket riêng nếu Duy muốn đổi Chơi.
- Ba khối nợ (`cay/07`, `tt/06` coat/T-shirt, `ct/05` Red light) không có người mượn khoá nên sửa tại chỗ an toàn; chỉ cần giữ khoá `tray_burnt`, `explore_bread`, `q1_rainbow`, `reward.star_lantern_card`.
- Dev không có dòng `content/` cần sửa ở bước 0 (chưa có `ids` mới).

### ios-dev đọc + đề xuất (11/12)
Chỉ đọc code và ảnh `sk161.xcresult`, `sk162.xcresult` (xuất bằng `xcresulttool export attachments`); không build, không simulator, chưa sửa code.

**1. Lời mascot màn giỏ bị cắt (`OneBasketSortStep`, Explorer `one_group_at_a_time`)**

Nguyên nhân (đo trên ảnh `sk161-play-gn6`, `sk162-play-noi6`, iPhone 16):
- Hàng lời có **chiều cao cố định** `OneBasketLayout.messageRow` (`PlaySort.swift` `of(height:…)`: 122, co còn 108 khi trang chật; iPhone 16 trang ~740 nên đang là **108**, bong bóng trong ảnh cao ~106 pt). `OneBasketSortStep.swift:306` `.frame(height: layout.messageRow)`.
- Trong bong bóng (`bubbleLines`, `:323–340`): dòng EN có thẻ tên giỏ đứng đầu (`firstLine`, Phudu 900 18) nên "PLANT-EATER Tap the pictures for this basket." chiếm đủ **3 dòng × 22 = 66 pt**, và có `.layoutPriority(1)`; còn lại cho VI chỉ ~108 − 20 (đệm) − 66 − 2 = **20 pt = 1 dòng** 18,5. Dòng VI "Ăn thực vật. Em chạm vào những hình hợp với giỏ này nhé." cần 2 dòng ở bề rộng chữ ~215 pt (bong bóng 259 − đệm 14 + 30), SwiftUI co tới `minimumScaleFactor 0.85` vẫn không đủ nên cắt "…". `lineLimit(3)` không phải thủ phạm; khung cố định mới là.
- Không riêng hai bài: 56 bài Explorer `sort_into_groups` trong gói, nhiều nhãn dài hơn ("Caterpillar food", "Becomes a butterfly / Sẽ thành bướm", "Fed by people / Được người cho ăn", "In dry leaves / Trong đống lá khô", "Not an insect / Không phải côn trùng"). Lời `feedback` sai, `group_done`, `messages.done` cũng đi qua cùng khung.

Đề xuất A (chọn): **hàng lời cao theo dòng dài nhất của màn, giỏ mở nhường chỗ** (đúng mẫu SK-116 S7 đã có ở `ArrangeStep`: `possibleLines` + `MeasuredRow` + `messageNeed` chỉ tăng).
- `OneBasketSortStep`: liệt kê mọi lời bong bóng có thể hiện ở màn (`pick_group` kèm tên từng giỏ, tên từng thẻ, `feedback` từng thẻ, `group_done`, `messages.done`, hai dòng gợi ý), dựng ẩn mỗi lời bằng chính view bong bóng (cùng token chữ `OneBasketMetrics.firstLine`/`secondLine`/`chip`, cùng bề rộng, `fixedSize(vertical:)`), lấy cao nhất làm `messageNeed`. Hàng lời cao `max(least, messageNeed)` cho **cả màn** nên không nhảy khi đổi lời; đo xong trong lượt layout đầu, trước `reveal`, không thêm chuyển động nào (Reduce Motion không đổi gì).
- `OneBasketLayout.of(height:itemCount:isRegular:messageNeed:)` (và `ipad(…, messageNeed:)`): thứ tự co giữ như designer §6 (ô kệ 120 → 104 trước, rồi hàng lời nhưng **không dưới `messageNeed`**, rồi giỏ). Số ước iPhone 16, 4 thẻ: lời cần ~125 (EN 66 + 2 + VI 2 × 18,5 + 20) thay 108 → sân khấu 304 → ~287, giỏ mở 282 → ~265 pt cao (sàn `openLeast` 200 còn xa); VI 3 dòng (~144) vẫn ~246. iPad hàng 122 không co, chỉ tăng nếu cần.
- Giữ `lineLimit(3)` mỗi ngôn ngữ (đủ cho mọi nhãn hiện có ở 16e/16), giữ `minimumScaleFactor 0.85` chỉ làm đệm Dynamic Type; chữ đúng token, không co dưới token.

Đề xuất B (dự phòng, cần designer + content-editor gật): **tách nhãn khỏi lời VI** — dòng VI bỏ "Ăn thực vật." đứng đầu (tên VI đã in to trên giỏ), chỉ còn "Em chạm vào những hình hợp với giỏ này nhé." (2 dòng, vừa 108). Không chọn vì: chữ in lệch lời đọc (giọng vẫn đọc tên giỏ VI trước), và không bảo đảm cho `feedback` dài hay nhãn dài về sau. (Không đề xuất hạ cỡ chữ VI dưới token hay `minimumScaleFactor` thấp hơn: bé 5–7 tuổi đọc 14 pt đã là sàn.) → designer: A làm giỏ mở thấp ~17–35 pt trên iPhone, có ổn với canvas `Explorer-Play-OneBasket` không?

Test chứng minh "không cắt" (một lượt iPhone 16):
- Unit `OneBasketSessionTests`: thêm ca `messageRowFitsItsLongestLine` — `of(height: 740, itemCount: 4|6, messageNeed: 126|144)` → `messageRow == need`, tổng chiều cao ≤ trang, `open.height ≥ openLeast`, tỉ lệ giỏ giữ; `need` 100 → số như cũ (không hồi quy `layoutFitsThePage`); iPad `max(122, need)`, không co ô.
- Unit mới `OneBasketBubbleFitTests` (LessonPlayerTests, gói nhúng, font đóng gói qua `BundledFonts` như `WordFitLayoutTests`): mọi bài Explorer `sort_into_groups` × mọi lời có thể hiện × `both` và `vi_first`, đo bong bóng bằng `UIHostingController.sizeThatFits` ở bề rộng chữ của iPhone 16e, iPhone 16, Slide Over 320: (a) mỗi ngôn ngữ ≤ 3 dòng ở 1,0 hoặc vừa ở 0,85 (`fit85`, tiêu chí pm 05/12 SK-116), (b) `OneBasketLayout` với `messageNeed` đó cho `messageRow ≥ need` và giỏ ≥ `openLeast`. In bảng bài nào cần hàng > 122.
- DEBUG probe (`-SKPlayProbe YES`): marker `lesson.play.message.first` / `.second` giá trị `whole|cut;fit85=…;shown=…;needs=…`, đo trên **Text thật** đang vẽ (chiều cao được cấp so với `fixedSize` không giới hạn dòng), độc lập với phép đo dùng để đặt hàng. `ExplorerBatch.openPlay` khẳng định `fit85=whole` cho mọi bài giỏ → ba lượt quét `SK161`/`SK162`/`SK163` (đã mở 56 bài giỏ ở Chơi) tự quét, không thêm lần mở app.
- UI `SK164…testLongBasketNamesVI`: mở `gn/06` (`con-vat-an-gi`) và `noi/06` (`dong-co-xavan`) ở Chơi, hồ sơ test mặc định `both`, khẳng định hai marker `whole`, chụp `sk164-play-gn6-vi`, `sk164-play-noi6-vi` cho tester xem; thêm một ảnh `vi_first` của `gn/06`.

**2. `SK071RealLessonUITests.testShotsLesson2And5`**
Test cứng `dong-vat-co-vu` (02), `co-the-cac-con-vat` (05); hai bài nay `arrange_board` nên `Sort(other)` fail ở `XCTAssertEqual(play["type"], "sort_into_groups")`. Mục đích gốc: ảnh màn giỏ bước 1 (`-SKPlayMode all_at_once`) và khung phóng to ở bài thật khác bài 01. Đề xuất: **chọn bài từ gói** như `testLessonsWithoutPlayGoFromLearnToQuiz` đã làm — hai bài `sort_into_groups` đầu tiên của `goi-ten-va-nhom-dong-vat` khác bài 01 (gói hiện tại: `chim-va-bo-sat` 03, `con-vat-an-gi` 06), tên ảnh theo slug `sk071r-20-<slug>-baskets`, `-21-<slug>-zoom`; đổi tên hàm thành `testShotsTwoMoreBasketLessons` và sửa chú thích đầu file (pm sửa tên ở tiêu chí App nếu nhận). Không đổi sang `arrange_board`: bảng đã có `SK116ArrangeLabelsUITests.testEveryExplorerBoard` và ba lượt quét SK161–163.

**3. SK-121: đo `.app` và kiểm `GET`**
- Kích thước (cùng cách SK-120): sau `xcodebuild build -derivedDataPath apps/ios/build/DerivedData` (Debug, `generic/platform=iOS Simulator`), đo `apps/ios/build/DerivedData/Build/Products/Debug-iphonesimulator/ScienceKids.app`: `du -sh` (MiB, số so với SK-120 là 657 MiB), tổng byte file `find <app> -type f -print0 | xargs -0 stat -f%z | awk '{s+=$1} END {print s}'` (SK-120: 577.976.788 B), và `du -sh <app>/pack`. Ghi kèm hash gói nhúng (`embed-content-pack.sh` in ra).
- `GET` tĩnh, đọc code: `ContentKit/TopicDownloader.swift` — mọi file qua `get(_:)` (`:268–271`): `URLRequest(url: baseURL.appendingPathComponent(path))`, `httpMethod = "GET"`, không query, không `setValue` header nào; session `makeSession()` (`:103–112`) là `.ephemeral`, không cookie, không URL cache, không credential store. Manifest qua `ManifestFetcher.fetch` (`:358–364`): `GET` + chỉ `If-None-Match`/`If-Modified-Since` (giá trị server trả cho chính manifest, không định danh; đã ghi ở SK-124 Quyết định). `baseURL` lấy từ `SKContentBaseURL` (Info.plist ← xcconfig) hay `-SKContentBaseURL` Debug (`AppModel.swift:370`); không ghép id hồ sơ, máy hay trẻ vào đâu. User-Agent là mặc định hệ thống (tên app/bản build/CFNetwork/Darwin), không IDFA hay id thiết bị.
- Test có sẵn: `ContentKitTests/TopicDownloaderTests.requestsAreBareGets` (`:191–203`): mọi yêu cầu `GET`, `query == nil`, đường dẫn dưới `/content/`, header ⊆ {accept, accept-encoding, accept-language, user-agent}. **Lỗ:** chỉ phủ `download`, không phủ `ManifestFetcher.fetch`. Đề xuất thêm ca `manifestRequestIsBareConditionalGet` (header ⊆ tập trên + `if-none-match`, `if-modified-since`) chạy trong lượt unit.
- Log thật (tuỳ pm, cùng lượt): `SK124DownloadUITests.testDownloadThenOpen` với server cục bộ (`content/.build/r2-dryrun`, cổng 8765, `TEST_RUNNER_SK124_SERVER`); `python3 -m http.server` in mỗi dòng `"GET /path HTTP/1.1"`, đủ để `grep -v '"GET /[^?]* HTTP'` = 0 dòng. Muốn thấy header thì thay bằng handler nhỏ để ở scratchpad (in method, path, header) — không đưa vào repo. Ghi số dòng log, số dòng không phải `GET`, số dòng có `?`, tập header gặp.

Câu hỏi: → designer (đề xuất A: giỏ mở thấp đi trên iPhone khi lời dài); → pm (chốt A hay B; đổi tên `testShotsLesson2And5`; có chạy `testDownloadThenOpen` + server cục bộ trong lượt iPhone 16 không).

### designer đọc + ứng viên (11/12)
Nháp AI, chưa sửa JSON nào. Đã mở ảnh hiện tại và ứng viên bằng mắt (bản thu nhỏ từ Commons); chưa tải bản gốc, chưa mở lại trang gốc từng ứng viên (làm ở vòng 1 khi chọn). Giấy phép lọc chỉ CC0, PD, CC BY (bỏ mọi SA, NC). URL dạng `https://commons.wikimedia.org/wiki/File:<tên>`.

| Khoá (`file`: khoá) | Ảnh hiện tại | Ứng viên (tệp · tác giả · giấy phép) | `alt` đề xuất (EN · VI) | Chữ bé nghe tả ảnh cũ |
| --- | --- | --- | --- | --- |
| `tt/06` `q4.q4_coat` (`mua-lai-ve.json`, nay `same_as` `explore_cold`) | `Anorak01.jpg`, áo phao đỏ trên móc, PD (sand); `q1_coat` crop 5:2 cùng nguồn nên `option_and_card` | **1.** `Studio_Shots_for_HangSavvy_(3535062839).jpg` · THOR · CC BY 2.0 · 1087×1643 dọc: áo khoác da đen khoá kéo, bo len đen, treo móc, nền trắng, không người, không chữ ở áo. **Yếu:** là áo da, không phải "áo dày mùa lạnh"; cổ móc thuộc hãng HangSavvy, phải kiểm logo trên bản gốc và crop bỏ (mục `q4_long_sleeve` cũ cùng loạt đã phải crop). Chưa có ứng viên thứ hai (áo phao, áo len dày trên móc: ~10 truy vấn, kết quả toàn người mặc hay trong tủ đông đồ) | A dark jacket on a hanger · Chiếc áo khoác đen treo trên móc | alt cũ "A thick coat" (không tả màu) → không chữ nào tả sai; câu q1 "A thick coat for cold days" thuộc `q1_coat`, không đổi. **Q cân nhắc** nhãn "coat" vẫn đúng |
| `tt/06` `q4.q4_tshirt` | `tray_tshirt` (`Ringflash Tshirt Blank Template`, THOR, CC BY 2.0); `q1_tshirt` cùng nguồn | **Chưa có ảnh dọc áo cộc tay đạt.** Đã xem: `T-shirt_mocup.jpg` (CC0) là hai áo xếp lớp trên bàn kèm giày người, loại; `T-shirt.png` (CC0) là nét vẽ đen; còn lại toàn người mặc, áo in chữ, mockup phẳng. **Đề xuất (chọn một, pm/Q gật):** (a) một hình **giấy cắt style E** (áo cộc tay trắng ngà trên móc, SVG→WebP, 3 lớp, bóng `paperE`), dọc, cho `q4_tshirt`; (b) vòng 1 tìm thêm ở mục `Category:T-shirts` (chưa duyệt hết). **Không khuyên đổi sang `tray_scarf`, `tray_wool_hat`:** `tray_scarf` đã ở `q1` và kệ Chơi bài 1 (lại `option_and_card`), `tray_wool_hat` **không có khoá** trong gói, và khăn không nằm trên trục dày→mỏng của q4 (coat, áo tay dài, áo cộc tay). Ghi: (a) làm một thẻ giấy cắt cạnh hai thẻ ảnh chụp là lệch kiểu; nếu pm không thích thì (b) hoặc nhận lại `option_and_card` còn 1 chỗ | A short-sleeved T-shirt on a hanger · Chiếc áo cộc tay treo trên móc | alt cũ "A short-sleeved T-shirt" vẫn đúng với cả hai hướng; không chữ nào tả ảnh cũ (nền xám, móc dây) |
| `noi/05` `q4.q4_deep` (`bien-va-dai-duong.json`) | `Marinesnow-splash.jpg`, tuyết biển, NOAA PD, crop `0.2/0/0.5625/1`: hạt trắng trôi trong nước xanh, dễ đọc là tuyết hay sao | **1 (khuyên).** `Peniagone.jpg` · NOAA Ocean Exploration · PD · 4256×2832: con hải sâm trong suốt cam nhạt trên nền đen hoàn toàn, rất "tối", không máy móc, không chữ. **2.** `Bathysaurus_mollis.jpg` · NOAA/MBARI · PD · 2048×1536: con cá thằn lằn biển sâu trên đáy bùn ở 2 375 m, thật hơn nhưng nền xám xanh sáng, kém "tối" | A pale sea animal in the dark deep sea · Một con vật biển sâu nhạt màu trong bóng tối | `alt` cũ "Dark water deep under the sea"/"Làn nước tối sâu dưới biển"; chữ nghe `explanation_correct` "The water gets deeper and darker" khớp ảnh 1 (nền đen). **P:** brief cũ ghi "không có sinh vật", đổi thành "có một con vật biển sâu, nền tối"; ảnh khác với sứa `explore_deep`, bạch tuộc `tray_deep`, hai ảnh trùng nguồn 0 |
| `tt/02` `tray.tray_sun` (`mua-xuan-va-mua-he.json`, nay `same_as` `explore_sunny`) | `The_sun_shines_back_from_the_blue_skies.jpg` (Philsacor, CC0), trùng `explore_sunny` ở bài 1 | **1.** `Glare_of_the_sun_(Unsplash).jpg` · Clau Canabes · CC0 · 3000×4000: Mặt Trời chói ở góc phải trên, nhìn lên qua hàng cọ cao, trời xanh gắt. Crop vuông `{"left":0.25,"top":0,"width":0.75,"height":0.5625}` (giữ vầng sáng góc phải, hai ngọn cọ). **Yếu:** Mặt Trời ở góc nhỏ, nặng "cọ" hơn "nóng"; chưa có ứng viên thứ hai tốt hơn (tìm "scorching sun", "midday sun", "heat haze": toàn ảnh thiên văn hay sách cũ). Nếu pm thấy ảnh 1 yếu thì nhận lại `explore_sunny` (`places_in_lesson` +1 từ E2) có lý do | The bright sun shining between tall palm trees · Mặt Trời chói sáng giữa những hàng cọ cao | `alt` cũ "The bright sun in the sky" vẫn đúng; `feedback` "Think of the hottest days." không tả ảnh |
| `ct/05` `tray.tray_red_light` (`nhin-ngui-va-nghe.json`, thẻ giỏ Danger) | đèn giao thông đỏ (`q3` bài `giac-quan-gui-tin-ve-nao`) | Theo Q đề xuất thẻ "Lightning" (chờ pm): **1.** `Lightning_Ground_Storm_(Unsplash).jpg` · Brandon Morgan · CC0 · 2088×3152: một tia chớp trắng xanh lớn trên mây tối, không người, không chữ, đã xem. Crop vuông `{"left":0,"top":0.25,"width":1,"height":0.6625}`. **Nếu Q đổi ý sang "dấu hiệu nguy hiểm thấy bằng mắt" của con vật:** ong vằn `Eastern_yellowjacket_(29054108421).jpg` · Melissa McMasters · CC BY 2.0 · 2465×1644 (ong vàng đen trên lá xanh, rõ sọc); hoặc kỳ giông lửa `A_fire_salamander_(Salamandra_salamandra).jpg` · Vasyl Krasnoshtan · CC BY 4.0 · 3668×2429 (đen vàng, nền xám). **Không dùng ếch phi tiêu:** đã ở `noi/03`, `noi/04` (`Dendrobates leucomelas`) | Lightning: A bright lightning bolt in a dark sky · Một tia chớp sáng trong bầu trời tối. Ong: A black and yellow wasp on a leaf · Con ong vàng đen trên chiếc lá | `alt` cũ "A red traffic light"; chữ nghe `feedback` "What does this light tell you?" tả ảnh cũ (đèn): **Q phải đổi** cùng nhãn (đã nằm trong kế hoạch Q). `ct/05:199` `examples.3` đèn đỏ là ví dụ app không đọc, Q lo |
| `bau/04` `q5.q5_ball` (`mat-trang-doi-hinh.json`) | `A_cherry_utility_ball_in_a_field.jpg` (David Morris, CC BY 2.0), crop 5:2 `top 0.44`. Đã mở: bóng cao su đỏ trên cỏ có hoa dại, **hình in sọ-xương chéo vàng ở sườn bóng** (không phải "hình nhỏ") và sân chơi mờ phía sau | **Không tìm được** bóng trơn một màu trên cỏ, không người, không chó (~10 truy vấn: kết quả là chó với bóng, sách cũ, bóng đá có logo). Không crop bỏ được hình in (nằm giữa bóng). **Đề xuất:** vòng 1 thử thêm ở `Category:Balls` và Flickr CC BY; nếu không có, **thay bằng một vật tròn khác nằm trên đất, ban ngày**, hoặc pm nhận lại có lý do ("hình in nhỏ, không chữ, không logo hãng") nhưng tôi khuyên thay vì hình in nhìn là mặt sọ cho bé 5–7 tuổi | A red ball on green grass · Quả bóng đỏ trên bãi cỏ xanh | `alt` và `feedback` "A ball rolls on the ground." không nhắc hình in; không đổi nếu tìm được bóng đỏ khác |
| `lon/01` `q4.q4_old` (`vat-song-nao-cung-co-vong-doi.json`) | `43_Old_dog_-_senior_labrador_dog_with_collar_resting_on_sidewalk.jpg` (Tupungato, CC BY 3.0), crop `0/0.125/1/0.75` | **Giữ ảnh.** Đã mở: vòng cổ **có**, một dải xanh đen sau tai, nằm trong crop; mõm nhạt màu, mắt xệ; chó nằm bình thản trên vỉa hè | giữ "A dog with a grey face" · "Chú chó có mõm bạc". Đề xuất bổ sung (không bắt buộc): "An old dog resting on the ground · Chú chó già nằm nghỉ trên đất" | Chữ nghe cũ ("Look at the fur around the mouth.", "Old dogs have grey fur.") đúng với ảnh; ảnh không có chữ nào tả vòng cổ. **Lưu ý cho tester:** mõm bạc thấy nhẹ ở bản thu nhỏ (lông nhạt, không xám rõ); nếu tester thấy chưa đủ "bạc" thì ghi, nhưng không có ứng viên mới |

**Lệch khung `noi-song-tren-trai-dat` 24 (thẻ `vocab.*` vuông trong khung 2:1)**
- Cả 24 là `vocab.*` ảnh vuông 1:1; khung Explorer 2:1, ngưỡng `max_factors.vocab` 1,6 (`image-slots.json`). Chỉ **2** có mục riêng để cắt tại chỗ (`vocab.ice` `bac-cuc.json`, `vocab.ocean` `bien-va-dai-duong.json`); **22** là `same_as` về ảnh dùng chung (`explore_*`, `tray_*`, `learn.explore.*`) mà Học (4:3 hoặc vuông) và giỏ Chơi cũng dùng.
- **Không** đặt `crop` 2:1 vào ảnh dùng chung: đó là đổi mọi chỗ dùng (máy cũng ghi vậy), ô Học và thẻ Chơi sẽ mất nửa ảnh. **Cách làm (khuyên):** mỗi `vocab.*` có `same_as` đổi thành **mục riêng**: chép `source`, `source_url`, `file_url`, `title`, `author`, `license` từ ảnh gốc (cùng giấy phép, cùng credit) và thêm `crop` 2:1 riêng; ghi `note` "chép từ <khoá gốc>, crop 2:1 cho thẻ từ". Cùng mẫu `vocab.sunflower` ở `cay/*` (SK-163, crop 2:1 sẵn). Không đổi số chỗ dùng ảnh theo nguồn (máy đếm theo nguồn: `places_in_lesson` không đổi, kiểm bằng `images check` sau khi chép).
- Gợi ý crop của máy là cắt giữa; **chủ thể không luôn ở giữa** (ví dụ `vocab.huddle` gợi ý `left 0.4 top 0.4` nghiêng góc). Mỗi crop mở bằng mắt trên ảnh đã tải trước khi ghi: designer làm ở vòng 1 cả 24 dòng, ghi từng dòng "chủ thể trọn khung: có/không" vào ghi chú ảnh. Dòng nào chủ thể không vừa 2:1 (con vật dọc, như `vocab.hornbill`, `vocab.crane`, `vocab.sloth` có thể) thì **giữ lệch ×2 và ghi lý do từng dòng** thay vì cắt mất đầu hay chân (tiêu chí cho phép), hoặc đổi sang ảnh ngang khác của cùng loài.
- Ba thẻ cùng dùng một ảnh băng: `vocab.arctic`, `vocab.ice` (`bac-cuc`) và `vocab.cold` (`noi/08`, `explore_ice`). Ba crop 2:1 khác nhau của một ảnh vẫn nhìn như một ảnh; đề xuất đổi một trong ba (`vocab.cold`) sang ảnh khác ở vòng 1 nếu tìm được ảnh băng ngang khác (CC0/PD/CC BY).
- Riêng `vocab.deep_sea` (`explore_deep`, sứa) và `vocab.ocean`: sửa chung trong cùng lượt với `q4_deep`; không đổi ảnh sứa.

**Hai chuỗi `same_as` Explorer (gốc để trỏ thẳng)**
- `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho.json` `tray.tray_starfish`: hiện `same_as: explore_spiny` → (`oc-bach-tuoc-va-con-vat-bien`) `learn.explore.explore_spiny` `same_as: q6` → gốc `q6` (Z3lvs, CC0, `Orange sea star on a rock…`, crop trang Học 0.1034/0.0743/0.7031/0.7913, gần 4:3). **Khác dev (`q6`):** tôi đề xuất trỏ **`same_as: tray.tray_starfish`, `lesson: goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien`**, vì thẻ bảo-vệ-nơi-sống là thẻ vuông và gốc `tray.tray_starfish` là mục có nguồn thật với crop 1:1 (0.3093/0.2513/0.2915/0.4374) cho khung thẻ; `q6` là crop trang Học 4:3, trỏ về đó thẻ vuông lại lệch khung (đúng bài học "thẻ trỏ thẻ, trang trỏ trang" của `mua-lai-ve.json`). Kiểm lại bằng `images check` sau khi sửa.
- `thoi-tiet-va-cac-mua/mua-lai-ve.json` `q5.q5_spring`: hiện `same_as: q5.q5_spring` (bài `mua-xuan-va-mua-he`) → mục đó `same_as: q3.q3_buds` → gốc **`q3.q3_buds`** của `mua-xuan-va-mua-he` (`New Spring Leaf Bud`, Pink Sherbet Photography, CC BY 2.0, crop 5:2 `0/0.4/1/0.2667`). Sửa thành `same_as: q3.q3_buds`, `lesson: thoi-tiet-va-cac-mua/mua-xuan-va-mua-he` (đúng với dev). Khung cùng 5:2 nên không cần crop mới.

**Việc còn lại cho vòng 1, chưa làm hôm nay:** các ảnh của R (`cay/07` hoa giấy nhiều màu 4 khoá, bó rau muống `cay/05` q2, ảnh ô/lựa chọn ý chính 3 mới) chờ pm chốt phương án R; chưa tìm. Đề xuất cho ios-dev: A (hàng lời cao theo dòng dài nhất, giỏ mở thấp đi) designer **không phản đối**, miễn ô kệ giữ chạm ≥ 72 và thứ tự co theo §6 SK-043 như ios-dev đã ghi; không thêm chữ nhỏ hơn để lấy chỗ.

**Chờ pm chốt (designer):** (1) `q4_tshirt`: giấy cắt style E hay tìm tiếp ảnh chụp; (2) `q4_coat` dùng áo da HangSavvy hay chờ ảnh khác; (3) `tray_sun`: ảnh cọ CC0 hay nhận lại `explore_sunny`; (4) `q5_ball`: tìm tiếp hay đổi vật hay nhận lại; (5) ba thẻ băng `bac-cuc`/`noi/08` và 22 dòng `vocab.*` chép mục riêng + crop.

### phiên chính chốt bước 0 (11/12, thay pm)
Đọc: P, Q, R đọc + kế hoạch; dev số trước; ios-dev đọc + đề xuất; designer đọc + ứng viên.

**`topic_play_*`:** nhận nợ (cảnh báo; 83% bài giỏ, 9/10 chủ đề < 3 dạng). Không đổi dạng Chơi ở ticket này; pm ghi vào A5 một dòng "đa dạng dạng Chơi Explorer (ưu tiên `cay`, `tt`, `lon`)" làm ticket riêng.

**P (#1, #4):** đồng ý cả bốn đề xuất. `gn/01` fact "Doucs and egrets find their own food."; `gn/04` fact ô Fish "A dolphin comes up to breathe air." (bỏ ý mí mắt, nhận); `noi/04` tách ý chính 1, 2 theo ô Mangrove, Swamp (sửa `_topic.md` cùng vòng); `noi/05` ô Deep sea **phương án A** ("The deep sea is dark and cold."); `noi/_topic.md` dọn `herd` ở `:319`, `:378`, `:621`. Brief `noi/05` `q4_deep` theo ảnh mới (Peniagone).

**Q (#5, #6):** đồng ý: `ct/03:30` → "Your heart pumps blood."; **nhận lại** `ct/03:32` và `ct/05:30` (lý do Q ghi; `same_best_group` cần app ép ghép — ngoài ticket); thẻ "Red light" → "Lightning" · "Tia chớp" (khoá `tray_lightning`, bump khối nếu khối có `version`; ảnh CC0 designer đã xem); `ct/01:192` → "Your hair is like a cat's fur." kèm `[CẦN KIỂM]`; `ct/06` phở → súp/canh (3 chỗ + alt); `tt/05` `festival` → `cold`; TEMPLATE tiêu đề; `_topic.md` #5, #6 đồng bộ (cả `ct/06`); rút câu chính ô See `ct/05` ("Your eyes see colour and shape."). `tt/06` không đổi thẻ.

**R (#7–#10):** `cay/01` fact hạt mít: đồng ý. `cay/05`: theo khuyến nghị R (fact rau muống + `[CẦN KIỂM]`, q2 dựng lại "We eat water spinach stems and leaves.", bump). `cay/07` **phương án 1** (ý 3 "Petals are bright and soft."; q3, q5 như R tả; bump; ô Colours fact "Bougainvillea climbs over walls and gates."; ảnh hoa giấy nhiều màu). `lon/03:192` **nhận lại** (q5 dựa vào câu này; tester SK-163 đã nhận; rùa có hình ở giỏ Chơi). `nui/05:175`, `nui/06:154` hai `fact` an toàn: **nhận lại**, giữ theo SK-061 quyết định 3 và Quyết định 22, 29, 46 (như `ct/05` phần an toàn pm 26/11); không đổi `noi/04` ô River. `nui/06` q5 lặp q1: đổi sang ô **không** dùng bởi q1, q2 (vd. ô thạch nhũ — `stalactite` có hình), lựa chọn phân biệt bằng hình, bump; R chọn. `nui/_topic.md` câu giải nghĩa luật bờ biển: đồng ý. `bau/04` `q5_ball`: đổi vật tròn ban ngày khác (vd. quả cam trên bàn/cỏ), R sửa chữ, designer tìm ảnh CC0/PD/CC BY không in hình.

**Designer:** `q4_deep` Peniagone (PD); thẻ tia chớp (CC0); `tt/02` `tray_sun` **nhận lại** `explore_sunny` (ứng viên yếu); `tt/06` `option_and_card` coat/T-shirt **nhận lại** (không có ảnh dọc CC đạt; trộn ảnh chụp với giấy cắt trong một câu xếp thứ tự không ổn) — lý do từng dòng; lệch khung `noi` 24: duyệt chép mục riêng + crop 2:1, mở từng crop, dòng không vừa giữ lệch kèm lý do; đổi một trong ba ảnh băng `vocab.arctic`/`ice`/`cold`; `tray_starfish` trỏ gốc theo designer (kiểm gốc không phải `same_as`), `q5_spring` → `q3.q3_buds`; ảnh R (`cay/07` hoa giấy nhiều màu ×4 khoá, `cay/05` rau muống, `nui/06` q5, `bau/04` vật tròn). `lon/01` `q4_old` giữ.

**ios-dev:** **đề xuất A** (hàng lời cao theo câu dài nhất của màn, chốt một lần, không chuyển động mới; designer đồng ý, ô kệ chạm ≥ 72); test `OneBasketBubbleFitTests` + probe DEBUG + UI test SK164 hai giỏ nhãn dài bật VI; `testShotsLesson2And5` → `testShotsTwoMoreBasketLessons` (chọn bài giỏ từ gói; pm sửa tên ở tiêu chí khi nghiệm thu); thêm ca `manifestRequestIsBareConditionalGet`; lượt iPhone 16 chạy kèm `SK124DownloadUITests.testDownloadThenOpen` với `python3 -m http.server` cục bộ nếu không thêm quá 10 phút (handler header ở scratchpad, không vào repo). Code ngay, **không xcodebuild** khi dev chạy pipeline; build/test chỉ ở lượt tester.

**Kế:** P, Q, R vòng 1 ∥ designer vòng 1 ∥ ios-dev code → dev A1 → tester vòng 1.

### content-editor P vòng 1 (11/12)
Nháp AI, chưa chạy máy. Không bump khối nào (mọi đổi chỉ là lời ô Học, hint, ý chính; dòng `> version giữ 1 (SK-164)` đã ghi ở `gn/01` q5, `gn/04` q6, `noi/05`). `id:` giữ.

| `file:dòng` (sau sửa) | Trước → sau | Chữ bé nghe đổi (cần TTS) |
| --- | --- | --- |
| `gn/01:216-217` ô Wild animals `fact` | "A douc finds all its food by itself." · "Voọc tự tìm lấy mọi thức ăn của mình." → "Doucs and egrets find their own food." · "Voọc và cò tự tìm lấy thức ăn." | EN + VI (2 clip). Dòng `> dựa trên` q5 (`gn/01:~500`) đổi trỏ `fact` mới |
| `gn/04:147-148` ô Fish `fact` | "Most fish have no eyelids to close." → "A dolphin comes up to breathe air." · "Phần lớn loài cá không có mí mắt để nhắm lại." → "Cá heo ngoi lên mặt nước để thở bằng không khí." Đã bỏ hai dòng nguồn NOAA mí mắt (câu không còn) | EN + VI (2 clip) |
| `gn/04` q6 hint (~`:550`) | "Remember the mammals lesson." · "Em nhớ lại bài động vật có vú nhé." → "Remember how fish breathe." · "Em nhớ cá thở bằng gì nhé." Dòng `> dựa trên` q6: ô Fish `fact` + ô Gills câu chính, ôn ô Big and small, Milk | EN + VI (2 clip) |
| `noi/04:28-33` ý chính một, hai | ý 1 "Mangroves and swamps are wet places." → "Mangrove water is salty." · "Rừng ngập mặn và đầm lầy là nơi ngập nước." → "Nước rừng ngập mặn thì mặn."; ý 2 "Mangrove water is salty. Swamp water is fresh." → "Swamp water is fresh, like a pond." · "…Nước đầm lầy thì ngọt." → "Nước đầm lầy thì ngọt, giống nước ao."; ý 3 giữ. Thêm `> Ghép ý chính` (ý một → Mangrove, ý hai → Swamp, ý ba → Crane). **Ý chính đổi** | EN + VI ý 1, ý 2 (4 clip) |
| `noi/04` (không đổi ô) | `swamp` ô sentence "Swamp water is fresh, like a pond." đã có sẵn, ý 2 dùng lại đúng chữ | không |
| `noi/05:184-185` ô Deep sea câu chính | "The deep sea is dark, like night. It is cold." · "Biển sâu tối như ban đêm. Ở đó rất lạnh." → "The deep sea is dark and cold." · "Biển sâu tối và lạnh." (ý chính ba, q2 đã y nguyên). Bỏ `[CẦN KIỂM]` so sánh `:188`; `[CẦN KIỂM]` còn `:35`, `:189`, `:201` (3 cờ, trước 4, không cờ mới) | EN + VI (2 clip) |
| `noi/05` dòng `> dựa trên` q2, q4 (`:447`), q5 (`:490`), q6 (`:542`) | trích "dark, like night" → "The deep sea is dark and cold." (chỉ ghi chú, không đổi chữ bé nghe) | không |
| `noi/05:461-463` `q4_deep` brief + alt | brief tuyết biển → hải sâm Peniagone trong suốt trên nền tối (NOAA, PD; designer chọn); alt EN "Dark water deep under the sea" → "A see-through sea cucumber in dark water" (7 từ) · alt VI "Làn nước tối sâu dưới biển" → "Con hải sâm trong suốt trong làn nước tối". Khoá ảnh giữ `q4.q4_deep`, JSON designer sửa | không (alt không là lời đọc; chữ bé nghe nhãn "deep sea"/"biển sâu" giữ) |
| `noi/_topic.md:252` ý chính bài 4 | đồng bộ ý một, hai mới | không |
| `noi/_topic.md:319`, `:378`, `:621` | `herd` ở Tên gọi (đánh dấu đã bỏ); bảng từ vựng bài 6 (`herd` → `dry_season` core, thêm `wildebeest` extra); hàng q3 bài 6 viết lại theo `06:387` (TF · 1 · Đúng) | không |

**Lưu ý cho dev, tester**
- Clip mới: EN 7 (`gn/01` 1, `gn/04` 2, `noi/04` 2, `noi/05` 1; VI cũng 7) — số tạm, dev đếm bằng hash.
- Ghi chú cũ `gn/01:219` ("`fact` mang ý chính hai… con voọc") nay hơi lỗi thời, chưa sửa (một dòng lịch sử `>`); tester chỉ quan tâm dòng SK-164 mới.
- `noi/_topic.md`: chỉ sửa ba hàng `herd` đã kê; chưa đọc lại cả bảng bài 6 (còn có thể lệch dạng khác, tester so nếu cần).
- `[CẦN KIỂM]` mới: không có.
- Tester K10: q5 `gn/01`, q6 `gn/04`, q2, q4, q5, q6 `noi/05`.
- Designer: JSON `noi/05` `q4.q4_deep` đổi sang Peniagone; alt đã ghi ở file, JSON `alt` theo.
- **`noi/04` ý 3 `declared_mismatch` (A1, P sửa):** chọn sửa dòng `> Ghép ý chính` (`04:34`) ghi ý ba ghép ô 3 Fiddler crab, khớp app và hàng test `[1, 2, 3]`; chữ ý ba giữ ("Cranes find food. Crabs dig holes." nói cả hai con, không thêm clip). Bảng ghép `noi/04` chép vào `noi/_topic.md` (dòng "Ghép ý chính" dưới ý chính bài 4). Dev A2 xác nhận `declared_mismatch` hết; hai bảng khác (`tt`, `ct`, `cay/07`) thuộc Q, R.

### content-editor Q vòng 1 (11/12)
Nháp AI, chưa chạy máy. Sửa theo kế hoạch Q và mục Q ở "phiên chính chốt bước 0". `id:` giữ; một khối bump (`ct/05` `tray` 1 → 2); các chỗ khác chỉ đổi lời nên `version` giữ (đã có dòng `> version giữ 1` hoặc `(SK-164, version giữ 1)` ở `ct/01`, `ct/06`). Ý chính đổi: một (`ct/03` ý 2). Luật feedback: TEMPLATE không cấm "?" ở `feedback` thẻ Chơi (K12 chỉ áp `hint`), nên giữ "Flash! What should you do?".

| `file:dòng` (sau sửa) | Trước → sau | Chữ bé nghe đổi (cần TTS) |
| --- | --- | --- |
| `ct/03:30-31` ý chính 2 | "You can feel your heart beat." · "Em cảm thấy tim mình đập." → "Your heart pumps blood." · "Tim em bơm máu đi khắp cơ thể." (chung `heart`, `pump`, `blood` với ô Heart). Thêm `> Ghép ý chính: ý một ô Inside you, ý hai ô Heart, ý ba ô Lungs` và `> K8, K9 (nhận, SK-164)` cho ý ba `:32` (lý do bốn cách thử). **Ý chính đổi** | EN + VI ý 2 (2 clip) |
| `ct/05:123-124` ô See câu chính | "Your eyes see colour, size and shape." · "Mắt giúp em thấy màu sắc, to nhỏ và hình dạng." → "Your eyes see colour and shape." · "Mắt giúp em thấy màu sắc và hình dạng." (6 từ; không câu Quiz nào dựa "size": q3 dựa `fact`) | EN + VI (2 clip) |
| `ct/05:199-200` ô Keep safe `examples.3` | "see a red light, stop and wait" · "thấy đèn đỏ, em dừng lại chờ" → "see lightning, go inside" · "thấy tia chớp, em vào trong nhà" (app không đọc ví dụ ô có `fact`) | không đọc; ghi cho dev |
| `ct/05` thẻ `tray_red_light` → `tray_lightning` | nhãn "Red light" · "Đèn đỏ" → "Lightning" · "Tia chớp"; `feedback` "What does this light tell you?" · "Đèn này bảo em làm gì nhỉ?" → "Flash! What should you do?" · "Chớp sáng kìa! Em nên làm gì?"; `alt` "A red traffic light" · "Đèn giao thông màu đỏ" → "Lightning in a dark sky" · "Tia chớp trên bầu trời tối"; `image.brief` → designer. **Khối `tray` `version` 1 → 2** (đổi một thẻ trong giỏ) | EN + VI nhãn, `feedback` (4 clip); nhãn thẻ có thể đã có clip riêng, dev kiểm |
| `ct/05:25, 36-39, 213, 215, 276+` ghi chú | "đèn đỏ" → "tia chớp" ở ghi chú an toàn, Chơi, brief; dòng cũ V2 "chờ pm" thay bằng lý do SK-164; thêm `> Ghép ý chính: ý một Smell, ý hai See, ý ba Keep safe`, `> K8, K9 (nhận)` cho `same_best_group`; `[CẦN KIỂM]` tia chớp thay `[CẦN KIỂM]` đèn đỏ | không |
| `ct/01:192-193` ô People `fact` | "Bats and whales are mammals, like you!" · "Con dơi và cá voi cũng là động vật có vú, giống em!" → "Your hair is like a cat's fur." · "Tóc em giống bộ lông của con mèo." (K3: hình ô cho thấy tóc). `[Đã bỏ]` nguồn NPS, NOAA; `[CẦN KIỂM]` tóc người, lông mèo | EN + VI (2 clip) |
| Theo dev A1 mục 6, 7 (thêm) | `ct/_topic.md:80, 304, 326, 533, 543, 638, 640, 674, 729, 856` và `ct/06:133, 249, 261, 570, 654, 660, 662, 664`: "bát phở" → "bát mì nước/súp" ở ghi chú, bảng hình, `alt`; giữ dòng lịch sử có chữ "trước là phở" (`ct/06:23, 199, 287, 568`), từ khoá tìm ảnh "pho bowl…" và dòng Tên gọi `pho | phở` (thêm chú: Explorer không dùng từ này từ SK-164). Chép bảng ghép ý chính dev A1 vào `tt/_topic.md` (hàng bài 1, 2, 3) và `ct/_topic.md` (mục mới "Ghép ý chính với ô Học": bài 2 đến 6). Dòng `> Ghép ý chính` trong `ct/03`, `ct/05` đã khớp bảng máy | không (ghi chú, không là chữ bé nghe) |
| `ct/06:369-370` q1 hint | "Think of a fruit you squeeze on pho." · "Em nghĩ tới thứ quả vắt vào bát phở nhé." → "Think of a fruit you squeeze into water." · "Em nghĩ tới thứ quả vắt vào cốc nước nhé." | EN + VI (2 clip) |
| `ct/06:561-562` q6 `explanation_correct` | "Eating pho, you see, smell and taste it." · "Khi ăn phở, em vừa nhìn, vừa ngửi, vừa nếm." → "Eating soup, …" · "Khi ăn bát súp, em vừa nhìn, vừa ngửi, vừa nếm." | EN + VI (2 clip); thẻ Tổng kết "Ý sai → Ý đúng" dùng câu này |
| `ct/06:565-566` q6 `feedback_true` | "Your nose smells the pho as you eat." · "Mũi em ngửi thấy mùi phở khi em ăn." → "…the soup…" · "Mũi em ngửi thấy mùi món súp khi em ăn." | EN + VI (2 clip) |
| `ct/06:285-286` giỏ Taste `alt`, `ct/04:267-268` giỏ Taste `alt` (thêm theo phiên chính) | `alt` "A bowl of pho" · "Bát phở" → "A bowl of noodle soup" · "Bát mì nước" (`ct/04`: "A hot bowl of pho" · "Bát phở nóng" → "A hot bowl of noodle soup" · "Bát mì nước nóng"; `ct/04` giữ "hot" vì ảnh giỏ bài 4 vốn là bát nóng). Bỏ "pho" khỏi danh sách từ nghe thử `ct/06:675`, `:676`. Thẻ Chơi không có nhãn "phở". Ghi chú, `brief` từ khoá tìm ảnh ("pho bowl steaming…") giữ vì là truy vấn tìm ảnh. Version giữ 1 (SK-164). Designer: mirror `alt` trong JSON `nem-va-so.json` (giỏ + q6) và `nam-giac-quan-cua-em.json` (giỏ) | không (alt) |
| `ct/06:556-557` q6 `alt` | "A bowl of pho" · "Bát phở" → "A bowl of noodle soup" · "Bát mì nước" | không (alt); designer sửa JSON `nem-va-so.json` q6 |
| `tt/05:630` ghi chú dev | bỏ `festival` khỏi danh sách "Từ EN có thể ngoài Starters/Movers" (ticket ghi `:629`) | không |
| `tt/_topic.md:183, 184, 185` | chép đúng ý chính `tt/01`, `tt/02` (ý 2), `tt/03` (ý 1) | không |
| `tt/_topic.md:187, 326, 387` | `festival` → `cold` (cột từ `extra`, bảng từ bài 5); `:387` bỏ "từ `festival`", số chỗ dùng `explore_tet` chờ designer đếm | không |
| `tt/_topic.md:260` | ghi chú: hàng bài 1, 2, 3 của bảng ghép ý chính còn bản cũ, dev in lại bằng `validate --key-points`, tôi không điền tay | không |
| `ct/_topic.md:200, 205, 210, 215, 220` | chép đúng ý chính `ct/02`–`ct/06` (cả `ct/06`) | không |
| `ct/_topic.md:402, 405, 528, 619, 647, 792` | ô See câu chính mới; ví dụ ô Keep safe; ảnh `q3` đèn đỏ hết dùng; bảng Quiz q3 theo xoài (stale từ SK-162); Chơi giỏ nhìn `tray_lightning` | không |
| `TEMPLATE.md:73` | "Lời đọc ở `## Học` (Discoverer) và `## Đọc` (Scientist)…" → "… (Explorer, Discoverer) và …" | không |

**Lưu ý cho dev, tester, designer**
- Clip mới ước: EN 13, VI 13 (`ct/01` 1, `ct/03` 1, `ct/05` 3 (câu chính See, nhãn, `feedback`), `ct/06` 3); dev đếm bằng hash. Ý chính đổi: chỉ `ct/03` ý 2.
- **`key_point_picture` Q còn lại (nhận có lý do):** `ct/03:32` (`no_shared_words`) và `ct/05:30` (`same_best_group`). `ct/03:30` đã hết. `KeyPointPicturesTests` dòng `ct/03` không đổi theo tính tay (ý một ô Inside you, hai ô Heart, ba ô Lungs); dòng `ct/05` ý hai ô See, tính tay cũng không đổi so trước. Dev xác nhận bằng `validate --key-points`.
- **Bảng cho designer:** (1) `ct/05` khoá `tray.tray_red_light` → `tray.tray_lightning`, ảnh tia chớp CC0 (designer đã chọn); `alt` đề xuất "Lightning in a dark sky" · "Tia chớp trên bầu trời tối"; chữ bé nghe tả ảnh cũ đã bỏ: nhãn "Red light" · "Đèn đỏ", `feedback` "What does this light tell you?", ví dụ ba ô Keep safe. Grep `same_as` toàn `content/images/` và `content/` cho `tray_red_light` trước khi bỏ khoá. (2) `ct/06` q6 `alt` mới (như trên), giỏ Taste `:284-287` cùng ảnh: tôi chưa đổi `alt` giỏ vì ticket chỉ nêu q6; nếu pm muốn đồng bộ thì đổi cả hai. (3) `tt/_topic.md:387` đếm lại chỗ dùng `explore_tet`.
- Tester K10: q3, q4, q5, q6 `ct/05` (câu chính ô See đổi; q3 dựa `fact`, không đổi); q1, q6 `ct/06`; K12 hint q1 `ct/06` không nói "lime"; `grep -niE 'phở|pho\b'` chữ bé nghe `ct/06` = 0 (còn ở ghi chú, `brief`, `alt` giỏ Taste); `grep -ni 'red light\|đèn đỏ'` ở chữ bé nghe `ct/05` = 0.
- `[CẦN KIỂM]` mới (2): `ct/01` tóc người, lông mèo (nguồn dự kiến Britannica Kids hay NIH, chưa mở); `ct/05` tia chớp thì vào trong nhà (nguồn dự kiến National Weather Service, chưa mở). pm cộng `cho-duy.md` mục 9.
- Chưa làm (ngoài lệnh vòng 1): `tt/06` giữ nguyên (nhận `option_and_card`, theo phiên chính); không sửa JSON ảnh, không chạy lệnh.

### content-editor R vòng 1 (11/12)
Nháp AI, chưa chạy máy, không sửa JSON ảnh. Sửa theo mục R ở "phiên chính chốt bước 0". `id:` giữ. Bump (so `git show HEAD:`, HEAD đều là số trước): `cay/05` q2 1 → 2; `cay/07` q3 1 → 2, q5 1 → 2; `nui/06` q5 2 → 3; `bau/04` q5 2 → 3. Mọi chỗ khác chỉ đổi lời, có dòng `> version giữ 1 (SK-164): …`. Ý chính đổi: `cay/07` ý 3 (đã đồng bộ `cay-quanh-em/_topic.md:208`, `:406`, `:515`); `cay/05` không đổi ý chính (ý đổi ở `fact`, q2). Dòng nhận lại có đúng tiền tố `> K3:` (`lon/03`) hoặc `> G1:` (`nui/05`, `nui/06`).

| `file:dòng` (sau sửa) | Trước → sau | Chữ bé nghe đổi (cần TTS) |
| --- | --- | --- |
| `cay/01` ô Shapes and sizes `fact` (`:136`) | "Some palm seeds are bigger than your head." · "Có loại hạt cọ còn to hơn cả đầu em." → "A jackfruit holds lots of big seeds." · "Một quả mít có rất nhiều hạt to." (13 từ cả ô). Bỏ cờ `[CẦN KIỂM]` hạt dừa biển (dòng nguồn giữ làm lịch sử, không còn cờ). Không trùng `fact` thẻ mít | EN + VI `fact` |
| `cay/05` ô Stems and leaves `fact` (`:153`) | "Sugarcane stems come from a giant grass." · "Thân mía là thân của một loài cỏ khổng lồ." → "Water spinach stems are hollow inside." · "Thân rau muống rỗng ở bên trong." (13 từ). **Một `[CẦN KIỂM]` mới** (thân rau muống rỗng; nguồn chưa mở); bỏ cờ mía | EN + VI `fact` |
| `cay/05` q2 (`:360`), bump 1 → 2 | "Sugarcane is a stem." · "Cây mía là thân cây." → "We eat water spinach stems and leaves." · "Mình ăn thân và lá của rau muống." (TF Đúng, DOK 1; dựa câu chính ô Stems and leaves; hình bó rau muống). hint "Look at the long green stems." · "Em nhìn những thân xanh dài nhé."; đúng "Yes! You can see stems and leaves." · "Đúng rồi! Em thấy cả thân lẫn lá."; sai "This is true. We eat the stems and leaves." · "Câu này đúng. Mình ăn cả thân lẫn lá."; `feedback_false` "These stems and leaves are good food." · "Thân và lá xanh này là món ăn đấy." `alt` "A fresh green bunch" · "Một bó rau xanh tươi". Mía chỉ còn ở thẻ thưởng; brief thẻ `sugarcane_card` nay trỏ "ảnh mía chuyển khoá" | EN + VI: prompt, hint, hai giải thích, `feedback_false` (5 + 5) |
| `cay/07` ý chính 3 (`:33-34`) | "Look at flowers, but do not pick them." · "Mình ngắm hoa, không hái hoa." → "Petals are bright and soft." · "Cánh hoa tươi và mềm." (5 từ; chung `petals`, `soft` với câu chính ô Petals nên máy ghép ô Petals, `[4,3,1]` giữ). **Ý chính đổi** | EN + VI ý 3 (2 clip) |
| `cay/07` ô Colours `fact` (`:204`) | "Picked flowers lose water and soon wilt." · "Hoa bị hái mất nước nên mau héo." → "Bougainvillea climbs over walls and gates." · "Hoa giấy leo phủ tường và cổng." (12 từ cả ô). Bỏ dòng "ngoại lệ TEMPLATE" (lý do ý chính ba cũ); ví dụ 2, 3 ô viết lại (app không đọc) | EN + VI `fact` |
| `cay/07` q3 (`:444`), bump 1 → 2 | "We pick the flowers we see in parks." · "Thấy hoa trong công viên, mình hái hoa." (Sai) → "These petals are hard and grey." · "Những cánh hoa này cứng và màu xám." (TF Sai, DOK 1; dựa ô Petals). hint "Look at the colour of the petals." · "Em nhìn màu của các cánh hoa nhé."; đúng "These petals are soft and pink." · "Những cánh hoa này mềm và màu hồng."; sai "This is false. These petals are soft." · "Câu này sai. Những cánh hoa này mềm."; `feedback_true` "Look! The petals are bright, not grey." · "Em nhìn kìa! Cánh hoa tươi màu, không xám." Hình `explore_look` (cay/04, hoa mười giờ), thay `q3` luống hoa | EN + VI: prompt, hint, hai giải thích, `feedback_true` (5 + 5) |
| `cay/07` q5 (`:514`), bump 1 → 2 | "Leave a flower on its plant. What can it become?" · "Để bông hoa ở lại trên cây. Hoa có thể thành gì?" (đáp án quả) → "Which picture shows flowers of many colours?" · "Hình nào có hoa nhiều màu?" (SC DOK 2; dựa câu chính ô Colours). hint "Look for more than one colour." · "Em tìm hình có nhiều hơn một màu nhé."; đúng "Yes! This bed has many colours." · "Đúng rồi! Luống hoa này có nhiều màu."; sai "The answer is the flower bed. It has many colours." · "Đáp án là luống hoa. Luống hoa có nhiều màu." Lựa chọn: `q5_pumpkin_flower` (hoa bí, `feedback` "This flower is all yellow." · "Bông hoa này màu vàng cả bông."), `q5_hibiscus` (hoa dâm bụt, "This flower is all red." · "Bông hoa này màu đỏ cả bông."), `q5_bed` đúng (luống hoa). Bỏ `q5_leaves`, `q5_roots`, `q5_fruit` và dòng miễn K10 cũ | EN + VI: prompt, hint, hai giải thích, hai `feedback`, ba nhãn (khoảng 7 + 7; nhãn "pumpkin flower" có thể đã có clip, dev kiểm) |
| `cay/07` q1 `q1_bougainvillea` `feedback`, thẻ `tray_bougainvillea` `feedback`, ô `alt`, `alt` thẻ, q1, `vocab.colour` | `feedback` q1 "These bougainvillea flowers are pink." · "Hoa giấy này màu hồng." → "These flowers are pink and white." · "Những bông hoa này màu hồng và trắng."; `feedback` thẻ "Look at the bright bunches on the gate." · "Em nhìn những chùm rực rỡ trên cổng nhé." → "Look at the bright bunches of colour." · "Em nhìn những chùm màu rực rỡ nhé."; `alt` bốn chỗ "Pink bougainvillea over a gate" · "Giàn hoa giấy hồng trên cổng" → "Pink, white and purple flowers on a wall" · "Hoa hồng, trắng và tím phủ trên tường". Version giữ 1 | EN + VI hai `feedback` (4 clip) |
| `cay/07` `_topic.md` (`:208`, `:406`, `:515`) | đồng bộ ý chính 3, q3; mục "Hái hoa" thành lịch sử "đã bỏ" | không |
| `lon/03` ô Ducklings (`:192`) | **Nhận lại**, chữ không đổi: thêm dòng `> K3:` lý do (q5 và w1 bài 4 dựa câu chính; rùa có hình ở giỏ Chơi `tray_turtles` và lựa chọn q5; tester SK-163 đã nhận) | không |
| `nui/05` ô Rocky beach `fact` (`:175`), `nui/06` ô Cave `fact` (`:154`) | **Nhận lại**, chữ không đổi: thêm dòng `> G1:` lý do (SK-061 quyết định 3, Quyết định 22, 29, 46; không câu Quiz nào dựa) | không |
| `nui/06` q5 (`:517`), bump 2 → 3 | Ô Cave → ô Stalactites (K5: q5 cũ lặp q1). "Which one has space inside rock?" · "Hình nào có khoảng trống trong đá?" → "Which picture shows long rocks pointing down?" · "Hình nào có những khối đá dài chĩa xuống?" (SC hai lựa chọn, DOK 2). hint "Look for rocks that hang from above." · "Em tìm những khối đá rủ từ phía trên xuống nhé."; đúng "Yes! Stalactites point down from the roof." · "Đúng rồi! Nhũ đá chĩa xuống từ trần hang."; sai "The answer is the stalactites. They point down." · "Đáp án là nhũ đá. Chúng chĩa xuống dưới." Lựa chọn: `q5_stalactites` đúng (nhãn "stalactites" · "nhũ đá", ảnh nhũ đá thứ hai, mới), `q5_cliff` giữ (`feedback` "This rock wall has no opening." → "This rock wall stands straight up." · "Vách đá này đứng thẳng, không rủ xuống."); bỏ `q5_cave`. q3 cũng ở ô Stalactites nhưng DOK 1 nhận ra giữa ba hình; q5 áp dụng vào ảnh khác | EN + VI: prompt, hint, hai giải thích, `feedback` q5_cliff (4 + 4); nhãn "stalactites" đã có clip |
| `nui/_topic.md` (Quy ước hình số bốn, `:252`; dòng `:153`) | Thêm câu giải nghĩa: luật "hình bờ biển Việt Nam" nói hình đường bờ dạng bản đồ, vệ tinh, đường viền lãnh thổ; ảnh chụp bãi biển, gành đá Việt Nam được, miễn không hiện tên nơi trong chữ bé nghe, đạt G5 | không |
| `bau/04` q5 (`:434`), bump 2 → 3 | Lựa chọn sai `q5_ball`: nhãn "round ball" · "quả bóng tròn" → "round orange" · "quả cam tròn"; `feedback` "A ball rolls on the ground." · "Quả bóng lăn trên mặt đất." → "An orange sits on the ground." · "Quả cam nằm trên mặt đất."; `alt` "A red ball on green grass" → "An orange fruit on the grass" · "Quả cam trên bãi cỏ". Khối `q5_ball` giữ tên (id khối không đổi); `prompt`, đáp án giữ | EN + VI nhãn, `feedback` (4 clip) |

**Kiểm dấu hiệu Quiz sau mỗi sửa chữ (K10)**
- `cay/01` q2 dựa câu chính "Seeds have many shapes and sizes."; `fact` mới không đổi điều bé cần để chọn. `cay/05` q2 mới dựa câu chính ô Stems and leaves; q3, q5 (rau cải là lá) không dựa `fact` ô đó. `cay/07` q3 dựa câu chính ô Petals ("soft pink") và hình; q5 dựa câu chính ô Colours và ảnh ô mới; q1 vẫn dựa ô Shapes và câu chính Colours; q4 giữ. `nui/06` q5 dựa câu chính ô Stalactites. `lon/03` q5, `lon/04` w1, `nui/05` w2: câu chính không đổi nên dòng `> dựa trên`, `> ôn bài` không đổi.
- Hết cờ trong ghi chú trỏ `fact` cũ ở `cay/07` (`:163`, `:141`, `:140`), `cay/05` (ví dụ hai). Từ EN có thể ngoài Starters/Movers mới: `hollow` (`cay/05`), `hibiscus` (`cay/07` q5, nhãn lựa chọn sai); dev đếm `age_words_en`.

**Việc designer (khoá · ảnh cần · `alt` đề xuất)**
| Khoá | Ảnh cần | `alt` EN · VI | Chữ bé nghe đã tả ảnh cũ |
| --- | --- | --- | --- |
| `cay-quanh-em/hoa-nhieu-mau-nhieu-hinh` `learn.explore.explore_bougainvillea`, `tray.tray_bougainvillea`, `q1.q1_bougainvillea`, `vocab.colour` (4 khoá, một ảnh, bốn crop) | **Ảnh mới:** giàn hoa giấy hai, ba màu (hồng, trắng, tím; không cam, không vàng) phủ tường hay cổng; CC0/PD/CC BY | "Pink, white and purple flowers on a wall" · "Hoa hồng, trắng và tím phủ trên tường" (sửa khớp ảnh thật) | `alt` cũ "Pink bougainvillea over a gate"; `feedback` q1 "These bougainvillea flowers are pink." và thẻ "…on the gate." (đã đổi chữ) |
| `cay/07` q3 (khoá `q3`) | Dùng lại `explore_look` (cay/04, hoa mười giờ), thay ảnh luống hoa | "Bright flowers with thick leaves" · "Hoa tươi màu có lá mọng" | `alt` cũ "A sunny flower bed" (nay đáp án q5) |
| `cay/07` q5 `q5.q5_bed`, `q5.q5_pumpkin_flower`, `q5.q5_hibiscus` | `q5_bed` dùng lại ảnh luống hoa (`q1_flowers` của `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`, nay là ảnh `q3` cũ của bài); `q5_pumpkin_flower` dùng lại `tray_pumpkin_flower` (cay/04); `q5_hibiscus` **ảnh mới**: một hoa dâm bụt đỏ, một màu, CC0/PD/CC BY, crop 5:2. Bỏ `q5.q5_leaves`, `q5.q5_roots`, `q5.q5_fruit` (grep trước khi bỏ). Kiểm `twice_in_run` q1, q3, q4, q5 | "A sunny flower bed" · "Luống hoa đầy nắng"; "An open yellow flower on a vine" · "Bông hoa vàng đã nở trên dây"; "A big red flower on a bush" · "Bông hoa đỏ to trên bụi cây" | `alt` cũ ba ảnh bộ phận cây (lá, rễ, bí non) |
| `cay-quanh-em/rau-qua-ta-an-la-phan-nao-cua-cay` `q2` + thẻ `sugarcane_card` | q2: crop 4:3 ảnh bó rau muống `explore_eat_leaves` (hoặc ảnh rau muống/rau cải thứ hai nếu `twice_in_run` hay luật 7 không cho); **ảnh mía chuyển sang khoá của thẻ** (ví dụ `reward.sugarcane_card`, cùng ảnh, crop vuông) | q2 "A fresh green bunch" · "Một bó rau xanh tươi" | `alt` cũ "Purple sugarcane stalks" · "Những cây mía tím"; chữ cũ hint "Em nhìn dáng dài, thẳng của cây mía nhé." (đã đổi) |
| `nui-song-va-bien/hang-dong` `q5.q5_stalactites` (mới), `q5.q5_cliff` (giữ), bỏ `q5.q5_cave` | **Ảnh mới:** nhũ đá thứ hai, khác `explore_rock_icicles` (q3), thấy đầu nhọn chĩa xuống; khung 17:10 | "Sharp, thin shapes in a cave" · "Những khối mảnh, nhọn trong hang" | `alt` cũ "A dark opening in a rocky hill" · "Cửa tối trong vách núi đá" (q5 cũ); `feedback` cũ q5_cliff "This rock wall has no opening." |
| `bau-troi-ngay-va-dem/mat-trang-doi-hinh` `q5.q5_ball` | **Ảnh mới:** một quả cam tròn nguyên trên cỏ hay bàn gỗ, ban ngày, không hình in, không chữ; CC0/PD/CC BY, crop 5:2 (nếu không có: quả táo đỏ trơn hay quả quýt, báo editor đổi nhãn) | "An orange fruit on the grass" · "Quả cam trên bãi cỏ" | `alt` cũ "A red ball on green grass"; `feedback` cũ "A ball rolls on the ground."; nhãn cũ "round ball" |

**Lưu ý cho dev, tester**
- Clip mới ước: EN khoảng 36, VI khoảng 36 (dev đếm bằng hash).
- `[CẦN KIỂM]` mới: 1 (`cay/05` thân rau muống rỗng). Bỏ: hạt dừa biển (`cay/01`), mía là cỏ khổng lồ (`cay/05`), hoa hái thì héo, hoa giấy cành gai đổi sang "cây leo phủ tường, cổng" (`cay/07`). Net −2. pm cộng `cho-duy.md` mục 9.
- Tester: K10 q2 `cay/05`; q3, q5, q1 `cay/07` (chấm đủ K1–K16 `cay/07`, bài dựng lại); q5 `nui/06` (K11: hai hình khác nhau rõ, K12 hint không nói đáp án); q5 `bau/04` (K11: cam cũng tròn, nằm dưới đất ban ngày; K3 không hình in); `> K3:` `lon/03`, `> G1:` `nui/05`, `nui/06` có đủ tiền tố; `fact_words_en` ô Colours `cay/07` (12), ô Stems and leaves `cay/05` (13), ô Shapes and sizes `cay/01` (13).
- `KeyPointPicturesTests` bảng `cay/07`: ý 3 ghép ô Petals (`[4,3,1]` giữ); dev xác nhận bằng `validate --key-points` ý 3 hết `no_shared_words`.
- Rủi ro: `cay/07` q3 hình hoa mười giờ có thể không hồng đậm như chữ "pink" (designer xem ảnh); `nui/06` q3 và q5 cùng ô Stalactites (khác dạng: nhận ra, áp dụng).
- Chưa làm: không sửa JSON ảnh, không chạy lệnh.

### ios-dev code (11/12)
Làm theo chốt bước 0 (đề xuất A, designer không phản đối, ô kệ ≥ 72). Không xcodebuild, không simulator; chỉ `swiftc -parse` từng file đổi (sạch). Chưa type-check được: lỗi biên dịch nếu có sẽ hiện ở bước build của lượt tester, ios-dev sửa trước khi chạy test.

**File đổi (chỉ `apps/ios`)**
- `Packages/SKKit/Sources/LessonPlayer/Views/OneBasketBubble.swift` (mới): `OneBasketBubbleText` (lời bong bóng tách khỏi màn, cùng một view cho cả bong bóng vẽ ra lẫn hàng đo; EN/VI mỗi thứ ≤ 3 dòng, chữ đúng token `OneBasketMetrics.firstLine`/`secondLine`/`chip`); `OneBasketMeasuredRow` (hàng lời như vẽ: chỗ mascot, khoảng cách, chữ, đệm; cao theo chữ); `LessonSession.SortLine.all(in:)` (mọi lời có thể hiện: tên từng giỏ + `pick_group`, tên thẻ, `feedback`, `group_done`, `messages.done`, hai câu gợi ý); DEBUG `OneBasketLineMeasure`/`OneBasketLineProbe` (dòng như vẽ so với dòng đủ ở 1,0, không giới hạn dòng).
- `…/Views/OneBasketSortStep.swift`: hàng đo ẩn đặt `messageNeed` (chỉ tăng, khoá theo bài + chế độ chữ + iPhone/iPad) → `layout`; bong bóng dùng `OneBasketBubbleText`; `OneBasketMetrics.bubbleInsets(ipad:)`, `lines = 3`; DEBUG marker `lesson.play.message.first` / `.second` = `whole|cut;fit85=…;second=…;shown=…;needs=…` (`-SKPlayProbe YES`). Không thêm chuyển động; Reduce Motion không đổi gì.
- `…/LessonPlayer/PlaySort.swift`: `OneBasketLayout.of(…, messageNeed:)`, `ipad(…, messageNeed:)`: hàng lời không bao giờ thấp hơn câu dài nhất; thứ tự co giữ (ô kệ 120 → 104 trước, rồi hàng lời xuống `max(108, need)`, rồi giỏ, sàn `openLeast` 200); iPad không co, hàng chỉ tăng.
- `Packages/SKKit/Tests/LessonPlayerTests/OneBasketSessionTests.swift`: `messageRowFitsItsLongestLine` (trang 740/745, 4 và 6 thẻ, need 109–160: hàng = need, tổng ≤ trang, giỏ ≥ 200 và thấp hơn trước, ô kệ không đổi và ≥ 72; need 100/nil giữ số cũ; iPad).
- `…/Tests/LessonPlayerTests/OneBasketBubbleFitTests.swift` (mới): `catalogHasTheAppLines`; `everyBubbleLinePrintsWhole`: mọi bài Explorer `sort_into_groups` của gói nhúng (≥ 50, có `gn/06`, `noi/06`) × mọi lời × ba chế độ chữ × iPhone 16e, iPhone 16, Slide Over 320, font đóng gói, đo bằng chính view: mỗi dòng không cắt ở 1,0; `OneBasketLayout` với need đó: hàng ≥ need, giỏ ≥ 200, ô ≥ 72. In số lời đã đo và danh sách bài có hàng > 122. iPad không đo ở đây (vùng chữ rộng hơn, hàng chỉ tăng).
- `…/Tests/ContentKitTests/TopicDownloaderTests.swift`: `manifestRequestIsBareConditionalGet` (manifest: `GET`, không query, không body, đường dẫn dưới `/content/`, header ⊆ accept, accept-encoding, accept-language, user-agent, if-none-match, if-modified-since; không cookie, authorization).
- `ScienceKidsUITests/ExplorerBatch.swift`: `openPlay` khẳng định bong bóng giỏ `whole` (dòng 1 và dòng VI) qua `bubbleCut` → ba lượt quét SK161–163 `…OpensItsPlay` quét đủ bài giỏ Explorer.
- `ScienceKidsUITests/SK164ExplorerDebtUITests.swift` (mới): `testLongBasketNamesPrintWholeInVietnamese`: `gn/06` (`con-vat-an-gi`), `noi/06` (`dong-co-xavan`) "Cả hai" và `gn/06` `vi_first`, mở ở Chơi, khẳng định đủ chữ, in giá trị probe, ảnh `sk164-play-gn6-vi`, `sk164-play-noi6-vi`, `sk164-play-gn6-vi-first`. Các ca SK164 khác (kiểm gói dấu đổi, chơi trọn `cay/07`) thêm sau khi nội dung vòng 1 xong và gói build lại.
- `ScienceKidsUITests/SK071RealLessonUITests.swift`: `testShotsLesson2And5` → **`testShotsTwoMoreBasketLessons`**: hai bài `sort_into_groups` đầu của *Gọi tên* sau bài 01, chọn từ gói (gói 11/12: `chim-va-bo-sat`, `con-vat-an-gi`); ảnh `sk071r-20-<slug>-baskets`, `-21-<slug>-zoom`. pm sửa tên ở tiêu chí App.
- Ngoài repo (scratchpad, không commit): `/private/tmp/claude-501/s/235946646309/scratchpad/sk164-header-server.py` (server tĩnh ghi method, path, header mỗi yêu cầu một dòng JSON), `…/sk164-header-report.py` (đếm).

**Lệnh cho lượt iPhone 16 (tester, một lượt; sau khi dev xong `build` 6 bước, `pgrep -x xcodebuild` và `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng; ghi swap trước và sau)**
```sh
cd /Users/buiduyluu/Documents/personal/science-kids/apps/ios
./bootstrap.sh                     # xcodegen generate: có file UI test mới
xcrun simctl boot "iPhone 16"      # rồi VOLUME_DOWN ×20 nếu có tool simulator
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination "platform=iOS Simulator,name=iPhone 16" -derivedDataPath build/DerivedData > build/sk164-build.log 2>&1; echo "build exit $?"

# SK-121: kích thước .app Debug (cùng cách SK-120; mốc SK-120: 657 MiB, 577.976.788 B)
APP=build/DerivedData/Build/Products/Debug-iphonesimulator/ScienceKids.app
du -sh "$APP" "$APP/pack"
find "$APP" -type f -print0 | xargs -0 stat -f%z | awk '{s+=$1} END {print s " B"}'

# SK-121: server cục bộ có ghi header (chạy nền, tắt sau lượt); r2-dryrun là cây `publish --out-dir` (dev xác nhận còn khớp gói)
S=/private/tmp/claude-501/s/235946646309/scratchpad
rm -f $S/sk164-requests.jsonl
python3 -I $S/sk164-header-server.py /Users/buiduyluu/Documents/personal/science-kids/content/.build/r2-dryrun 8765 $S/sk164-requests.jsonl &
SERVER_PID=$!

TEST_RUNNER_SK_MUTE_AUDIO=1 TEST_RUNNER_SK124_SERVER=http://localhost:8765 \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination "platform=iOS Simulator,name=iPhone 16" -derivedDataPath build/DerivedData -resultBundlePath build/sk164.xcresult \
  -only-testing:LessonPlayerTests/OneBasketSessionTests \
  -only-testing:LessonPlayerTests/OneBasketBubbleFitTests \
  -only-testing:LessonPlayerTests/WordFitLayoutTests \
  -only-testing:LessonPlayerTests/KeyPointPicturesTests \
  -only-testing:LessonPlayerTests/RecapTests \
  -only-testing:ContentKitTests/ContentPackTests \
  -only-testing:ContentKitTests/TopicDownloaderTests \
  -only-testing:ScienceKidsTests/InfoPlistTests \
  -only-testing:ScienceKidsUITests/SK164ExplorerDebtUITests \
  -only-testing:ScienceKidsUITests/SK071RealLessonUITests/testShotsTwoMoreBasketLessons \
  -only-testing:ScienceKidsUITests/SK161ExplorerE1UITests \
  -only-testing:ScienceKidsUITests/SK162ExplorerE2UITests \
  -only-testing:ScienceKidsUITests/SK163ExplorerE3UITests \
  -only-testing:ScienceKidsUITests/SK116ArrangeLabelsUITests/testEveryExplorerBoard \
  -only-testing:ScienceKidsUITests/SK124DownloadUITests > build/sk164.log 2>&1; echo "test exit $?"

kill $SERVER_PID
python3 -I $S/sk164-header-report.py $S/sk164-requests.jsonl   # requests, not GET = 0, with query = 0, header names, User-Agent
grep -E "OneBasketBubbleFitTests|SK164 bubble" build/sk164.log
xcrun xcresulttool export attachments --path build/sk164.xcresult --output-path build/sk164-shots
xcrun simctl shutdown "iPhone 16"
```
- Thêm vào lượt các test tester/pm đã kê ở tiêu chí (`SK116ArrangeLabelsUITests` bảng Explorer…). Nếu SK161–163 `…PackRebuilt…` đỏ vì nội dung SK-164 đổi dấu cũ, đó là test kiểm gói của lô trước: ios-dev sửa dấu theo nội dung mới trước lượt (báo lại).
- Ước thời gian thêm: `SK124DownloadUITests` 4 ca ~2–3 phút (tải chủ đề Discoverer #4 ~7,5 MB); dưới mốc 10 phút. `OneBasketBubbleFitTests` đo ~56 bài × ~15 lời × 3 chế độ × 3 máy bằng `UIHostingController`: ước vài chục giây.

**Tester cần kiểm**
- `sk164-play-gn6-vi`, `sk164-play-noi6-vi`, `sk164-play-gn6-vi-first`: dòng VI đủ chữ, không "…"; giỏ mở thấp hơn ảnh `sk161-play-gn6`/`sk162-play-noi6` nhưng đủ tên và ảnh; ô kệ không đổi.
- Log: `OneBasketBubbleFitTests: … rows over 122: n` và danh sách; `SK164 bubble …` (giá trị probe); lỗi `bubble first line …` / `second line …` từ `ExplorerBatch` nếu còn bài nào cắt.
- SK-121: số `du`, tổng byte, `pack/`; báo cáo header: not GET 0, with query 0, header chỉ trong nhóm hệ thống (`host`, `accept*`, `user-agent`, `connection`) + `if-none-match`/`if-modified-since` ở manifest; User-Agent là dạng `ScienceKids/<build> CFNetwork/… Darwin/…`.
- Chưa kiểm: iPad (hàng lời chỉ tăng, không đo), iPhone 16e và Slide Over chỉ qua unit test.

### designer vòng 1 (11/12)
Nháp AI. Chỉ sửa `content/images/explorer/**/*.json` (không md, không build, không tts, không commit). Đã chạy `images fetch` (noi, `nhin-ngui-va-nghe`, `cay-quanh-em`, `hang-dong`, `mat-trang-doi-hinh`: 0 lỗi) và mở bằng mắt từng ảnh mới trong cache. Hai lượt fetch gặp HTTP 429 của Commons, đã tự chờ; cảnh báo `--larger` 5 ảnh crop < 1000 px chưa chạy (chạy từng chủ đề khi dev rảnh).

**Số sau (`images check` mười thư mục = 64 file chọn ảnh):** lệch khung **24 → 0** · `image_small` 0 · `twice_in_run` 0 · `places_in_lesson` 144 (= số trước, md của editor chưa đổi hết nên máy chưa đếm lại ô mới) · `option_and_card` **2 (nhận lại, xem dưới)**. Quét toàn `content/images/` (script `chain.py`): con trỏ chết **0**; chuỗi `same_as` **19 → 17**, Explorer **0** (trong lúc sửa tôi tạo chuỗi `co-the-cua-em/nem-va-so` `tray.tray_sweet` → `q2` rau-qua vì `q2` thành `same_as`; đã trỏ lại `reward.sugarcane_card`, gốc thật, khoá mồ côi cũ chỉ còn nhắc ở ghi chú lịch sử `_topic.md`).

**Bảng bàn giao (khoá · ảnh mới · `alt` đề xuất · chữ bé nghe tả ảnh cũ)**

| Khoá | Ảnh mới (nguồn · tác giả · giấy phép) | `alt` EN · VI đề xuất | Chữ bé nghe còn tả ảnh cũ |
| --- | --- | --- | --- |
| `noi/05` `q4.q4_deep` | `Peniagone.jpg` · NOAA Ocean Exploration, David Shale · PD; crop vuông `0.24/0/0.6654/1`; hải sâm trong suốt cam nhạt trên nền đen | A pale sea animal in the dark deep sea · Một con vật biển sâu nhạt màu trong bóng tối | `alt` cũ "Dark water deep under the sea"; brief cũ "không có sinh vật" (P đã ghi brief theo Peniagone). `explanation` "deeper and darker" vẫn đúng |
| `ct/05` `tray.tray_lightning` (thay `tray.tray_red_light`; grep `content/`: chỉ `05-…md:269` của Q và `_topic.md:528, :792` nhắc khoá cũ, không `same_as` nào trỏ) | `Lightning_Ground_Storm_(Unsplash).jpg` · Brandon Morgan · CC0; crop vuông `0/0.25/1/0.6625` | A bright lightning bolt in a dark sky · Một tia chớp sáng trong bầu trời tối | `alt` "A red traffic light", `feedback` "What does this light tell you?" (Q đã đổi) |
| `ct/05` ví dụ 3 "see a red light" | không phải ảnh; app không đọc | | Q lo |
| `cay/07` `explore_bougainvillea`, `q1.q1_bougainvillea`, `vocab.colour` (+ `tray_bougainvillea` `same_as` giữ) | `Bougainvillea_or_Bombil_(_in_Cebuano)_3.jpg` · Bim24 · CC0, 2048×1536: hoa giấy **trắng, hồng nhạt, tím** cạnh nhau giữa lá xanh, không cam, không vàng. Crop: Học vuông `0.125/0/0.75/1`, q1 5:2 `0/0.1/1/0.5333`, từ 2:1 `0/0.08/1/0.6667` | Pink, white and purple flowers among green leaves · Hoa hồng, trắng và tím giữa những lá xanh. **Không "on a wall"** (ảnh không có tường, bụi hoa); R sửa `alt` bốn chỗ cho khớp | `alt` cũ "Pink bougainvillea over a gate"; `feedback` q1 "These flowers are pink and white." đúng nhưng **thiếu tím**: nên "pink, white and purple" hoặc giữ vì chữ hai màu vẫn đúng |
| `cay/07` `q3` | `same_as: learn.explore.explore_look` (`cay-co-hoa-re-than-la-hoa`, hoa mười giờ, CC BY 3.0). **Đã xem:** hoa **hồng pha trắng**, cánh xếp nếp mềm, lá nhỏ hình kim, nền xanh nâu. Chữ R "soft and pink" khớp; "These petals are hard and grey" (Sai) đúng là sai | Soft pink flower with thin green leaves · Bông hoa hồng mềm với lá xanh mảnh. **R:** alt đề xuất "Bright flowers with thick leaves" **lệch**: lá mảnh như kim, không dày; và hoa hồng nhạt hơn là "bright" | `alt` cũ "A sunny flower bed" |
| `cay/07` `q5.q5_bed` | `same_as: q1.q1_flowers` (`sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho`, Vannes, CC BY 3.0, 5:2 sẵn; gốc không phải `same_as`) | A sunny flower bed · Luống hoa đầy nắng | ảnh `q3` cũ |
| `cay/07` `q5.q5_pumpkin_flower` | chép mục `tray_pumpkin_flower` (Maja Dumat, CC BY 2.0), crop 5:2 `0/0.2/1/0.6287`. **Lưu ý cho R:** bên phải khung còn một mẩu hoa đỏ nhỏ (sau lá), nên `feedback` "This flower is all yellow." hơi quá lời; đề xuất "This flower is yellow." | An open yellow flower on a vine · Bông hoa vàng đã nở trên dây | |
| `cay/07` `q5.q5_hibiscus` | `Red_Hibiscus_Garden_Flower.jpg` · Maina Tudu · CC0; crop 5:2 `0/0.2/1/0.5333`; một bông dâm bụt đỏ cả bông trên bụi lá xanh | A big red flower on a bush · Bông hoa đỏ to trên bụi cây | |
| `cay/07` bỏ `q5_roots`, `q5_leaves`, `q5_fruit` | grep toàn `content/`: các `q5_roots`/`q5_fruit` ở `cay/03`, `cay-moi-tu-canh-tu-cu`, `hoa-va-su-thu-phan` là khoá riêng của bài đó (cùng tên, khác tệp); 0 `same_as` trỏ vào ba khoá của `cay/07`. Đã bỏ | | |
| `cay/05` `q2` | `same_as: learn.explore.explore_eat_leaves` (bó rau muống, Fumikas Sagisavas, CC0, 4:3). Ảnh mía **đã có khoá riêng** `reward.sugarcane_card` (cùng ảnh, crop reward) nên không phải chuyển | A fresh green bunch · Một bó rau xanh tươi | `alt` cũ "Purple sugarcane stalks"; hint cũ "dáng dài, thẳng của cây mía" (R đã đổi). `nem-va-so` `tray_sweet` trỏ lại `reward.sugarcane_card` |
| `nui/06` `q5.q5_stalactites` (thay `q5.q5_cave`) | `Speleothems_in_Lehman_Cave_(GeoDIL_number_-_531).jpg` · Dexter Perkins · CC0, 1626×1072: trần hang đầy nhũ đá mảnh, đầu nhọn rủ xuống, tối; crop 17:10 `0/0/1/0.892`. Khác `explore_rock_icicles` (Rawhiti, nhũ đá trắng ở cửa hang) | Thin pointed rocks hanging from a cave roof · Những khối đá mảnh, nhọn rủ từ trần hang | `alt` cũ "A dark opening in a rocky hill"; `feedback` cũ `q5_cliff`. **R:** alt đề xuất "Sharp, thin shapes in a cave" mơ hồ, dùng alt trên; ảnh còn có **cột đá dưới đất** (măng đá), bé có thể chỉ vào chúng: prompt "long rocks pointing down" cần ảnh đầu nhọn trên trần, thấy rõ (đã xem) |
| `bau/04` `q5.q5_ball` | `Orange_on_the_tree.jpg` · Kylelovesyou · PD, 4288×2848: **một quả cam trên cây giữa lá xanh**, ban ngày, không hình in, không chữ; crop 5:2 `0/0.25/1/0.602`. Không tìm được cam nằm trên cỏ hay bàn (~12 truy vấn) | An orange fruit among green leaves · Quả cam giữa những lá xanh | **Chữ R đã ghi lệch:** `feedback` "An orange sits on the ground." · "Quả cam nằm trên mặt đất." và `alt` "An orange fruit on the grass" sai (cam **trên cây**). Đề xuất `feedback` "An orange grows on a tree." · "Quả cam mọc trên cây." (R sửa, bump đã có); K11: cam sáng, xanh lá, trên cây khác hẳn trăng vàng giữa trời tối |
| `ct/06` giỏ Taste, q6 (bát phở) | ảnh giữ (`The_Big_Bowl`, Andy Li, CC0). Chỉ đổi `note` JSON `nem-va-so.json` q6 "Bát phở bò viên" → "Bát mì nước bò viên" cho khớp md ("A bowl of noodle soup" · "Bát mì nước"). `nam-giac-quan-cua-em.json` (bài 4, `tray_taste` và khối quanh) **không có chữ "phở"** ở `alt` hay `note` nên không đổi (chỉ tên tệp nguồn "The Big Bowl") | A bowl of noodle soup · Bát mì nước (bài 4: A hot bowl of noodle soup) | |

**Nhận lại (lý do từng dòng)**
- `tt/02` `tray.tray_sun` giữ `same_as: explore_sunny`: ứng viên duy nhất (`Glare_of_the_sun_(Unsplash).jpg`, CC0) có Mặt Trời nhỏ ở góc, nặng chữ "cọ"; `places_in_lesson` +1 từ E2 nhận lại.
- `tt/06` `q1_coat`/`q4_coat` (`:351`) và `q1_tshirt`/`q4_tshirt` (`:372`) `option_and_card` 2: không có ảnh dọc CC đạt (áo da HangSavvy lệch "áo ấm dày"; không có áo cộc tay dọc); giấy cắt + ảnh chụp trong cùng một câu xếp thứ tự không ổn. Tester bỏ hai dòng khỏi "→ 0".

**Lệch khung `noi` 24 → 0: từng dòng** (mỗi `vocab.*` có `same_as` đã chép mục gốc cùng nguồn, giấy phép, credit, thêm crop 2:1 trên ảnh gốc, ghi `note` "chép từ …"; `vocab.ice`, `vocab.ocean` chỉ đổi crop). Mở từng crop trên ảnh gốc 1400 px, chủ thể trọn khung trừ mấy dòng ghi dưới (giữ, có lý do):
- trọn khung: `arctic` (băng trôi), `ice`, `polar_bear`, `arctic_fox`, `ocean`, `coral_reef`, `sea_turtle` (kéo crop lên đã thấy đầu), `zebra`, `dry_season`, `huddle`, `seal`, `rainforest`, `treetop`, `sloth`, `hornbill` (đuôi chim cắt, đầu và mỏ trọn), `gibbon`, `fiddler_crab`, `oasis`, `fennec_fox`.
- giữ, có lý do: `deep_sea` (sứa: tua mép dưới cắt, thân sứa trọn); `whale` (mõm sát mép phải, đầu và vây trọn); `crane` (hai đầu sếu trọn, thân cắt ngang bụng); `mud` (rễ đước `tray_mangrove`; ảnh **không thấy bùn** rõ, lệch nghĩa từ có từ trước, không đổi ở đây).
- `vocab.cold` (`noi/08`) đổi ảnh: `View_down_to_shore_of_frozen_Hooker_Glacier_Lake_in_winter.jpg` · Pseudopanax at English Wikipedia · PD; hồ đóng băng, núi tuyết, nắng; vài bóng người rất nhỏ ở xa; crop 2:1 `0/0.2/1/0.75`. Nhờ đó ba thẻ `arctic`/`ice`/`cold` không còn cùng một ảnh băng nổi. `alt` đề xuất: A frozen lake below snowy mountains · Hồ đóng băng dưới những ngọn núi tuyết. Chữ bé nghe tả ảnh cũ (băng nổi): kiểm P/`noi/08`.

**Ba đường dẫn `same_as` Explorer**
- `sinh-vat-song-o-dau/bao-ve-nhung-noi-song-nho` `tray.tray_starfish` → `same_as: tray.tray_starfish`, `lesson: goi-ten-va-nhom-dong-vat/oc-bach-tuoc-va-con-vat-bien` (gốc có nguồn thật, không phải `same_as`, crop 1:1).
- `thoi-tiet-va-cac-mua/mua-lai-ve` `q5.q5_spring` → `same_as: q3.q3_buds`, `lesson: thoi-tiet-va-cac-mua/mua-xuan-va-mua-he`.
- `co-the-cua-em/nem-va-so` `tray.tray_sweet` → `reward.sugarcane_card` (xem trên).

**Để dev, tester**
- Nguồn nên mở lại trang gốc (tôi chỉ đọc giấy phép bằng API Commons): Peniagone, Lightning_Ground_Storm, Bombil 3, Red_Hibiscus_Garden_Flower, Speleothems Lehman 531, Orange_on_the_tree, Hooker lake; `images fetch` đã kiểm giấy phép, cảnh báo tác giả Lehman đã sửa. Cho `cho-duy.md` mục 8.
- Tester mở bằng mắt: mọi khoá bảng trên, 24 `vocab.*` của `noi`, `q4_deep`, `tray_lightning`.
- Việc còn lại cho R (đọc ở bảng): `alt` `explore_bougainvillea`/q1/thẻ/từ; `alt` q3; `feedback` và `alt` cam; `feedback` hoa bí.

### content-editor R vòng 1b (11/12, bổ sung mục "R vòng 1")
Sửa md khớp ảnh thật designer chọn. Chỉ đổi lời: không bump thêm (`bau/04` q5 giữ 3, `cay/07` q3 giữ 2, `nui/06` q5 giữ 3, `cay/07` q1 giữ 1). Không chạy lệnh, không sửa JSON.

| `file` · chỗ | Trước → sau | Chữ bé nghe đổi |
| --- | --- | --- |
| `bau/04` q5 `q5_ball` | `feedback` "An orange sits on the ground." · "Quả cam nằm trên mặt đất." → "An orange grows on a tree." · "Quả cam mọc trên cây."; `alt` "An orange fruit on the grass" → "An orange fruit among green leaves" · "Quả cam giữa những lá xanh". Câu q5 ("It is round and in the night sky.") vẫn phân biệt: cam sáng, xanh lá, trên cây, ban ngày vs trăng giữa trời tối | EN + VI `feedback` (2 clip) |
| `cay/07` q3 | `alt` "Bright flowers with thick leaves" → "A pink and white flower with thin green leaves" · "Bông hoa hồng và trắng với lá xanh mảnh"; `feedback_true` "Look! The petals are bright, not grey." → "Look! The petals are pink and white." · "Em nhìn kìa! Cánh hoa màu hồng và trắng." TF Sai "hard and grey" vẫn rõ (cánh hồng, trắng, mềm); `explanation_correct` "soft and pink" giữ | EN + VI `feedback_true` (2 clip) |
| `cay/07` hoa giấy, 4 khoá (ô, thẻ, q1, từ `colour`) | `alt` "Pink, white and purple flowers on a wall" → "Pink, white and purple flowers among green leaves" · "Hoa hồng, trắng và tím giữa những lá xanh"; `feedback` q1 "These flowers are pink and white." → "These flowers are pink, white and purple." · "Những bông hoa này màu hồng, trắng và tím."; brief ô ghi ảnh chốt, không tường | EN + VI `feedback` q1 (2 clip) |
| `cay/07` ô Colours `fact` | Cân nhắc theo lời dặn: ảnh bụi hoa không có tường, nên đổi "Bougainvillea climbs over walls and gates." · "Hoa giấy leo phủ tường và cổng." → "The flowers grow in big bunches." · "Hoa mọc thành từng chùm lớn." (6 từ, ô 12); ví dụ 3 ô "one wall…" → "one bush can have many colours". `fact` vòng 1 chưa vào TTS nên không có clip bỏ | EN + VI `fact` (2 clip, thay clip vòng 1) |
| `cay/07` q5 `q5_pumpkin_flower` | `feedback` "This flower is all yellow." · "Bông hoa này màu vàng cả bông." → "This flower is yellow." · "Bông hoa này màu vàng." | EN + VI (2 clip, thay vòng 1) |
| `nui/06` q5 | `alt` `q5_stalactites` "Sharp, thin shapes in a cave" → "Thin, sharp shapes high in a dark cave" · "Những khối mảnh, nhọn trên cao trong hang tối" (không dùng "rocks", "hanging" của câu hỏi); `explanation_correct` "…point down from the roof." → "Yes! Stalactites hang down from the roof." · "Đúng rồi! Nhũ đá rủ xuống từ trần hang."; `explanation_wrong` → "The answer is the stalactites. They hang from the roof." · "Đáp án là nhũ đá. Chúng rủ xuống từ trần hang." (ảnh còn măng đá dưới đất; lựa chọn là cả ảnh, giải thích nói nhũ đá ở trần) | EN + VI hai giải thích (4 clip, thay vòng 1) |

Bổ sung 1b (dev A1): `cay/07` ô Colours `examples.2` "it climbs up walls and gates" · "hoa giấy leo lên tường và cổng" → "bunches of flowers on a green bush" · "từng chùm hoa trên bụi cây xanh" (app không đọc, không clip); bảng ghép ý chính `cay/07` (ý 1 → ô 4, ý 2 → ô 3, ý 3 → ô 1 Petals) đã chép vào `cay-quanh-em/_topic.md` cạnh bảng ý chính.

K10 kiểm lại: `cay/07` q1, q5 vẫn dựa câu chính ô Colours; `fact` mới không là chỗ dựa của câu Quiz nào. Hết chữ "tường", "cổng" ở chữ bé nghe `cay/07`; `grep 'on a wall'` `cay/07` = 0.

### dev A1 (11/12)
(dev 11/12, cây làm việc sau P, Q, R (cả 1b), designer vòng 1, ios-dev code; HEAD `40903f4`. Chỉ lệnh đọc + `images fetch --larger` (ghi cache `content/.images`, gitignore); không sửa md/JSON/`tools/`, không tts/build/commit. `pgrep content-cli|xcodebuild` rỗng. **Swap trước 11 616 MiB / 13 312 (free 1 696), sau 11 592 (free 1 720).** Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/S164/A1/` (`validate-*.txt`, `ids.txt`, `bump.py`, `semantic.py`, `clips.mjs`, `clips-new.txt`, `images.txt`, `fetch-*.txt`).)

**Số sau so số trước**
| Mục | Trước | Sau | Ghi chú |
|---|---|---|---|
| `validate` Explorer (`--key-points`) | 0 lỗi, 129 cảnh báo | **0 lỗi, 127** | `key_point_picture` 7 → **5**; `md_needs_check` 74, `topic_play_repeat` 38, `topic_play_variety` 9, `rubric_term_ceiling` 1 không đổi |
| `validate` toàn kho | 0 lỗi, 508 | **0 lỗi, 506** | miễn `>`: 26 chỗ, như trước |
| `ids` | — | **0 id mới, 0 trống** (74 file) | |
| K14 (`terms --group explorer`) | chỉ `ct/03` = 3 | **chỉ `ct/03` = 3** | không bài nào đổi số, không từ thuật ngữ mới ở bài đã sửa (so từng bài với `terms-before.json`) |
| `measure-explorer --fail` | 0 vượt | **0 vượt, exit 0** | 64 bài · 259 ô · 532 màn, số dài nhất như trước |
| `images check` mười thư mục | 64 file · lệch 24 · small 0 · reused 146 | **64 file · lệch 0 · small 0 · reused 146** (`places_in_lesson` 144, `option_and_card` 2, `twice_in_run` 0) | `tt/02` vẫn không −1 (designer nhận lại); `option_and_card` 2 nhận lại |
| `same_as` toàn `content/images/` | 19 chuỗi, 0 chết | **17 chuỗi (Discoverer 16, Scientist 1, Explorer 0), 0 con trỏ chết** (4 354 con trỏ) | khớp mong đợi |

**1. `key_point_picture` 5 dòng, không phải 4 mong đợi**
- Hết: `noi/04:28`, `ct/03:30`, `cay/07:33` (3 dòng cần hết, đã hết). Còn đúng 4 dòng nhận lại: `ct/03:32` (`no_shared_words`, ý 3 → ô 3 "Lungs", 0 từ chung), `ct/05:30` (`same_best_group`, ý 2 → ô 1, ý 3 → ô 4), `noi/08:29` (`same_best_group`), `noi/08:33` (`no_shared_words`, ý 3 → ô 1 "Cold").
- **Dòng thứ 5 MỚI: `noi/04:32` ý 3 `declared_mismatch`** (P tách ý chính 1, 2 và thêm dòng `> Ghép ý chính`, dòng `:34`): dòng đó ghi ý 3 ghép ô 4 "Crane", máy tính điểm `[0, 0, 3, 3]` (ô 3 "Fiddler crab" và ô 4 "Crane" hoà) và app lấy **ô 3**. → **P (content-editor)**: đổi chữ ý 3 hay câu chính ô 4 cho một ô thắng rõ (ví dụ thêm một từ chung với ô 4), hoặc sửa dòng `>` ghi ô 3 nếu chấp nhận; bảng test iOS (mục 2) đã khớp "ô 3", nên nếu sửa chữ thì bảng đổi theo.
- **Bảng ghép ý chính (máy, `validate --key-points`)** để editor chép vào `_topic.md` (ô = số thứ tự ô Học; điểm theo ô trong ngoặc):
| Bài | Ô Học | ý 1 → ô | ý 2 → ô | ý 3 → ô |
|---|---|---|---|---|
| `tt/01` thời tiết hôm nay | Sunny · Cloudy · Rainy · Cold | **1** Sunny (4) | **3** Rainy (5) | **4** Cold (4) |
| `tt/02` mùa xuân, mùa hè | Four seasons · Spring · New leaves · Summer | **1** Four seasons (2) | **2** Spring (3) | **4** Summer (2) |
| `tt/03` mùa thu, mùa đông | Autumn · Winter · Red leaves · Short days | **1** Autumn (5) | **2** Winter (2) | **4** Short days (6) |
| `ct/02` bộ phận bên ngoài | Hands · Elbows and knees · Legs and feet · Working together | **1** Hands (2) | **2** Elbows and knees (4) | **4** Working together (3) |
| `ct/03` bên trong cơ thể | Inside you · Heart · Lungs · Stomach · Brain | **1** Inside you (2) | **2** Heart (3) | **3** Lungs (**0 từ chung**, `kp` nhận lại) |
| `ct/04` năm giác quan | See · Hear · Smell · Taste · Touch | **1** See (2) | **3** Smell (2) | **5** Touch (2) |
| `ct/05` nhìn, ngửi, nghe | See · Smell · Hear · Keep safe | **2** Smell (2) | **1** See (**0 từ chung**, điểm cuối 2 ở ô 4) | **4** Keep safe (2) |
| `ct/06` nếm và sờ | Tastes · Touch · Many senses · Ask first | **1** Tastes (3) | **2** Touch (6) | **3** Many senses (2) |
| `noi/04` rừng ngập mặn, đầm lầy | Mangrove · Swamp · Fiddler crab · Crane | **1** Mangrove (3) | **2** Swamp (4) | **3** Fiddler crab (3, hoà với ô 4; **dòng `>` ghi 4**) |
| `cay/07` hoa nhiều màu | Petals · Shapes · Colours · No flowers | **4** No flowers (2) | **3** Colours (3) | **1** Petals (2: petal, soft) |
- Hai dòng đáng chú ý: `ct/05` ý 1 → ô 2 "Smell" (điểm `[1, 2, 2, 0]`, hoà ô 2 và ô 3 "Hear"; app lấy ô 2), ý 2 → ô 1 "See" (0 từ chung, ô 1 bị bỏ cuối nên nhận); `ct/04` ý 1 → ô 1 "See" (hoà ô 2 "Hear" 2/2, app lấy ô 1), ý 2 → ô 3 "Smell" (hoà ô 4 "Taste"). Hai chỗ hoà này không báo cảnh báo (cùng không "cùng ô" nhưng điểm sát); editor nên biết nếu đổi chữ.

**2. Bảng test iOS (`KeyPointPicturesTests.table`, `QuizWaveOneTests.swift:587`)**: đối chiếu 64 bài Explorer, bài không có hàng = `[1, 2, 3]`: **0 dòng cần đổi** (bảng hiện hành đã khớp máy cho cả 64, gồm `cay/07` [4, 3, 1], `ct/03`, `noi/04` [1, 2, 3], `ct/05` [2, 1, 4]); không có hàng thừa của bài đã bỏ. ios-dev không cần sửa bảng cho vòng 1 (nếu P đổi `noi/04` ý 3 sang ô 4 thì hàng `noi/04` thành [1, 2, 4] và tôi báo lại ở A2).

**3. Số khối `version` bump (`bump.py` + `git show HEAD:`)**: **6 khối, tất cả HEAD + 1:** `bau/04` q5 (2 → 3), `cay/05` q2 (1 → 2), `cay/07` q3 (1 → 2) và q5 (1 → 2), `ct/05` tray (1 → 2), `nui/06` q5 (2 → 3). Khớp danh sách pm. `semantic.py` (so prompt, statement, answer, label, group giữa HEAD và nay ở mọi khối đổi): **không khối nào đổi điều được hỏi, đáp án hay nhãn mà thiếu bump**; mọi khối nhìn thấy khác đều là khối vừa bump (`bau/04` option `q5_ball` nằm trong `q5` đã bump; `cay/07` ba option mới `q5_pumpkin_flower`, `q5_hibiscus`, `q5_bed`, `ct/05` item `tray_lightning`, `nui/06` option `q5_stalactites` đều thuộc khối bump). Số khối bump so mốc: đúng 6.

**4. K14 và từ mới**: không từ thuật ngữ nào thêm vào bài đã sửa (`terms.json` trước/sau trùng từng bài). Các từ pm hỏi: `stalactites` (`nui/06:198`, label+vocab) đã là "tên thấy được, không tính"; `hibiscus` (`cay/07:550`, nhãn option) và `bougainvillea` (`:202`, câu chính ô Colours "Bougainvillea flowers come in many colours.") nằm ở "từ lạ khác" (không tính vào K14, máy chỉ đếm in đậm/vocab/label); `hollow` ở `cay/04:160` là `examples` (app không đọc) và không do ticket này thêm. Tester K14: `bougainvillea` ở câu chính nên xét tên thấy được (hình hoa giấy ở ô). **`cay/07:214` `examples.2.en` "it climbs up walls and gates" còn nguyên** (chữ bé nghe `fact` đã đổi sang "big bunches" ở 1b, `examples` app không đọc): cho R dọn nếu muốn khớp ảnh bụi hoa không có tường.

**5. Ảnh**
- `images check`, `same_as`: như bảng đầu. `option_and_card` 2 (`tt/06:351`, `:372`) và `tt/02` `places_in_lesson` +1 là hai dòng nhận lại của designer.
- **`images fetch --larger` (7 thư mục có thay đổi; không có HTTP 429, 0 lỗi): đã chạy.** Máy không giới hạn ở "5 crop" của designer: cờ `--larger` tải lại bản Commons lớn hơn cho **mọi ảnh trong cache có crop < 1000 px**, nên **59 ảnh** được tải lại (noi 27, nui 15, sv 17, các thư mục khác 0: `noi` kèm cả `q2` 911×683, `tray_in_arctic` 922×808, `explore_herd` 853×853…); `images fetch`: noi 27 tải mới, nui 15, sv 18. Cache `content/.images` (không vào git) nay đổi; ở bước `build`, 59 ảnh này sẽ ra file ảnh mới (hash khác) trong gói, kể cả ảnh bài không đụng tới. Số cảnh báo `image_small` vẫn 0 trước và sau. → pm biết để không ngạc nhiên khi hash gói thay đổi nhiều hơn số bài đổi; lệnh chạy lại không tải gì thêm.
- Còn chưa làm bởi dev: không đụng JSON designer.

**6. Phở, clip, gói**
- `grep -niE 'phở|\bpho\b'` ở chữ bé nghe Explorer (mọi dòng `*.en:`/`*.vi:` trừ `examples`, `image.brief`, ghi chú `>`, `_topic.md`): **0 dòng**. Còn lại chỉ ở ghi chú `>`, `image.brief`, `_topic.md` (bảng Hình dùng chung `co-the-cua-em/_topic.md:304`, `:533`, `:543`, `:638`, `:640`, `:674`, `:729`, `:856` và `ct/06:249`, `:287`, `:568`–`:570`, `:662`) — chưa đồng bộ "súp/mì nước" nên **Q/tester cân nhắc**: đây là `_topic.md` ghi chú, không phải chữ bé nghe.
- **Clip TTS mới (đếm bằng chuỗi sau chuẩn hoá, so HEAD qua `import` ra JSON hai bản, `S164/A1/clips.mjs`; không tính hash cache thật: chưa tính bản chọn seed VI trong `variants.json`, nên số VI là cận trên):** **EN 45, VI 46** (mọi chuỗi khác chuẩn hoá của bản nay mà HEAD không có). Theo chủ đề EN / VI: `cay` 25 / 25, `ct` 9 / 9, `nui` 5 / 5, `gn` 3 / 3, `bau` 2 / 2, `noi` 1 / 2. Danh sách trong `clips-new.txt`. (Số này có thể giảm sau vòng 2: một số chuỗi trùng clip Discoverer/Scientist.)
- **`content/.build/r2-dryrun`: không còn khớp.** Nó và `pack-split/remote` cùng lập ngày 11/12 04:21–04:23 (gói sau SK-163), giống nhau từng tệp (cộng `files.json` của lệnh `publish`); content nay đã đổi, nên **phải dựng lại ở bước `build` 6 bước**, rồi chạy lại `publish --dry-run --out-dir content/.build/r2-dryrun` nếu pm cần số byte.

**7. Bảng lỗi theo chủ → việc**
| Chủ | Việc | Dòng |
|---|---|---|
| **P (content-editor)** | `noi/04` ý chính 3 hoà ô 3/4, dòng `> Ghép ý chính` ghi ô 4 mà máy ghép ô 3: sửa chữ cho ô 4 thắng rõ hoặc sửa dòng `>` ghi ô 3 (và báo A2 đổi hàng test) | `noi/04:32`, `:34` |
| **R (content-editor)** | Dọn `examples.2.en` ("walls and gates", app không đọc) cho khớp ảnh bụi hoa | `cay/07:214` |
| **Q (content-editor)** | `_topic.md` #6 còn "bát phở" ở ghi chú (bảng Hình dùng chung, hình q6, bài 6, ghi chú hình giỏ); chữ bé nghe đã sạch; đồng bộ nếu ticket yêu cầu | `ct/_topic.md:304`, `:533`, `:543`, `:638`, `:640`, `:674`, `:729`, `:856`; `ct/06:249`, `:287`, `:568`–`:570`, `:662` |
| tester | `bougainvillea` ở câu chính ô Colours đứng trước hình hoa giấy: kiểm tên thấy được; `ct/05` ý 1 hoà ô 2/3 và `ct/04` hoà ô 1/2, ô 3/4 (điểm sát) | `cay/07:202`, `ct/05` ý 1, `ct/04` ý 1 và 2 (dòng ý chính trong `## Ý chính`) |
| pm | Nhận số: 5 `key_point_picture` (4 đã nhận + `noi/04:32` chờ P); `images fetch --larger` đổi cache 59 ảnh (hash gói đổi nhiều hơn số bài đổi) | |
| dev (A2/A3) | Chạy lại A2 sau vòng 2 của P/R/Q; `tts` EN+VI (một bản `run-vi.sh`), `build` 6 bước (dựng lại `pack`, `pack-split`, `r2-dryrun`) | |
- Không có lỗi `validate`, `ids`, `measure-explorer`, `terms`; không có việc pipeline (`tools/content-cli`) phải sửa ở A1.

### tester vòng 1 (11/12)
(tester 11/12; cây làm việc sau P, Q, R (1b), designer vòng 1, ios-dev code, dev A1; HEAD `40903f4`. **Không xcodebuild, không simulator** (lượt máy một lần sau build). Chỉ lệnh đọc: `validate`, `measure-explorer`, `images check`, `git diff`, đọc ảnh trong cache `content/.images` (script ở scratchpad `T164/`: ghép bảng ảnh, không ghi vào repo). Không sửa md/JSON/code của ai. `pgrep content-cli|xcodebuild` rỗng trước khi chạy.)

**Máy (tester tự chạy lại, khớp dev A1 trừ `noi/04` đã hết `declared_mismatch`):** `validate content/explorer --min-app-version 0.4.0 --key-points`: **0 lỗi, 126 cảnh báo** = `md_needs_check` 74 · `topic_play_repeat` 38 · `topic_play_variety` 9 · `key_point_picture` **4** (`ct/03:32`, `ct/05:30`, `noi/08:29`, `noi/08:33`) · `rubric_term_ceiling` 1 (`ct/03`); `age_words_en`, `hint_too_long`, `fact_numbers`, `fact_words_en` 0, miễn `>` 11 chỗ. `measure-explorer --fail`: 0 vượt, exit 0 (ô Học dài nhất 15 từ). `git diff -U0 | grep '^+version:'` = **6 khối**, đều HEAD + 1 (`bau/04` q5 2→3, `cay/05` q2 1→2, `cay/07` q3 và q5 1→2, `ct/05` tray 1→2, `nui/06` q5 2→3). `images check`: 146 dòng, `twice_in_run` 0, `option_and_card` 2 (nhận lại). Câu EN mới ≥ 8 từ: chỉ `explanation_wrong` (đã trừ "This is true.") và `alt`; `hint.en` có "?" = 0. Ý chính EN + VI của cả 5 chủ đề đã sửa có đúng trong `_topic.md` (đối chiếu bằng script, 0 lệch).

#### 1. Lỗi theo chủ

| # | Chủ | Mức | Chỗ | Lỗi (kết quả thực tế) → mong đợi |
| --- | --- | --- | --- | --- |
| 1 | **ios-dev** | **chặn lượt máy** | `ScienceKidsUITests/SK163ExplorerE3UITests.swift:127-130`, `:85` (bảng `bumped` có `bau/04 q5`, `nui/06 q5`), `:160`; `SK162ExplorerE2UITests.swift:137` | Dấu kiểm gói cũ sẽ **đỏ** vì nội dung SK-164 đổi: `nui/06` q5 nay prompt "Which picture shows long rocks pointing down?", lựa chọn `q5_stalactites`/`q5_cliff`, đáp án `q5_stalactites`, `version` 3 (test đòi "Which one has space inside rock?", `q5_cave`, version 2); `bau/04` q5 `version` 3 (test đòi 2); `ct/03` ý 2 nay "Your heart pumps blood." (test đòi "You can feel your heart beat."). Ticket tiêu chí "SK161/162/163 kiểm gói xanh" không đạt nếu không sửa. ios-dev đã hứa sửa dấu trước lượt (mục 549) nhưng chưa sửa. |
| 2 | ios-dev | nhẹ | `OneBasketSortStep.swift` (`.background { messageMeasures.id(messageKey) }` + `.onChange(of: messageKey) { messageNeed = nil }`) | Rủi ro thứ tự: khi `messageKey` đổi, hàng đo mới được tạo (`onGeometryChange` báo ngay) rồi `onChange` mới đặt `messageNeed = nil` → có thể xoá số vừa đo, hàng lời rơi về 108 và cắt lại, không có gì đo lại. Chỉ xảy ra khi một view giỏ được dùng lại cho bài/chế độ khác; một bài một view thì không. Gợi ý: đặt `nil` trước khi dựng hàng đo, hay đo bằng `.task(id:)`. Chưa tái hiện (không build). |
| 3 | ios-dev | nhẹ | cùng file | `messageNeed` bắt đầu `nil` (hàng 108) rồi mới nhảy lên ~125 sau lượt layout đầu: khung giỏ mở co ~17–35 pt ngay lúc vào màn. Ghi "trước `reveal`, không chuyển động" chưa chứng minh bằng test nào. Tester xem ảnh `sk164-play-*` và quay màn vào (hoặc đọc log) ở lượt máy. |
| 4 | ios-dev | nhẹ | `OneBasketBubbleFitTests.swift:everyBubbleLinePrintsWhole` | `@Test(.enabled(if: EmbeddedPack.isBuilt && BundledFonts.registered))`: gói chưa build hay phông chưa nạp thì test **bị bỏ qua và vẫn "xanh"**. Lượt máy phải thấy dòng `OneBasketBubbleFitTests: N baskets, M lines measured` trong log (N ≥ 50) mới tính là chạy; không có dòng đó thì ghi "chưa kiểm". Ngoài ra bài `cut` so cao `drawn` (3 dòng, ở bề rộng đã trừ lề) với `whole`, còn `layout.messageRow >= need` là đẳng thức theo cách đặt `need` (không chứng minh hàng thật vẽ đủ): phần chứng minh thật là probe UI `lesson.play.message.first/second`. `ExplorerBatch.bubbleCut` chỉ đo dòng đang hiện lúc mở (`pick_group` của giỏ đầu), không đo `feedback` sai, `group_done`, `messages.done`; ba dòng này chỉ có unit test phủ. Chấp nhận được, ghi để lượt máy đọc đúng. |
| 5 | ios-dev | góp ý | toàn bộ diff `apps/ios` | Chưa type-check (mới `swiftc -parse`); lỗi biên dịch nếu có sẽ hiện ở bước build. iPad không đo (hàng chỉ tăng); iPhone 16e và Slide Over chỉ qua unit test. `testShotsLesson2And5` đã thay bằng `testShotsTwoMoreBasketLessons` đúng dạng `sort_into_groups`, có lý do trong chú thích; pm sửa tên ở tiêu chí App. Không lỗi logic trong `OneBasketLayout.of`: tôi đọc lại số học (trang 740, 4 thẻ: ô kệ chạm sàn 104 (đã ≥ 72), hàng lời = need, giỏ mở cao = 412 − need − 22; `openLeast` 200 chỉ chạm khi need ≳ 190; need lớn nhất có thể là 3 dòng EN + 3 dòng VI + lề ≈ 144 nên không chạm). |
| 6 | **R** | **lỗi** | `bau-troi-ngay-va-dem/01-…md:48` w1 và `:465` q5 (bắt buộc chấm đủ) | **Hai câu trùng ý, ảnh, đáp án, gợi ý.** w1 "The Sun is behind the clouds." (Đúng) và q5 "On cloudy days, the Sun still shines." (Đúng): cùng ảnh `explore_cloudy` (`same_as`), cùng `hint` "Look at the light around the clouds." (`:54` = `:471`), cùng đáp án Đúng. Thêm K10: q5 ghi dựa ô Light ("The Sun lights up the day.", hình tia nắng xuyên **lá**), câu chính không nói gì về mây; điều cần chỉ có ở ô Cloudy của bài *Thời tiết hôm nay* (là Khởi động). Mong đợi: q5 hỏi điều khác ô Light, hay w1 đổi. |
| 7 | R | nhẹ | `bau/01:129` (ô Warm sunshine) + ý chính 2 `:28`, q2 `:353` | K2/K6/K15: một câu chính hai việc ("warms us **and** dries clothes", hai động từ); q2 (hỏi "dries") `explanation_correct` "Yes! Sunshine also keeps us warm." `:353` nói việc kia, không phải lý do (K13). `:313` q1 `explanation_correct` "Sunlight reaches every field and street." cũng là thêm ý, không phải vì sao. |
| 8 | R | nhẹ | `cay/01:112` (ô Seeds `fact`) | K4: "Each seed has a tiny baby plant inside." là so sánh ý bé không thấy (ảnh hạt đậu khô), **không có `> [CẦN KIỂM]` cho so sánh này**; dòng tự chấm SK-163 ghi "có `[CẦN KIỂM]`", nhưng các cờ trong file (`:37`, `:128`, `:150`…) là việc khác. Thêm cờ hoặc bỏ so sánh. `:351` q3 `explanation_correct` chép nguyên câu chính ô ("The root grows down. The shoot grows up.") (K13 nhẹ). |
| 9 | R | nhẹ | `cay/07:33` ý 3 "Petals are bright and soft." | K9: "bright" chưa từng được nói ở ô Học nào (chỉ ở `examples.1` ô Petals mà app không đọc); ô Petals chỉ nói "big, soft pink petals". Ý "soft" nghe được, "bright" thì không. Đổi "bright" thành chữ đã nghe (ví dụ "Petals are big and soft.") hoặc thêm vào câu chính. |
| 10 | R | nhẹ | `cay/07:451` q3 | K11: "These petals are hard and grey." sai quá lộ với ảnh hoa hồng mềm (hai vế sai cùng lúc); ghi nhận, không chặn (DOK 1). Các `> K1–K16` của bài này chỉ còn dòng "Lịch sử" (`:36`), chưa có dòng tự chấm hiện hành cho bản dựng lại (R vòng 1 hứa ghi lại). |
| 11 | R | nhẹ | `bau/04:439` và `image.brief` q5_ball (`:465`) | Còn chữ cũ: dòng `> dựa trên` ghi "quả cam nằm **trên cỏ**" và brief ghi "nằm trên bãi cỏ hay bàn gỗ", trong khi ảnh chốt là cam **trên cây** (`Orange_on_the_tree`; `alt`, `feedback` đã đúng). K11 mỏng: quả cam tròn màu cam cạnh trăng tròn màu cam vàng; chỉ "trời đêm" phân biệt (đủ nhờ lá xanh, ban ngày). |
| 12 | R | góp ý | `nui/06:443,448,524,529` | q3 và q5 cùng ô Stalactites, cùng đáp án "stalactites"; `hint` q3 "Look for rocks that point down." ≈ `prompt` q5 "long rocks pointing down": q3 lộ q5. Đúng chốt pm (ô không dùng bởi q1, q2; mọi ô còn lại đều đã có câu), nên không đòi đổi ô; chỉ đổi lời một trong hai (hint q3 → "Look up at the roof.") để hai câu không nói cùng một chữ. K10: prompt q5 dùng "long", "pointing" (ô nói "hang down"), chấp nhận nhờ ảnh. |
| 13 | **P** | nhẹ | `gn/04:147` fact ô Fish; `gn/01:216` fact ô Wild | K3: tên **dolphin** nằm trong `fact` ô Fish mà ảnh ô là cá chép; **egrets** trong `fact` ô Wild mà ảnh là voọc. Đây đúng loại lỗi ticket vừa trả ở `ct/01` ("Bats and whales…"). P ghi nhận rồi nhận (tên đã gặp ở thẻ Chơi), nhưng thẻ Chơi đứng **sau** Học nên lúc nghe chưa có hình. Chấp nhận nhẹ vì q5/q6 cần đúng dấu hiệu này; ghi `> K3:` rõ như `lon/03` thì nhất quán (hiện chỉ có chữ trong dòng SK-164). |
| 14 | P | nhẹ | `gn/04:549` q6 `explanation_correct` | K13: dấu hiệu bé vừa được dạy ở ô Fish là "cá heo ngoi lên thở", nhưng giải thích đúng vẫn là "A baby dolphin drinks its mother's milk." (từ bài khác). Nên nói điều đã nghe ("A dolphin breathes air, not water."). `gn/04` ô Fish đổi `fact` mà không có `> version giữ 1 (SK-164)` ở ô (chỉ có ở q6). |
| 15 | **Q** | nhẹ | `ct/05` (ô See câu chính `:123`, alt/feedback thẻ), `ct/04` (alt giỏ Taste) | Chỉ đổi lời nhưng **không có** `> version giữ 1 (SK-164)` (tiêu chí "Số khối bump": câu chỉ đổi lời có dòng này); `ct/05` tray bump 2 có ghi. |
| 16 | Q | nhẹ | `ct/_topic.md:127`, `:305`, `:479`, `:742` | Còn "đèn đỏ" như thẻ hiện hành (Chơi 6 thẻ, bảng Tên gọi, ghi chú hình `q3_green` "cùng cỡ ảnh đèn đỏ `q3`", bảng giỏ). Còn "phở" ở `ct/_topic.md` (5), `ct/06` (6), `ct/04` (3) chỉ trong ghi chú, `brief`, từ khoá tìm ảnh (chữ bé nghe 0: grep `phở|pho` mọi dòng `*.en/vi:` trừ `examples`, `brief` = 0). Q nói đang dọn: kiểm lại sau khi xong. `tt/_topic.md:682`, `:743`, `:752` còn nói `festival` như đang dùng (lịch sử, thiếu "đã bỏ"). |
| 17 | Q | nhẹ | `ct/06` q6 | VI "bát súp" (chữ bé nghe) trong khi `alt` và ảnh là "bát mì nước" (một bát mì nước bò viên): lệch nhỏ giữa lời và hình; EN "soup" tạm được. |
| 18 | Q | góp ý | `ct/05:280` feedback thẻ Lightning | "Flash! What should you do?" là câu hỏi **không có câu trả lời trong lời đọc** ("go inside" chỉ ở `examples.3` app không đọc). Trả lời G1: **ổn với bé 5–7** (tia chớp là dấu hiệu quen, chỉ làm thẻ phân loại, không thêm bài dạy an toàn; có `[CẦN KIỂM]`), nhưng bé xếp sai thẻ nghe một câu hỏi mà không ai đáp. Nên nói điều thấy ("Look! A big flash in a dark sky.") hay bỏ "What should you do?". Không chặn. |
| 19 | **designer** | nhẹ | `noi/…/rung-mua-nhiet-doi` ảnh `vocab.zebra` (dòng JSON ghi "trọn khung") | Mở crop 2:1: **mõm và mặt ngựa vằn bị cắt ở mép trái**, không trọn khung như bảng "trọn khung" ghi. Đổi crop sang trái hơn hay giữ lệch và ghi vào danh sách giữ. `vocab.mud` (rễ đước, không thấy bùn) lệch nghĩa từ có từ trước: K3 sót, designer đã ghi nợ; `vocab.huddle` tối, đầu hàng sau cắt (nhận ra chim cánh cụt nhờ hàng trước, tạm được). |
| 20 | designer | nhẹ | `cay/07` 4 khoá hoa giấy (`Bombil 3`) | Ảnh là hoa **hồng đậm/magenta và trắng**; `alt`/`feedback` ghi "hồng, trắng và **tím**" ("purple" không rõ trong ảnh, bé gọi magenta là hồng). Câu chính "many colours" chỉ thấy hai màu. Sửa chữ "hồng và trắng" (R) hoặc chọn ảnh có tím rõ. |
| 21 | designer | nhẹ | `tt/_topic.md:388` | "`explore_tet` số chỗ dùng → designer đếm lại" chưa ai đếm (designer vòng 1 không nhắc). |
| 22 | designer | góp ý | 14 `q4_*` SK-163 | Xem mục 3. Hai ảnh yếu: `song-va-ho` `q4_lake` (Mount Hood, núi tuyết to ở giữa, dễ đọc là "núi" trong câu xếp hồ, biển, ao), `lon/01` `q4_old` (chó nằm nghỉ, mõm nhạt, không rõ "già"). |
| 23 | dev | — | A1 | Không lỗi. Số A1 khớp máy; mục 5 ("59 ảnh tải lại `--larger`, hash gói đổi nhiều") ghi nhận cho pm. Còn chờ A2 (sau vòng 2) và A3. |

**Không có lỗi chặn ở nội dung, ảnh, JSON.** Chặn duy nhất: dòng 1 (test cũ đỏ).

#### 2. Lưới K1–K16, ngưỡng Explorer (T = trượt; ô T có `file:dòng`)

| Bài | K1 | K2 | K3 | K4 | K5 | K6 | K7 | K8 | K9 | K10 | K11 | K12 | K13 | K14 | K15 | K16 | Kết luận |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `cay/01` | Đ | Đ | Đ | T nhẹ `:112` | Đ | Đ | Đ | Đ | Đ | Đ | Đ | Đ | T nhẹ `:351` | Đ (1: sprout) | Đ | Đ | Đạt, 0 T nặng; 2 T nhẹ |
| `bau/01` | Đ | T nhẹ `:129` | Đ | n/a | Đ | T nhẹ `:129` | Đ | Đ | Đ | **T `:465`** | Đ | T nhẹ `:471` (trùng w1) | T nhẹ `:313`, `:353` | Đ | T nhẹ `:129` | Đ | **Chưa đạt: K10 (nặng) q5**, kèm trùng w1 (dòng 6) |
| `cay/07` | Đ | Đ | Đ (alt "tím" nhẹ) | Đ (n/a) | Đ | Đ | Đ | Đ | T nhẹ `:33` | Đ | T nhẹ `:451` | Đ | Đ | Đ (≤ 2: petal, colour; fern, bougainvillea, hibiscus là tên thấy được) | Đ | Đ | Đạt, 0 T nặng; 2 T nhẹ + thiếu dòng tự chấm hiện hành |

Ghi chú theo cột: K3 `cay/01` đạt vì ô Shapes `fact` nay nói hạt mít đúng ảnh (đống hạt mít, `alt` "Big jackfruit seeds"; w2 đã cho bé xem quả mít trước Học); K3 `cay/07` ô Colours câu chính "many colours" nay có ảnh hai màu (trắng, hồng đậm) thay ảnh một màu, `fact` "grow in big bunches" thấy trong ảnh; K5 cả ba bài có `> Câu hỏi trục` và ô cuối trả lời; K6 ô Học ≤ 15 từ (`measure-explorer` 0 vượt, `cay/01` ô 4 đúng 15), câu hỏi ≤ 8 từ, hint không "?"; K10 `cay/07` q1 (ô Shapes, Colours), q3 (ô Petals), q5 (ô Colours, ảnh luống hoa nhiều màu thấy rõ), q4 (ô Petals) đều có dòng `> dựa trên` và chữ cần ở câu chính; K11 `cay/07` q5: ba hình khác nhau rõ (luống hoa nhiều màu, hoa bí vàng, dâm bụt đỏ), không cặp nào cùng dấu hiệu; K14 theo máy (`rubric_term_ceiling` chỉ `ct/03`); K16 0 chữ số.

**Chưa chấm đủ 16 cột (nêu thẳng):** `noi/04` (ý 1, 2 đổi) và `ct/03` (ý 2 đổi) chỉ soát K8, K9, K10, K4, K12 và dòng ghép; tiêu chí "mọi bài đổi ý chính chấm đủ" còn thiếu hai bài này: **vòng 2**, sau A2. Kết quả phần đã soát: `noi/04` ý 1 "Mangrove water is salty." (4 từ) ghép ô Mangrove, ý 2 "Swamp water is fresh, like a pond." (7 từ, so sánh có sẵn ở ô Swamp) ghép ô Swamp, dòng `> Ghép ý chính` khớp máy (`declared_mismatch` hết); `ct/03` ý 2 "Your heart pumps blood." ghép ô Heart (3 từ chung), ý 3 nhận có dòng `> K8, K9 (nhận, SK-164)` lý do bốn cách thử.

**Soát K3, K10, K11, K12, K13 các bài còn lại của ticket (từng dòng so với dòng nợ):**

| Dòng nợ | Kết quả |
| --- | --- |
| `gn/01` q5 (cò), K10 | **Hết nợ** (dấu hiệu ở `fact` ô Wild `:216`, dòng `> dựa trên` trỏ đúng). Còn T nhẹ K3 (dòng 13). |
| `gn/04` q6 (cá heo), K10 | **Hết nợ**: `fact` ô Fish + câu chính ô Gills; hint mới "Remember how fish breathe." không "?", không tên đáp án, không nói Đúng/Sai (K12 Đ). T nhẹ K3, K13 (dòng 13, 14). |
| `noi/04` `key_point_picture` | **Hết** (4 → mỗi ý một ô; `:28`, `:32` không còn cảnh báo). |
| `noi/05` ô Deep sea một ý | **Hết nợ**: "The deep sea is dark and cold." (6 từ, ô 13); q2, q4, q5, q6 trích đúng câu mới (K10 Đ); còn 3 `[CẦN KIỂM]` biển sâu (không thêm cờ mới). |
| `noi/_topic.md` `herd` | **Hết** (`:320` "~~herd~~ đã bỏ", `:379` `dry_season`, `:622` hàng q3 theo `06:387`). |
| `ct/03:30` | **Hết**. `ct/03:32`, `ct/05:30` nhận lại có lý do ghi trong file (Q) và Quyết định pm. |
| `ct/05` Red light (G1) | **Hết**: Lightning (xem dòng 18). `grep -i 'red light\|đèn đỏ'` ở chữ bé nghe = 0. K10 q3–q6 đúng (q3 dựa `fact` xoài chín, không đổi). |
| `ct/01:192` (K3) | **Hết**: `fact` "Your hair is like a cat's fur." nói điều thấy ở ảnh bạn nhỏ (tóc) và ô Hair or fur ngay trước; `[CẦN KIỂM]` mới ghi. |
| `ct/06` G5 | **Hết** ở chữ bé nghe (0 dòng); hint q1 "Think of a fruit you squeeze into water." không tên "lime" (K12 Đ); xem dòng 16, 17. |
| `cay/01:136` (K3) | **Hết**: xem lưới. |
| `cay/05:153` (K3) | **Hết**: `fact` "Water spinach stems are hollow inside." khớp ảnh bó rau muống (thân thấy rõ; "rỗng" là điều thêm, có `[CẦN KIỂM]`); q2 dựng lại (bump 1→2) dựa câu chính ô, hình bó rau muống (đã xem trong cache, đúng vật); K13 `explanation_wrong` "This is true. We eat the stems and leaves." chép câu hỏi (T nhẹ, cùng dạng với toàn kho, không chặn). |
| `cay/07` (ý chính 3, q3, q5, `:198`) | **Hết**, xem lưới + dòng 9, 10, 20. |
| `lon/03:192` (K3) | **Nhận lại đúng**: có dòng `> K3:` tiền tố đúng, lý do (q5, w1 bài 4 dựa; rùa có hình ở giỏ Chơi). Soát K10: q5 `> dựa trên` vẫn khớp câu chính (không đổi chữ). |
| `nui/05:175`, `nui/06:154` (G1) | **Nhận lại đúng**: `> G1:` tiền tố đúng; lý do SK-061 quyết định 3 + Quyết định 22, 29, 46; Quiz không dựa vào `fact`. (Lý do thật là quyết định cũ, không phải "Quiz dựa vào" như ngoặc đơn ở tiêu chí; pm xác nhận trong Quyết định.) |
| `nui/06` q5 (K5) | Q5 không còn lặp q1 (chuyển ô Stalactites, bump 2→3, `alt` không dùng "rocks", "hanging"). Xem dòng 12. |
| `bau/04` q5 (hình in) | Ảnh bóng đã bỏ; cam trơn, không hình in, không chữ. Dòng 11. |
| `tt/05` `festival` ghi chú | **Hết** (`:630` đã bỏ; còn dòng lịch sử ghi "đã bỏ"). |

#### 3. Mở bằng mắt (cache `content/.images`, ghép bảng 4 cột; mỗi ảnh một kết luận)

| Ảnh | Kết luận |
| --- | --- |
| `noi/05` `q4_deep` Peniagone (NOAA, PD) | **Đạt.** Hải sâm trong suốt màu cam đào trên nền đen hoàn toàn; hết "tuyết", "sao bay". Đọc được là "tối"; trông hơi như vật trên phông đen (không thấy nước) nhưng đủ phân biệt hai thẻ kia (mặt nước). `alt` md "A see-through sea cucumber in dark water" khớp. |
| `ct/05` `tray_lightning` (CC0) | **Đạt.** Một tia chớp lớn trắng xanh trên mây tối, không người, không chữ, crop vuông trọn; hợp thẻ giỏ Danger. |
| `cay/07` hoa giấy (`explore_bougainvillea`, `q1_bougainvillea`, `tray_`, `vocab.colour`) | **Đạt có T nhẹ** (dòng 20): hoa hồng đậm và trắng giữa lá xanh, không cam không vàng (q1 "yellow petals" còn một đáp án); "tím" không rõ. Bốn crop cùng ảnh: Học vuông trọn, q1 5:2 thấy cả hai màu, từ 2:1 ổn. |
| `cay/07` `q3` (hoa mười giờ, `explore_look`) | **Đạt.** Hoa hồng pha trắng, cánh nếp mềm, lá kim mảnh; `alt` mới "pink and white flower with thin green leaves" khớp; khác hẳn câu nói "hard and grey". |
| `cay/07` `q5_bed`, `q5_pumpkin_flower`, `q5_hibiscus` | **Đạt.** Luống hoa nhiều màu rõ; hoa bí vàng (có mẩu hoa đỏ nhỏ sau lá, `feedback` "is yellow" đã sửa đúng); dâm bụt đỏ một màu. Ba hình khác nhau rõ, không trùng hình câu khác. |
| `cay/05` q2 bó rau muống | **Đạt.** Ba bó rau muống, thân dài xanh và lá rõ; hết mía. |
| `nui/06` `q5_stalactites` (CC0) | **Đạt có lưu ý.** Trần hang đầy nhũ đá mảnh rủ xuống; trong khung còn cột đá/măng đá đứng ở giữa và dưới đất (bé có thể chỉ vào đó); giải thích đã nói "từ trần hang". `q5_cliff` (vách đá đứng thẳng, trời xanh) khác rõ. Ảnh q3 (`q3_icicles`) rõ hơn ảnh q5. |
| `bau/04` `q5_ball` → cam (PD) | **Đạt có lưu ý** (dòng 11): quả cam nguyên, lá xanh, ban ngày, không hình in, không chữ (hết sọ-xương chéo). Cạnh `q5_full` (trăng cam vàng trên nền đen) hai hình đều tròn màu cam; nền quyết định. |
| `noi/08` `vocab.cold` (hồ đóng băng) | **Đạt.** Hồ băng dưới núi tuyết, vài chấm người rất nhỏ ở xa; khác hẳn băng trôi/tảng băng của `arctic`, `ice`. |
| Mẫu 24 thẻ `vocab.*` `noi` crop 2:1 (đã mở 24/24) | Trọn khung: `arctic`, `ice`, `polar_bear`, `arctic_fox`, `ocean`, `coral_reef`, `sea_turtle`, `dry_season`, `seal`, `rainforest`, `treetop`, `sloth`, `hornbill`, `gibbon`, `fiddler_crab`, `oasis`, `fennec_fox`. **T nhẹ:** `zebra` (mõm cắt mép trái, dòng 19), `huddle` (tối). Bốn cái giữ lệch có lý do: `deep_sea` (tua sứa cắt, thân trọn: **đạt**), `whale` (mõm sát mép, vẫn trọn đầu và vây: **đạt**), `crane` (hai đầu sếu trọn, thân cắt ngang: **đạt**), `mud` (**lệch nghĩa**: rễ đước, không thấy bùn: K3 nợ cũ, ghi nhận). |
| 14 `q4_*` SK-163 (`cay` bud, trunk, roots, sunflower; `lon` ducklings, caterpillar, old, born; `nui` rocky, sandy, plain, mountain ×2, hill, fields, lake, sea, `hang-dong` plain: mở 18 ảnh) | **Đạt cả**, đúng vật, rõ, không chữ. Lưu ý nhẹ: `q4_old` chó nằm nghỉ, mõm nhạt, chưa rõ "già" (đúng như designer ghi); `q4_lake` núi tuyết quá nổi trong câu xếp hồ, biển, ao; `q4_sandy` có vài người rất nhỏ ở xa; `q4_bud` nụ hoa bí xanh trên tường gạch, hơi giống quả non. |
| `lon/01` `q5_old_tree` | **Đạt.** Gốc đa to, rễ phụ nhiều, tán thấp: đọc được "cây già". |
| `lon/02` `q2_calf` | **Đạt.** Nghé xám đứng cả thân trên cỏ, con diệc trắng ở trước làm thước, crop 5:2 trọn. (Chưa xem trong app, chờ lượt máy.) |
| Nguồn, giấy phép | Mọi ảnh mới trong `git diff content/images`: CC0, PD, CC BY 2.0/2.5/3.0/4.0, đủ `title`, `author`, `license`, `license_url`; không AI. **Trang gốc chưa mở bằng trình duyệt** (designer đọc giấy phép qua API Commons): pm đưa `cho-duy.md` mục 8 tên 7 ảnh (Peniagone, Lightning Ground Storm, Bombil 3, Red Hibiscus Garden Flower, Speleothems in Lehman Cave, Orange on the tree, Hooker Glacier Lake) cùng `Sarus Crane`, `Vulpes zerda`… (24 ảnh `vocab` chép mục gốc, cùng nguồn). |

#### 4. Tiêu chí ticket đọc được (đạt / chưa)

- **Bước 0:** đạt (bảng nợ, quyết định pm, bảng `topic_play_*` mười chủ đề).
- **Nội dung:** `key_point_picture` 7 → **4**, mỗi dòng còn lại có lý do (đạt; `cay/07:33` hết). `cay/07` ý 3 (≤ 8 từ, G1, không phủ định, máy ghép ô Petals, q3 q5 bump): đạt, chấm đủ: đạt, dòng 9–10 nhẹ. K3 từng dòng: đạt (5/5). phở 0, Red light thay, hai `fact` an toàn nhận có `> G1:`: đạt. `gn/01`, `gn/04`, `noi/05`: đạt. `_topic.md` khớp, `herd|festival`, luật bờ biển, TEMPLATE: **đạt** (còn dòng 16 nhẹ, Q đang dọn). **Chấm đủ K1–K16:** đạt `cay/01`, `cay/07`; **chưa đạt `bau/01`** (K10 q5, dòng 6); **thiếu `noi/04`, `ct/03` (vòng 2)**.
- **Máy kiểm:** `validate` 0 lỗi, `age_words_en`/`hint_too_long`/`fact_*`/`rubric_*` 0, `measure-explorer` 0 vượt: đạt. K14: chỉ `ct/03` vượt (3), không bài nào tăng; "Discoverer, Scientist trùng byte" chưa tự chạy (tin dev A1). Số khối bump 6, HEAD + 1: đạt; `ids` 0 trống: tin dev A1. `> version giữ 1 (SK-164)`: **thiếu** ở `ct/05`, `ct/04`, `gn/04` ô Fish (dòng 14, 15).
- **Ảnh:** lệch khung 24 → 0 (đạt, mười thư mục), `image_small` 0; `option_and_card` 2 và `tt/02` −1 **nhận lại** (pm chốt bước 0, lý do từng dòng ở designer vòng 1: đạt theo nhận); same_as Explorer 2 → 0 (tester xem lại hai con trỏ: `tray_starfish` → `tray.tray_starfish` của `oc-bach-tuoc` (gốc không phải `same_as`), `q5_spring` → `q3.q3_buds` (gốc thật); `tray_sweet` → `reward.sugarcane_card`); "toàn kho 19 → 17", "con trỏ chết 0" lấy theo dev A1, chưa tự đếm. Mở ảnh bằng mắt: xong (mục 3).
- **App, TTS, build, máy:** **chưa kiểm** (không build ở vòng này): `KeyPointPicturesTests`, UI test SK164, SK161–163, `testShotsTwoMoreBasketLessons`, hai giỏ nhãn dài VI, SK-121 (`.app` Debug, `GET`). Việc phải làm trước lượt: dòng 1. Tiêu chí SK-121 phần đọc code: `requestsAreBareGets` + `manifestRequestIsBareConditionalGet` mới (đọc, hợp lý, header ⊆ accept/accept-encoding/accept-language/user-agent + `if-none-match`/`if-modified-since`); đo thật để lượt máy.
- **Kết thúc:** `cho-duy.md` **chưa có** SK-164: pm cộng mục 8 (7 ảnh Commons, trang gốc chưa mở; không chặn), mục 9 `[CẦN KIỂM]` mới (4): `ct/01` tóc người giống lông mèo; `ct/05` thấy tia chớp thì vào nhà; `cay/05` thân rau muống rỗng; `noi/05` biển sâu tối và lạnh (gộp, nguồn NOAA chưa mở); cộng số clip VI mới còn cờ sau TTS.

#### 5. Việc trả lại (vòng 2)
- **ios-dev (trước lượt máy):** dòng 1 (bắt buộc); dòng 2–4 nên xử lý nhanh (đặt `nil` đúng chỗ; đọc log đúng dòng in của `OneBasketBubbleFitTests`).
- **R:** dòng 6 (bắt buộc: `bau/01` q5 hay w1), 7–12.
- **P:** dòng 13, 14 (tuỳ chọn, có thể nhận lại bằng `> K3:`). **Q:** dòng 15–18.
- **designer:** dòng 19–22 (zebra là việc duy nhất có thể sửa nhanh bằng crop).
- **Tester vòng 2:** chấm đủ `noi/04`, `ct/03`, và `bau/01` sau sửa; soát lại diff vòng 2 (K10 sau mọi sửa chữ), `grep` đèn đỏ/phở/`version giữ`, rồi một lượt iPhone 16.

### content-editor P vòng 2 (11/12)
Nháp AI, chưa chạy máy. Trả dòng 13, 14 của tester.

| `file:dòng` | Trước → sau | Chữ bé nghe đổi (TTS) |
| --- | --- | --- |
| `gn/01:216-217` ô Wild `fact` | "Doucs and egrets find their own food." · "Voọc và cò tự tìm lấy thức ăn." → "Doucs and other wild animals find their own food." (9 từ) · "Voọc và các con vật hoang dã khác tự tìm lấy thức ăn." Hết tên "egrets" trên ảnh voọc (K3); cò ở q5 là chỗ áp dụng (DOK 2). `> dựa trên` q5 trỏ `fact` mới + câu chính ô; `> version giữ 1 (SK-164)` ở ô và q5 | EN + VI (2 clip, thay clip vòng 1) |
| `gn/04` q6 `explanation_correct`, `explanation_wrong` | "A baby dolphin drinks its mother's milk." · "Cá heo con bú sữa của cá heo mẹ." → "A dolphin breathes air, not water." · "Cá heo thở bằng không khí, không thở dưới nước."; wrong "This is false. A baby dolphin drinks milk." → "This is false. A dolphin breathes air." · "Câu này sai. Cá heo thở bằng không khí." `feedback_true` giữ. Dấu hiệu khớp `fact` ô Fish và câu chính ô Gills (K13) | EN + VI cả hai (4 clip) |
| `gn/04` ô Fish | giữ `fact` "A dolphin comes up to breathe air."; thêm `> version giữ 1 (SK-164)` ở ô (dòng 14) và `> K3 (nhận, SK-164): …` (cá heo có hình ở q6 và thẻ Chơi bài hai) | không |

Clip mới vòng 2: 3 EN + 3 VI (`gn/01` fact 1; `gn/04` q6 giải thích đúng, sai); clip `gn/01` fact của vòng 1 chưa sinh nên không thừa. Không `[CẦN KIỂM]` mới. Tester kiểm lại K10 q5 `gn/01`, K13 q6 `gn/04`.

### content-editor Q vòng 2 (11/12)
Nháp AI, chưa chạy máy. Trả tester dòng 15–18; không bump thêm.

| `file:dòng` | Trước → sau | Chữ bé nghe đổi (TTS) |
| --- | --- | --- |
| `ct/05` thẻ Lightning `feedback` (dòng 18) | "Flash! What should you do?" · "Chớp sáng kìa! Em nên làm gì?" → "Lightning! Go inside." (3 từ) · "Có chớp! Vào nhà thôi." (câu kể, không câu hỏi bỏ lửng; không chứa "danger", "safe") | EN + VI (2 clip, thay bản vòng 1) |
| `ct/06` q6 VI (dòng 17) | `explanation_correct.vi` "Khi ăn bát súp, …" → "Khi ăn bát mì nước, em vừa nhìn, vừa ngửi, vừa nếm."; `feedback_true.vi` "…mùi món súp khi em ăn." → "Mũi em ngửi được mùi của bát mì nước khi em ăn." EN giữ "soup" (đúng nghĩa chung, tester nhận) | VI 2 clip |
| `ct/05` (dòng 15) | thêm `> version giữ 1 (SK-164)` (ô See câu chính; thẻ nằm trong khối `tray` đã bump 2) | không |
| `ct/04` (dòng 15) | thêm `> version giữ 1 (SK-164)` ở `alt` giỏ Taste; ghi chú Chơi "bát phở nóng" → "bát mì nước nóng" | không |
| `gn/04` ô Fish | **Không sửa (việc của P)**: P vòng 2 đã ghi thêm `> version giữ 1 (SK-164)` ở ô Fish (dòng 786 mục P vòng 2); tôi chỉ nhắc tester kiểm lại | không |
| `ct/_topic.md:72, 127, 151, 305, 479, 742, 810, 845, 906, 907, 934` | "đèn đỏ" → "tia chớp" ở chỗ hiện hành; dòng lịch sử giữ kèm "[đã bỏ/trước là đèn đỏ, SK-164]"; `:479` `q3_green` sửa thành xoài xanh (stale từ SK-162); `:640` VI "bát mì nước" | không |
| `tt/_topic.md:682, 743, 752` | thêm "[Lịch sử; `festival` đã bỏ ở SK-162, nay `cold`]" (dòng 720, 722 vốn đã ghi "bỏ") | không |

`tt/_topic.md:388` `explore_tet`: chép số designer vòng 2 đếm = 3 chỗ toàn Explorer (`tt/05` ô Học và `q3_tet`; `cay/07` `tray_apricot`), bỏ số 5 cũ và `festival`. Việc còn mở cho Q: không.

Clip mới của Q vòng 2: EN 1 (`ct/05` feedback thẻ), VI 3 (`ct/05` feedback thẻ, `ct/06` explanation_correct, feedback_true).

### designer vòng 2 (11/12)
Nháp AI. Chỉ sửa JSON ảnh; không md, build, tts, commit.
- **Dòng 19 `vocab.zebra`** (`noi/06`, `dong-co-xavan.json`): crop 2:1 cũ cắt mõm vì tôi giới hạn trong crop gốc của thẻ Chơi. Mở ảnh gốc 1920×1280 và cắt rộng hơn: `0.22/0.22/0.6/0.45` (1152×576 px). Đã `images fetch`, mở lại: thấy trọn mõm, hai tai, cổ, thân trên; chân cắt (giữ, ghi trong `note`). Nhớ đổi dòng "trọn khung" của bảng thành có điều kiện "chân cắt".
- **Dòng 20 hoa giấy** (`Bombil 3`): đồng ý với tester, ảnh là hồng đậm (magenta) và trắng, tím không rõ. Trong JSON chỉ còn chữ "tím" ở `note` của ba khoá (`explore_bougainvillea`, `q1_bougainvillea`, `vocab.colour`); đã sửa `note` thành "trắng và hồng đậm". `alt` nằm ở md (R): đề xuất "Pink and white flowers among green leaves" · "Hoa hồng và trắng giữa những lá xanh" (bỏ "purple", "on a wall"); `feedback` q1 "These flowers are pink and white." đã đúng. Không đổi ảnh: hai màu rõ đủ cho "many colours" của q5 ở ô Colours; nếu R muốn thấy ba màu thì phải chọn ảnh khác (nói lại để tôi tìm).
- **Dòng 21 `explore_tet` (Q chép vào `tt/_topic.md:388`):** số chỗ dùng đếm từ JSON `muoi-hai-thang.json` và md `05`: **2 chỗ trong `tt/05`** (ô Học nhóm `explore_tet`, lựa chọn `q3_tet`; `images check` không báo `places_in_lesson` cho ảnh này) + **1 chỗ ngoài** (`cay/07` `tray.tray_apricot` `same_as: explore_tet`) = **3 chỗ toàn Explorer**. Bỏ chữ "5" cũ và "từ `festival`" (từ đã bỏ). Bài khác của `thoi-tiet-va-cac-mua` không trỏ khoá này.
- **Kiểm sau sửa:** `images check` mười thư mục: 64 file chọn ảnh · lệch khung 0 · `image_small` 0 · `twice_in_run` 0 · `places_in_lesson` 144 · `option_and_card` 2 (nhận lại); quét toàn `content/images/`: `same_as` chết 0, chuỗi 17, Explorer 0.

### content-editor R vòng 2 (11/12)
Nháp AI, không chạy lệnh, không sửa JSON. Trả tester dòng 6–12 và 20. Bump (so HEAD): `bau/01` q5 1 → 2 (dựng lại); chỗ khác chỉ đổi lời, có `> version giữ 1 (SK-164)`.

| `file:dòng` | Trước → sau | Chữ bé nghe đổi (TTS) |
| --- | --- | --- |
| `bau/01` q5 (dòng 6, **chặn**) | "On cloudy days, the Sun still shines." · "Những ngày nhiều mây, Mặt Trời vẫn chiếu sáng." (Đúng, ô Light, hình `explore_cloudy`, trùng w1) → "Plants grow well in a dark cupboard." · "Cây lớn tốt trong tủ tối." (TF **Sai**, DOK 2; `> dựa trên ô Plants need sun`, câu chính "Plants grow well in the sunshine."; hình `explore_plants` luống rau trong nắng để bé nhìn và bác). hint "Look at where these plants stand." · "Em nhìn xem những cây này đứng ở đâu nhé." (khác hẳn w1); đúng "These plants grow out in the sun." · "Những cây này lớn ngoài nắng."; sai "This is false. Plants need sunshine to grow." · "Câu này sai. Cây cần nắng để lớn."; `feedback_true` "Look! These plants stand in bright sunshine." · "Em nhìn kìa! Những cây này đứng giữa nắng sáng." w1 giữ. **bump 1 → 2** | EN + VI: prompt, hint, hai giải thích, `feedback_true` (5 + 5, thay cả bộ q5 cũ) |
| `bau/01` q1, q2 `explanation_correct` (dòng 7, K13) | q1 "Yes! Sunlight reaches every field and street." → "Yes! Its light reaches the whole sky." · "Đúng rồi! Ánh sáng của nó chiếu khắp bầu trời."; q2 "Yes! Sunshine also keeps us warm." → "Yes! Warm sun dries wet clothes." · "Đúng rồi! Nắng ấm làm khô quần áo ướt." | EN + VI (4 clip) |
| `bau/01` ô Warm sunshine một ý (dòng 7) | **Không tách** (nhận lại): câu chính "Sunshine warms us and dries clothes." gắn ý chính 2, ghép ô máy (`sunshin, warm, dri`), q2 và q4 dựa "dries clothes"; tách đổi ý chính, q2, q4, `_topic.md` và bảng ghép (không dễ, rủi ro `key_point_picture`). K13 đã sửa ở trên | không |
| `cay/01` ô Seeds `fact` (dòng 8) | thêm `> [CẦN KIỂM]` K4 cho "cây con tí hon trong hạt"; nguồn Kew, NYBG ở dòng ngay dưới. `:351` q3 `explanation_correct` chép câu chính (K13 nhẹ): không sửa | không |
| `cay/07` ý chính 3 (dòng 9) | "Petals are bright and soft." · "Cánh hoa tươi và mềm." → "Petals are big and soft." · "Cánh hoa to và mềm." (cả ba chữ `petals`, `big`, `soft` bé đã nghe ở câu chính ô Petals; máy ghép ô Petals, 3 từ chung thay 2). Đồng bộ `_topic.md` `:208`, `:516`, dòng ghép; q3 `> dựa trên` | EN + VI ý 3 (2 clip, thay bản vòng 1) |
| `cay/07` q3 (dòng 10) | giữ "hard and grey" (K11 ghi nhận, không chặn). Dòng tự chấm hiện hành: tôi để tester ghi (lịch sử `:36` giữ). `explanation_correct` giữ | không |
| `cay/07` hoa giấy 4 khoá (dòng 20) | bỏ "tím · purple": `alt` "Pink and white flowers among green leaves" · "Hoa hồng và trắng giữa những lá xanh" (ô, thẻ, q1, từ `colour`); `feedback` q1 "These flowers are pink and white." · "Những bông hoa này màu hồng và trắng."; brief ô "ảnh chốt: hồng đậm và trắng". `fact` không nhắc tím | EN + VI `feedback` q1 (2 clip, thay bản 1b) |
| `bau/04` q5 (dòng 11) | dòng `> dựa trên` "quả cam nằm trên cỏ" → "quả cam trên cây giữa lá xanh ban ngày"; brief `q5_ball` bỏ "trên cỏ hay bàn gỗ", ghi ảnh chốt `Orange_on_the_tree` | không |
| `nui/06` q3 hint (dòng 12) | "Look for rocks that point down." · "Em tìm những khối đá chĩa xuống dưới nhé." → "Look up at the roof." · "Em nhìn lên trần hang nhé." (hết trùng `prompt` q5); `version` q3 giữ 1 | EN + VI (2 clip) |

**Cập nhật theo designer:** `bau/01` q5 dùng khoá riêng `q5.q5_sunny_plants` (ruộng ngô xanh trong nắng, CC BY 2.0); md đã đổi brief, `alt` "Green corn growing in the sunshine" · "Cây ngô xanh mọc dưới nắng", dòng `> dựa trên` và ghi chú; hint, giải thích, `feedback_true` không nói "luống rau" nên giữ; dòng việc designer bên dưới đã được thay bằng khoá này.
**Việc designer (đã thay, giữ làm lịch sử):** `bau/01` mục `q5` hiện `same_as` `explore_cloudy`: trỏ lại `explore_plants` (cùng crop khung 4:3 hay như `q3_veg`, `alt` "Rows of green vegetables" · "Luống rau xanh mướt"); `explore_cloudy` chỉ còn w1. Kiểm `twice_in_run` với q3 (`q3_veg` cùng ảnh, không liền nhau).
**Lưu ý tester:** K10 q5 `bau/01` mới (dựa câu chính ô Plants, hình luống rau); K12 hint q5 ≠ hint w1; q5 TF Sai nên bộ TF của bài là q2 Đúng, q5 Sai, q6 Sai. Clip mới của R vòng 2: EN khoảng 14, VI khoảng 14.
- **`bau/01` q5 (R vòng 2):** `q5` (`mat-troi-cho-anh-sang-va-hoi-am.json`) đổi `same_as: learn.explore.explore_cloudy` (bài 1 `thoi-tiet`) → `same_as: learn.explore.explore_plants` (gốc có nguồn thật, không chuỗi); `alt` theo md. `images check` `bau-troi-ngay-va-dem`: 6 file · lệch khung 0 · `twice_in_run` **0** (q3 dùng `w1`, q3_veg là lựa chọn) · `option_and_card` 0. **`places_in_lesson` 12 → 13**: `explore_plants` nay ở 4 chỗ của bài (ô Học, `tray_grow`, `q3_veg`, `q5`; trần 3). Tôi không có ảnh luống rau thứ hai; nếu pm muốn 0 tăng thì đổi `tray_grow` hoặc `q3_veg` sang ảnh khác (báo, tôi tìm), còn không thì nhận có lý do (cùng cây, cùng bài, hai chỗ là hình câu bị ẩn). Quét `same_as` toàn kho: chết 0, chuỗi 17.

### ios-dev vòng 2 (11/12)
Trả `### tester vòng 1` dòng 1–4. Không xcodebuild, không simulator; `swiftc -parse` mọi file đổi: sạch (chưa type-check, như vòng 1).

**Dòng 1 (chặn): dấu kiểm gói cũ theo nội dung SK-164**
- `SK163ExplorerE3UITests.swift`: bảng `bumped` giữ chín câu SK-163, riêng `nui/06 q5` và `bau/04 q5` đòi `version` **3** (SK-164 bump lại); `nui/06` q5 đòi prompt "Which picture shows long rocks pointing down?", lựa chọn `q5_stalactites`/`q5_cliff`, đáp án `q5_stalactites`; `testCaveBasketsToReward` đòi q5 `version` 3. Thông báo lỗi ghi "(pack not rebuilt after SK-164?)".
- `SK162ExplorerE2UITests.swift`: `ct/03` ý chính 2 "Your heart pumps blood.".
- Quét lại toàn bộ chuỗi trong `ScienceKidsUITests/*.swift`, `Packages/SKKit/Tests`, `ScienceKidsTests` so với mọi dòng md bị xoá trong `git diff content/explorer` (sau P, Q, R vòng 2): không còn dấu nào trỏ chữ cũ. Các mẫu "không còn chữ X" của SK161–163 (`herd`, `bloom`, `torch|tunnel`, `Ha Long` ngoài `examples`, `omnivore`…) vẫn đúng với md hiện tại. `KeyPointPicturesTests`: theo dev A1 "0 dòng cần đổi"; chỉ sửa chú thích hàng `cay/07` (ý 3 nay "Petals are big and soft.", vẫn `[4, 3, 1]`).

**Dòng 2 (race `messageKey`)**: bỏ `.onChange(of: messageKey) { messageNeed = nil }`. Số đo nay lưu kèm khoá đã đo (`MeasuredNeed { key, height }`); hàng đo bắt khoá lúc dựng, `messageNeed` chỉ đọc khi khoá trùng `messageKey`. Khoá đổi thì số cũ tự không dùng, số mới thay hẳn; không lệnh xoá nào chạy sau số mới.

**Dòng 3 (nhảy khi vào màn)**: nội dung màn giỏ (phone: cả cột; iPad: `IPadPlayLayout`) `opacity 0` cho tới khi kích thước đã chốt (hàng lời đo xong và, trên phone, chiều cao trang đã đo), rồi hiện ngay, không chuyển động thêm; an toàn: sau `settleWait` 300 ms thì hiện dù chưa đo (không bao giờ màn trắng). Chứng minh: probe đếm số lần chiều cao hàng lời đổi **sau khi hiện** (`moves=`), UI test đòi `moves=0`.

**Dòng 4 (test không bỏ qua âm thầm; probe đo cả câu dài nhất)**
- `OneBasketBubbleFitTests.everyBubbleLinePrintsWhole`: bỏ `.enabled(if:)`; thiếu gói hay font thì **fail** kèm câu "…: not measured". Dòng log bắt buộc `OneBasketBubbleFitTests: N baskets, M lines measured; rows over 122: k` (N ≥ 50).
- Probe mới `lesson.play.message.longest` = `whole|cut;lines=<số lời có thể hiện>;measured=<số dòng đã đo>;row=<pt>;need=<pt>;moves=<n>;cut=<…>`: mọi lời có thể hiện của màn (tên từng giỏ + `pick_group`, tên thẻ, `feedback`, `group_done`, `messages.done`, hai gợi ý) đo ẩn, mỗi dòng như vẽ so với dòng đủ; `whole` khi không dòng nào cắt và hàng ≥ câu dài nhất. `ExplorerBatch.bubbleCut` nay đòi `first`, `second`, `longest` đều `whole`, `moves=0`, `measured ≥ lines` → ba lượt quét SK161–163 phủ cả `feedback`, `group_done`, `messages.done` của mọi bài giỏ.

**Hai ca SK164 còn lại** (`SK164ExplorerDebtUITests.swift`, dấu theo md hiện tại, đã đối chiếu từng chuỗi với md):
- `testPackRebuiltForSK164` (không mở app): P `gn/01` `fact` Wild, `gn/04` q6 hint + `fact`, `noi/04` ý 1–2, `noi/05` câu Deep sea; Q `ct/01` `fact` tóc, `ct/03` ý 2, `ct/05` câu See + thẻ `tray_lightning` "Lightning", không còn `tray_red_light`, Chơi `version` 2, `ct/06` không "phở/pho" ở chữ EN, VI bé nghe; R `cay/01` `fact` mít, `cay/05` `fact` + q2 (v2), `cay/07` ý 3 "Petals are big and soft." (R vòng 2), q3 (Sai, v2), q5 (ba lựa chọn, đáp án `q5_bed`, v2), `nui/06` q5 (v3), `bau/01` q5 "Plants grow well in a dark cupboard." (TF Sai, v2, R vòng 2), `bau/04` q5 `q5_ball` nhãn "round orange" (v3).
- `testFlowersLesson7ToReward`: `cay/07` từ Khởi động tới Thưởng, đúng ngay lần đầu (`ExplorerBatch.playToReward`), ảnh `sk164-c7-*`.

**File đổi thêm vòng này**: `ScienceKidsUITests/SK163ExplorerE3UITests.swift`, `SK162ExplorerE2UITests.swift`, `ExplorerBatch.swift`, `SK164ExplorerDebtUITests.swift`; `Packages/SKKit/Sources/LessonPlayer/Views/OneBasketSortStep.swift`, `OneBasketBubble.swift`; `Packages/SKKit/Tests/LessonPlayerTests/OneBasketBubbleFitTests.swift`, `QuizWaveOneTests.swift` (chú thích).

**Lệnh lượt iPhone 16**: như `### ios-dev code (11/12)`; `-only-testing:ScienceKidsUITests/SK164ExplorerDebtUITests` đã gồm ba ca. Tester đọc trong log: dòng `OneBasketBubbleFitTests: N baskets…`, các dòng `SK164 bubble …`, và không có lỗi `bubble longest line` / `message row moved once shown` từ `ExplorerBatch`. Gói phải build lại sau P, Q, R vòng 2 (dấu đòi nội dung mới).
- **`bau/01` q5, sửa lại (không nhận lại, 11/12):** khoá riêng `q5.q5_sunny_plants` (thay `q5` `same_as` `explore_plants`, `mat-troi-cho-anh-sang-va-hoi-am.json`). Ảnh: `Green_corn_field_and_blue_sky_(52340727769).jpg` · Jernej Furman · CC BY 2.0 · ruộng ngô xanh tươi trong nắng, trời xanh có mây trắng, không người, không chữ, không tên nơi; crop 4:3 `0.03/0/0.9365/1`; `images fetch` OK 1024×768. Đã mở. **`alt` đề xuất cho R:** "Green corn growing in the sunshine" (6 từ) · "Cây ngô xanh mọc dưới nắng". Chú ý: trời có mây (không "trời quang"); chữ q5 chỉ nói cây mọc tốt ở chỗ sáng nên khớp, đừng viết "clear sky". Kết quả: `places_in_lesson` `bau` về **12**, 64 file: lệch khung 0 · `twice_in_run` 0 · `option_and_card` 2 (nhận lại) · `places_in_lesson` toàn Explorer 144; quét `same_as`: chết 0, chuỗi 17. R: md `q5` brief và `alt` dùng khoá `q5_sunny_plants`.

### dev A2 (11/12)
(dev 11/12, cây làm việc sau vòng 2 của P, Q, R, designer, ios-dev; HEAD `40903f4`. Chỉ lệnh đọc; không sửa md/JSON/`tools/`, không tts/build/commit. **Swap 11 483 MiB / 12 288 MiB (free 805 MiB) trước và sau**, nên không chạy `fetch`; `pgrep` rỗng. Đầu ra: `/private/tmp/claude-501/s/235946646309/scratchpad/S164/A2/`.)

**Kết luận: 1 lỗi `validate` MỚI (chặn), phần còn lại đạt.** Lỗi duy nhất: `goi-ten-va-nhom-dong-vat/01-con-vat-nuoi-trong-nha.md:216` `fact_words_en`: `fact.en` "Doucs and other wild animals find their own food." = **9 từ, nhóm explorer tối đa 8**. Cũng làm `measure-explorer --fail` **exit 1** (`gn/01:210` `học_quá_15`: câu chính 7 + fact 9 = 16 từ, trần 15). Cả hai hết khi `fact.en` ≤ 8 từ (ví dụ "Doucs and wild animals find their own food." 8 từ, câu chính 7 + 8 = 15, đúng trần). → **P (content-editor)** (VI "Voọc và các con vật hoang dã khác tự tìm lấy thức ăn." giữ được).

| Mục | A1 | A2 | Mong đợi |
|---|---|---|---|
| `validate` Explorer | 0 lỗi, 127 | **1 lỗi, 126** | 0 lỗi (lỗi trên) |
| `validate` toàn kho | 0 lỗi, 506 | **1 lỗi, 505** | (lỗi trên là lỗi duy nhất) |
| `key_point_picture` | 5 | **4** (`ct/03:32`, `ct/05:30`, `noi/08:29`, `noi/08:33`) | 4 nhận lại, **0 `declared_mismatch`: đạt** (`noi/04` hết) |
| `ids` | 0 mới, 0 trống | **0 mới, 0 trống** | đạt |
| bump `version` (`git show HEAD:`) | 6 | **7, tất cả HEAD + 1:** `bau/01` q5 (1 → 2), `bau/04` q5 (2 → 3), `cay/05` q2 (1 → 2), `cay/07` q3 và q5 (1 → 2), `ct/05` tray (1 → 2), `nui/06` q5 (2 → 3) | 7: **đạt**; `semantic.py`: không khối nào đổi điều được hỏi/đáp án/nhãn mà thiếu bump (option mới đều trong khối bump) |
| K14 | chỉ `ct/03` = 3 | **chỉ `ct/03` = 3**, không từ nào đổi so mốc | đạt |
| `measure-explorer --fail` | 0 vượt | **1 vượt, exit 1** (`gn/01:210`) | 0 (lỗi trên) |
| `images check` mười thư mục | lệch 0, small 0, reused 146 | **lệch 0 · `image_small` 0 · reused 146 (`places_in_lesson` 144, `option_and_card` 2, `twice_in_run` 0)** | đạt |
| `same_as` | 17 chuỗi, 0 chết | **17 (Discoverer 16, Scientist 1, Explorer 0), 0 chết** (4 353 con trỏ) | đạt |

**Grep chữ bé nghe Explorer** (mọi dòng `*.en:`/`*.vi:` trừ `examples`, `image.brief`, ghi chú `>`, `_topic.md`):
- "phở"/`pho`: **0**. "đèn đỏ", `red light`, `traffic light`: **0**. "purple", "tím" ở `cay/07`: **0**.
- `festival`: **0 ở `tt/*`**; còn 2 dòng ở chủ đề khác, không thuộc ticket (không đổi): `bau/04:185` `fact.en` "Many places in Asia have a Moon festival." và `bau/05:391` `feedback.en` "People make fireworks for festivals." Báo để pm biết, không phải nợ SK-164.

**Bảng `KeyPointPicturesTests.table` (`QuizWaveOneTests.swift:587`)**: đối chiếu lại 64 bài Explorer với `validate --key-points`: **0 dòng cần đổi.** `cay/07` ý 3 đổi chữ ("Petals are big and soft.") vẫn ghép ô 1 "Petals", hàng `cay/07` giữ [4, 3, 1]; `noi/04` [1, 2, 3] (hết `declared_mismatch`) cũng khớp.

**Clip TTS mới** (chuỗi chuẩn hoá khác HEAD, như A1; `gn/01` đo trên bản sao ở scratchpad với `fact.en` rút 8 từ vì `import` từ chối bản hiện tại, nên con số cho `gn` và tổng giả định P sửa chữ và đếm đúng một chuỗi thay thế): **EN 55, VI 56** (A1: 45 / 46). Theo chủ đề (EN / VI): `cay` 25 / 25, `bau` 9 / 9 (A1: 2), `ct` 9 / 9, `nui` 6 / 6, `gn` 5 / 5, `noi` 1 / 2. Số VI là cận trên (chưa tính chọn seed trong `variants.json`).

**Việc tiếp**
- P: sửa `gn/01:216` (≤ 8 từ), rồi tôi chạy lại A2 nhanh `validate` + `measure` + `ids` (chưa đổi gì khác).
- Dev A3: sau đó `tts` EN + VI một bản `run-vi.sh`, `build` 6 bước, dựng lại `pack`, `pack-split`, `r2-dryrun`.

### phiên chính sau dev A2 (11/12)
Lỗi chặn duy nhất `gn/01:216` (`fact.en` 9 từ) phiên chính sửa thẳng: "Wild animals, like doucs, find their own food." (8 từ; câu chính 7 + 8 = 15) · "Con vật hoang dã, như voọc, tự tìm lấy thức ăn."; dòng `>` `:218`, `:500` cập nhật. `validate` chủ đề 0 lỗi, `measure-explorer --fail` exit 0. Không chọn "Doucs and wild animals…" vì nghe như voọc không phải động vật hoang dã. Kế: tester vòng 2.

### tester vòng 2 (11/12)
(tester 11/12; cây làm việc sau P, Q, R, designer, ios-dev vòng 2, dev A2 và sửa tay `gn/01:216` của phiên chính; HEAD `40903f4`. **Không xcodebuild, không simulator.** Chỉ lệnh đọc; ảnh mở từ cache `content/.images`. Không sửa md/JSON/code.)

**Máy (tester tự chạy):** `validate content/explorer --min-app-version 0.4.0 --key-points`: **0 lỗi, 126 cảnh báo**, `key_point_picture` 4 (`ct/03:32`, `ct/05:30`, `noi/08:29`, `noi/08:33`), `noi/04` hết. `measure-explorer content/explorer --fail`: **exit 0** (hết vượt `gn/01`). `images check` mười thư mục: 64 file · lệch khung 0 · `image_small` 0 · `twice_in_run` 0 · `places_in_lesson` 144 · `option_and_card` 2 (nhận lại). Bump `version` so HEAD: **7 khối, tất cả HEAD + 1** (`bau/01` q5 1→2, `bau/04` q5 2→3, `cay/05` q2 1→2, `cay/07` q3 và q5 1→2, `ct/05` tray 1→2, `nui/06` q5 2→3).

#### 1. Lỗi còn lại (theo chủ)
| # | Chủ | Mức | Chỗ | Lỗi → mong đợi |
| --- | --- | --- | --- | --- |
| 1 | **ios-dev** | **chặn lượt máy** | `ScienceKidsUITests/SK164ExplorerDebtUITests.swift:47` | Dấu kiểm `testPackRebuiltForSK164` đòi `fact` Wild `gn/01` = "Doucs and other wild animals find their own food." (bản P vòng 2, 9 từ, đã bị bỏ). Md hiện hành (phiên chính sửa sau A2): "Wild animals, like doucs, find their own food." (`gn/01:216`). Ca này **sẽ đỏ** dù gói build đúng. Đổi chuỗi trong test. Tôi đối chiếu mọi chuỗi ≥ 10 ký tự trong `SK161–164*`, `ExplorerBatch` với md: **chỉ dòng này lệch**; và không còn chuỗi md cũ (dòng bị xoá trong diff) nào trong test Swift. |
| 2 | R | nhẹ | `cay/07:209` (brief `explore_bougainvillea`) | Brief còn "ảnh designer chốt: bụi hoa trắng, hồng nhạt, tím giữa lá xanh, không tường"; ảnh chốt là hồng đậm và trắng. Bé không nghe, chỉ lệch ghi chú; sửa cho khớp `alt`. |
| 3 | R | góp ý | `bau/01` q5 | Ảnh ruộng ngô có trời nhiều mây; `feedback_true` "These plants stand in bright sunshine." vẫn đúng (cây sáng nắng), nhưng đừng sửa chữ thành "clear sky". Không đòi đổi. |
| 4 | R | góp ý | `nui/06:155` `explore_cave` `fact` | "In dark caves, stay with a grown-up." là lời dặn an toàn (G1). Không thuộc diff SK-164 (không do vòng này đổi); pm quyết giữ hay đổi. |
| 5 | ios-dev | góp ý | toàn diff `apps/ios` | Vẫn chưa type-check (`swiftc -parse`). Gói nhúng phải build lại sau P/Q/R vòng 2 (dev A3); nếu không, `OneBasketBubbleFitTests` đo bản cũ. |

Không còn lỗi chặn ở nội dung, ảnh, JSON. Chặn duy nhất: dòng 1.

#### 2. Kiểm lại từng dòng lỗi vòng 1
| Dòng V1 | Kết quả |
| --- | --- |
| 1 chặn (dấu SK-162/163 cũ) | **Đã sửa**: bảng `bumped` `nui/06`/`bau/04` v3, prompt/lựa chọn q5 mới, `ct/03` "Your heart pumps blood."; chuỗi khớp md. (Phát sinh dòng 1 ở trên.) |
| 2 race `messageKey` | **Đã sửa trong code**: số đo lưu kèm khoá (`MeasuredNeed`), `messageNeed` chỉ đọc khi khoá trùng, bỏ `.onChange` xoá. Đọc diff: hợp lý; chưa chạy. |
| 3 hàng nhảy khi vào màn | **Sửa trong code**: `opacity(settled ? 1 : 0)` tới khi đo xong, dự phòng 300 ms; probe `moves=` đếm đổi chiều cao sau khi hiện, `bubbleCut` đòi `moves=0`. Chứng minh phải đợi lượt máy. Lưu ý: nội dung màn ẩn tối đa 300 ms; chạm trong lúc đó vẫn nhận (opacity 0), VoiceOver vẫn đọc: chấp nhận. |
| 4 test bỏ qua âm thầm | **Đã sửa**: bỏ `.enabled(if:)`, `#require` fail kèm "not measured"; `#expect(baskets.count >= 50)`; thêm probe `longest` đo mọi lời có thể hiện. Lượt máy phải thấy dòng `OneBasketBubbleFitTests: N baskets, M lines measured` (N ≥ 50). |
| 5 type-check | Chưa (xem dòng 5 trên). |
| 6 R `bau/01` w1/q5 trùng, K10 | **Đã sửa**: q5 "Plants grow well in a dark cupboard." (Sai, DOK 2, v2), dựa câu chính ô Plants "Plants grow well in the sunshine." (K10 đạt), hình ruộng ngô khác w1 (`explore_cloudy`), hint "Look at where these plants stand." (không "?", không nói đáp án, khác w1), giải thích 6 và 8 từ (K13 đạt). Ảnh mở: ngô xanh dưới nắng, không người/chữ, CC BY 2.0. |
| 7 R K13 q1/q2, ô Warm | **Đã sửa** q1 "Its light reaches the whole sky.", q2 "Warm sun dries wet clothes."; ô Warm giữ hai việc (R nhận có lý do, ghép ô máy): chấp nhận. |
| 8 R `cay/01` K4 | **Đã sửa**: có `> [CẦN KIỂM]` (`cay/01:114`). `:351` q3 chép câu chính: giữ (nhẹ). |
| 9 R `cay/07` "bright" | **Đã sửa**: "Petals are big and soft." (petals, big, soft đã nghe ở ô Petals `:156`); máy ghép ô vẫn [4,3,1]. |
| 10 R `cay/07` q3, dòng tự chấm | **Giữ**: q3 "hard and grey" nhận (DOK 1); vẫn chỉ có dòng "Lịch sử" `:36`, chưa có dòng tự chấm hiện hành (R để tester ghi; xem lưới dưới). Nhẹ. |
| 11 R `bau/04` | **Đã sửa**: dòng `> dựa trên`, brief `q5_ball` thành "cam trên cây"; còn ghi chú lịch sử `:440` (không sao). K11 mỏng giữ (ghi nhận). |
| 12 R `nui/06` q3 hint | **Đã sửa**: "Look up at the roof." (không "?", không nêu đáp án "stalactites"; prompt q3 vốn đã nói "cave roof"; q5 hint "hang from above" khác). Ghi nhận: giải thích q3 "They point down, like long drips" gần prompt q5: ôn có chủ ý, không lỗi. |
| 13 P K3 | **Đã sửa**: `gn/01` "Wild animals, like doucs, find their own food." (8 từ, câu chính 7 + 8 = 15, đúng trần; hết "egrets"; ảnh ô là voọc). `gn/04` `fact` vẫn "dolphin" trên ảnh cá chép: P nhận có ghi `> K3`, vì q6 cần dấu hiệu (chấp nhận, nhẹ). |
| 14 P q6, version giữ | **Đã sửa**: explanation "A dolphin breathes air, not water." (6 từ, đúng dấu hiệu vừa dạy), hint "Remember how fish breathe." (không "?", không nêu đáp án), có `> version giữ 1 (SK-164)` ở ô Fish và q6. |
| 15 Q `version giữ` `ct/05`, `ct/04` | **Đã sửa** (`ct/05:37`, `ct/04:269`). |
| 16 Q `_topic.md` đèn đỏ | **Đã sửa** chỗ hiện hành; còn lại là dòng lịch sử có "[Đã bỏ…]". `tt/_topic.md` đã đánh dấu. |
| 17 Q `ct/06` | **Đã sửa VI** "bát mì nước"; EN "soup" giữ (đúng nghĩa chung). |
| 18 Q Lightning | **Đã sửa**: "Lightning! Go inside." · "Có chớp! Vào nhà thôi." (3 từ, câu kể, không "?"). Là lời dặn ngắn trong feedback thẻ, không bài an toàn; vẫn `[CẦN KIỂM]` ở danh sách Duy. |
| 19 designer zebra | **Đã sửa**: crop `0.22/0.22/0.6/0.45`; mở ảnh: thấy trọn mõm, hai tai, cổ, thân; chân cắt (đã ghi). |
| 20 hoa giấy "tím" | **Đã sửa** alt/feedback "hồng và trắng" ở 4 khoá (trừ ghi chú brief, lỗi 2). |
| 21 `explore_tet` | **Đã sửa**: `tt/_topic.md:388` ghi 3 chỗ toàn Explorer. |
| 22 `q4_lake`, `q4_old` yếu | Giữ (góp ý, không ai nhận đổi). |
| 23 dev A1 | Không lỗi. A2: 1 lỗi chặn (`fact.en` 9 từ) đã sửa tay; tôi chạy lại `validate`/`measure` đều sạch. |

#### 3. Lưới K1–K16 (Explorer; T = trượt)
| Bài | Kết quả |
| --- | --- |
| `bau/01` | K10 q5: Đ (dấu "plants grow well in sunshine" ở câu chính ô Plants, hình bác được câu); K12: Đ (hint q5 ≠ w1, không "?"); K13: Đ (q1, q2, q5); K1, K3, K5, K8, K14: Đ (validate 0 lỗi; từ mới `cupboard` đã có ở q4); K11 TF: q2 Đúng, q5 Sai, q6 Sai. **Đạt**, 0 T. |
| `cay/01` | **Đạt**; K4 nay có `[CẦN KIỂM]`; còn T nhẹ K13 (`:351`, giữ). |
| `cay/07` | **Đạt**; K9 đã sửa; K11 nhẹ ở q3 (giữ). Dòng tự chấm hiện hành: tôi ghi ở đây thay R: K1–K16 Đ, hai T nhẹ (K11 q3, K13 `:351`-loại). |
| `noi/04`, `ct/03` | Đã kiểm K4, K8, K9, K10, K12 (vòng 1) và ý chính: `noi/04` ý 1–2 nay ghép ô 1–2 (hết `declared_mismatch`); `ct/03` K14 = 3 từ (trần, không đổi), `key_point_picture` ý 3 là cảnh báo cũ. **Đạt**, không T nặng. |

#### 4. Tiêu chí nghiệm thu
- Đạt đọc/máy: nội dung (0 lỗi validate, 0 vượt measure, bump đúng 7 khối, `images check` sạch), `_topic.md` đồng bộ, ảnh mới.
- **Chưa đạt, chờ ios-dev**: dòng 1 (dấu `gn/01` sai chữ). Chờ lượt máy: giỏ không bị cắt chữ, `moves=0`, ba ca SK164, `OneBasketBubbleFitTests` N ≥ 50, test lại SK161–163 trên gói mới. Chờ dev A3: `tts`, `build`, gói.

#### 5. Danh sách pm ghi `docs/cho-duy.md` (hiện chưa có dòng SK-164)
- **Mục 8 (ảnh, mở trang gốc xác nhận giấy phép):** Peniagone (`q4_deep`), "Lightning Ground Storm" (`tray_lightning`), "Bombil 3" (hoa giấy, 4 khoá), "Red Hibiscus Garden Flower" (`q5_hibiscus`), "Speleothems in Lehman Cave" (`q5_stalactites`), "Orange on the tree" (`q5_ball`), "Hooker Glacier Lake" (`song-va-ho`, ảnh thay), **mới vòng 2:** "Green corn field and blue sky (52340727769)" · Jernej Furman · CC BY 2.0 (`bau/01` q5), "Zebra in the Serengeti (28596410006)" · CC BY 2.0 (crop mới `vocab.zebra`, nguồn không đổi).
- **Mục 9 (`[CẦN KIỂM]`):** `ct/01` tóc so với lông mèo; `ct/05` tia chớp "vào nhà"; `cay/05` thân rau muống rỗng; `noi/05` biển sâu tối và lạnh; **mới:** `cay/01` "cây con tí hon trong hạt" (`:114`); `gn/04` cá heo thở không khí (nguồn đã có ở bài thú); `bau/01` q5 cây trong tủ tối (kiến thức phổ thông).
- Số clip TTS mới ước tính theo dev A2: EN ~55, VI ~56 (sau sửa `gn/01` còn đúng); báo Duy nếu cần cho `run-vi.sh`.

### phiên chính sau tester vòng 2 — đóng vòng chấm (11/12)
Lỗi chặn duy nhất (`SK164ExplorerDebtUITests.swift:47` chuỗi `fact` cũ) phiên chính sửa theo md hiện hành. Nhẹ: brief `explore_bougainvillea` `cay/07:209` sửa theo ảnh chốt (hồng đậm + trắng, không tường). `nui/06:155` `fact` an toàn: đã nhận ở bước 0 (SK-061 quyết định 3), giữ. Còn giữ nhẹ dòng 10 (`cay/07` q3 "hard and grey" quá lộ — Explorer DOK 1 nhận ra, nhận), dòng 22 (`q4_lake`, `q4_old` yếu — nhận). Không vòng 3. Kế: dev A3 (ids + TTS EN/VI + build 6 bước) → ios-dev type-check qua build của lượt tester → tester một lượt iPhone 16 (kèm SK-121) → pm nghiệm thu, `cho-duy.md` mục 8, 9.

### dev A3 (11/12) — TTS VI khởi động
- TTS VI: dev, bắt đầu 06:56, PID 50236 (`S164/A3/run-vi.sh`: tám chủ đề đổi md: gn, noi, tt, ct, cay, lon, nui, bau). EN xong 06:56: clip mới **53** (gn 5, noi 1, tt 0, ct 8, cay 25, lon 0, nui 6, bau 8). `pgrep` rỗng trước cả hai; swap free 973 MiB. Phần còn lại ghi ở `### dev A3 (11/12)` khi xong.

### dev A3 (11/12)
(dev 11/12 06:54–08:01; HEAD `40903f4`; số liệu và log: `/private/tmp/claude-501/s/235946646309/scratchpad/S164/A3/` (`run-tts.sh`, `run-vi.sh`, `run-build.sh`, `progress.txt`, `build-progress.txt`, `tts-*.log`, `flags-all.txt`, `clips-new.txt`). Không sửa `content/` (không có id mới), không xcodebuild, không commit. `pgrep -fl 'content-cli|cli.ts|run-vi|xcodebuild'` rỗng trước EN (06:55) và trước VI (06:56). Swap free: 973 MiB trước TTS, 1 448 MiB sau VI (hệ thống tự mở rộng lên 15 360 MiB), 831 MiB sau build; không có lỗi thiếu RAM.)

**1. Đo trước TTS:** `validate content --min-app-version 0.4.0 --key-points` **0 lỗi, 505 cảnh báo** (`gn/01:216` đã sửa); `ids` 0 mới, 0 trống; `measure-explorer --fail` 0 vượt.

**2. TTS** (tám chủ đề có md đổi: gn, noi, tt, ct, cay, lon, nui, bau; `sv`, `ctd` không đổi)
- EN 06:55–06:56 (`import` toàn Explorer rồi `tts --lang en`): **clip mới EN 53** = gn 5, noi 1, tt 0, ct 8, cay 25, lon 0, nui 6, bau 8 (dev A2 ước 55: hai chuỗi trùng clip Discoverer đã có cache).
- **TTS VI: dev, bắt đầu 06:56, PID 50236; VIDONE 07:03** (gn 79 s, noi 16, tt 1, cay 94, lon 1, nui 26, bau 61; ct không ghi giờ). **Clip mới VI 56** = gn 5, noi 2, tt 0, ct 9, cay 25, lon 0, nui 6, bau 9.
- **ASR: 2 trong 56 clip VI mới còn cờ** (cả hai ở `gn`, đã thử biến thể, giữ biến thể tốt nhất): "Con vật hoang dã, như voọc, tự tìm lấy thức ăn." (máy nghe "vọc"; `gn/01`) · "Cá heo ngoi lên mặt nước để thở bằng không khí." (máy nghe "ngôi"; `gn/04`). Tổng cờ còn lại theo chủ đề (clip cũ + mới): bau 50/579, cay 18/673, ct 43/626 (đổi seed 1), gn 67/714 (đổi seed 2), lon 21/590, noi 79/753, nui 18/549, tt 23/552. `tools/content-cli/tts-vi/variants.json` **+118 dòng** so HEAD. Chưa nghe (tắt tiếng).

**3. Build 6 bước** (`run-build.sh`; 273 file đầu vào, `--min-app-version 0.4.0 --require-lang en,vi`)
| Bước | Kết quả |
|---|---|
| build phẳng | exit 0 (43 s) |
| build `--split` | exit 0 (48 s) |
| `publish --dry-run --out-dir content/.build/r2-dryrun --pack content/.build/pack-split` | exit 0 (35 s): **54 711 file, 479,3 MB (502 553 783 byte)**; asset 54 642 (435,1 MB), `pack.json`+`files.json` 68 file, manifest 1; không upload |
| `check-pack` phẳng | exit 0 (1 185 s) |
| `check-pack` remote | exit 0 (1 762 s) |
| `check-bundle` | exit 0 (368 s); `ALLDONE` 08:01 |
- **Hash gói:** phẳng `8313538f1163` → **`60fd33fc3a33`**; tách (remote và bundle cùng hash) `607c3bca0032` → **`fa523b3710ac`**. Ảnh trong gói 5 676 → **5 698** (+22; gồm ảnh mới designer và 59 ảnh `--larger` ở A1).
- `content/.build/r2-dryrun` **đã dựng lại** theo `pack-split` mới, dùng cho lượt máy SK-121.

**4. Đường dẫn**: gói phẳng `/Users/buiduyluu/Documents/personal/science-kids/content/.build/pack`; tách `content/.build/pack-split/{remote,bundle}`; dry-run R2 `content/.build/r2-dryrun`; JSON/TTS `content/.build/{json,tts}/explorer/*`; cache `content/.audio`, `content/.images` (gitignore). Theo dõi git: `tools/content-cli/tts-vi/variants.json`, ticket (và md/JSON của editor, designer, ios-dev đã đổi).

**5. Lệnh cho tester / ios-dev**
- Trước: `pgrep -fl 'content-cli|cli.ts|run-vi'` và `pgrep -x xcodebuild` rỗng; ghi `sysctl vm.swapusage` (free hiện 831 MiB: dưới 0,5 GB thì ghi nợ "chưa chạy simulator"). Bảng `KeyPointPicturesTests.table` không đổi (đã khớp A2; A3 không đổi md).
- Kiểm gói: bước "Kiểm gói" của `### ios-dev code` (`SK161`/`SK162`/`SK163`/`SK164…`, `ContentPackTests`) trên `content/.build/pack`; kích thước `.app` Debug theo cách SK-120; SK-121: máy chủ tĩnh cục bộ trên `content/.build/r2-dryrun` (`python3 -m http.server` trong thư mục đó) cho `SK124DownloadUITests.testDownloadThenOpen`, kiểm chỉ có `GET`.
- Mọi lần chạy bản DEBUG bật `-SKMuteAudio YES`; simulator iPhone 16, một lượt.

### tester lượt máy (11/12)
Kết quả: **chỉ build-for-testing + đo kích thước; chưa chạy test nào trên simulator** (swap dưới ngưỡng 0,5 GB, theo luật dừng).
- Trước build: `pgrep` rỗng; swap free 918,94 MiB (`S164/T3/swap-start.txt`).
- `./bootstrap.sh` exit 0; `xcodebuild build-for-testing` (iPhone 16, id 3E0435D8…) **TEST BUILD SUCCEEDED**, exit 0. Đây là type-check đầu tiên của code SK-164 (OneBasketBubble, OneBasketSortStep, PlaySort, test mới): **không lỗi biên dịch**. Log `apps/ios/build/sk164-build.log`.
- **SK-121 (đo xong):** .app Debug `du -sh` **153M**, `pack/` **84M**, tổng **147.464.489 B** (~140,6 MiB). Baseline SK-120: 657 MiB / 577.976.788 B → giảm ~76%.
- Sau build swap free còn 303,81 MiB, kiểm lại 311,81 MiB (< 0,5 GB) nên **dừng**: không chạy máy chủ header, không `test-without-building`. Nợ: "chưa chạy simulator" cho SK161/162/163, SK164ExplorerDebtUITests (3 ca), SK071 testShotsTwoMoreBasketLessons, SK124DownloadUITests, unit test SKKit (OneBasketBubbleFitTests N/M, OneBasketSessionTests, TopicDownloaderTests), probe `moves=0`, báo cáo header SK-121. Số liệu N/M, moves, swap sau: chưa có.
- Simulator đã `shutdown`. Cần giải phóng RAM/swap (đóng app khác) rồi chạy lại đúng một lượt `test-without-building` theo lệnh ở `### ios-dev code (11/12)` (build đã sẵn trong `build/DerivedData`).

**Bổ sung: lượt test-without-building (11/12, tester) — KHÔNG ĐẠT**
- Quyết định phiên chính: bỏ ngưỡng "swap free ≥ 0,5 GB" (macOS tự mở rộng swap, total 11 264 → 12 288 → 14 336 MiB nên free luôn sát đáy). Ngưỡng mới: `memory_pressure` ≥ 20% và đĩa ≥ 10 GB. Đo trước lượt: memory free 50%, đĩa trống 57 GiB (swap free 376 MiB); giữa lượt 27–33%; sau lượt 29%, đĩa 54 GiB, swap free 1 394 MiB (total 14 336). Không có lỗi thiếu RAM. Một lượt duy nhất, không chạy lại. Simulator đã shutdown, máy chủ header đã tắt.
- xcresult: `apps/ios/build/sk164.xcresult`; log `apps/ios/build/sk164.log`; ảnh `apps/ios/build/sk164-shots`; báo cáo header `S164/T3/header-report.txt`.
- **Pass:** SK161 `testAnimalsLesson6BasketsToReward`, `testE1PackRebuiltForSK161`; SK162 `testE2PackRebuiltForSK162`, `testSpringAndSummerBasketsToReward`; SK163 `testCaveBasketsToReward`, `testE3PackRebuiltForSK163`; SK164 `testPackRebuiltForSK164`, `testFlowersLesson7ToReward`; SK071 `testShotsTwoMoreBasketLessons`; SK116 `testEveryExplorerBoard`; SK124DownloadUITests 4/4 (gồm `testDownloadThenOpen`); `InfoPlistTests`, `ContentPackTests`, `TopicDownloaderTests` (gồm `manifestRequestIsBareConditionalGet`, `requestsAreBareGets`), `catalogHasTheAppLines`.
- **SK-121 header:** 1 142 yêu cầu, not GET 0, with query 0; header chỉ `accept, accept-encoding, accept-language, connection, host, user-agent` (không `unusual`); User-Agent `ScienceKids/2 CFNetwork/3826.400.120 Darwin/24.3.0`. Đạt. Kích thước .app: 153M / `pack/` 84M / 147 464 489 B (so SK-120 657 MiB / 577 976 788 B).
- **Fail 1 (lỗi, cả 4 lượt quét): `moves=1`.** `testEveryE1/E2/E3LessonOpensItsPlay` (56 lỗi assert, mọi bài giỏ) và `testLongBasketNamesPrintWholeInVietnamese` (`con-vat-an-gi` YES, `dong-co-xavan` YES): `ExplorerBatch.swift:74`, `SK164ExplorerDebtUITests.swift:136`: "message row moved once shown whole;lines=15;measured=30;row=146;need=146;moves=1;cut=". Chữ `whole`, `row == need`, nhưng hàng lời vẫn đổi chiều cao 1 lần sau khi hiện (mọi bài đều `moves=1`, 56/56). Mong đợi `moves=0` (ios-dev vòng 2 dòng 3). Nghi: `opacity 0` chỉ ẩn tới khi hàng đo xong nhưng chiều cao hàng đổi lại một lần nữa sau khi hiện (ví dụ khi `messageNeed` set sau `layout` ban đầu, hoặc trang đo xong sau).
- **Fail 2: `vi_first` cắt ở dòng đầu.** `testLongBasketNamesPrintWholeInVietnamese` `con-vat-an-gi vi_first`: "bubble longest line cut;lines=15;measured=15;row=108;need=89;moves=1;cut=14.first" (hàng 108 mà need 89; một lời thứ 14 ở dòng 1 bị cắt). `measured=15` (bằng `lines`) khác chế độ YES `measured=30` (hai dòng/lời).
- **Fail 3 (unit): `OneBasketBubbleFitTests.everyBubbleLinePrintsWhole`** (`OneBasketBubbleFitTests.swift:142`): log `OneBasketBubbleFitTests: 53 baskets, 7947 lines measured; rows over 122: 159` (N=53 ≥ 50 đạt), nhưng **844 dòng bị cắt**; mẫu: iPhone 16e, chế độ `vi_first`, dòng 1 "Đến lượt em rồi! Em nhìn cái giỏ, rồi chạm vào hình hợp với giỏ nhé." `66 < 91` (số dòng vẽ so với số dòng đủ); danh sách đầy đủ ở dòng 4277 của log (nhiều hơn 12 mẫu iPhone 16e/vi_first; ios-dev đọc toàn bộ). Nhiều bài có hàng 146 trên iPhone 16e.
- **Fail 4 (unit): `OneBasketSessionTests.messageRowFitsItsLongestLine`** (`OneBasketSessionTests.swift:220`) cho `itemCount` 4 và 6: `canvas.messageRow == 130 → true` nhưng `canvas.cell == OneBasketLayout.cellMost → false` (ô kệ bị co khi hàng lời 130; test đòi ô không đổi).
- Probe mascot `moves=0`: **không đạt** (thấy `moves=1`).
- Kết luận: SK-164 **chưa đạt** phần App (bubble/probe). Gói nội dung (dấu P/Q/R, `cay/07` chơi trọn, tải gói, SK-121) đạt. Việc cho ios-dev: lỗi 1–4 ở trên; sau khi sửa cần một lượt máy mới.

### ios-dev sửa sau lượt máy (11/12)
Vòng sửa 1/3. Chỉ sửa `apps/ios`. Không simulator: SKKit chỉ khai `platforms: [.iOS(.v17)]` nên không có `swift test` trên macOS; unit test LessonPlayer cần simulator, **chưa chạy**, để tester chạy lượt máy 2. Đã kiểm: `xcodebuild build-for-testing -destination 'generic/platform=iOS Simulator'` (không boot máy) **TEST BUILD SUCCEEDED**, có biên dịch `OneBasketBubble`, `OneBasketSortStep`, `PlaySort`, `OneBasketBubbleFitTests`, `OneBasketSessionTests` (log `apps/ios/build/sk164-fix1-build.log`); số của `OneBasketLayout.of` tính lại tay bằng script cho mọi ca của `messageRowFitsItsLongestLine` và `layoutFitsThePage` (trang 740/745, 4/6 thẻ, need 100–160, trang 804 need 130, trang 600): đều khớp kỳ vọng.

**Lỗi 1 (`moves=1`, 56/56).** Nguyên nhân thật: `settled` bật ngay khi **một** hàng đo ẩn báo chiều cao (`messageNeed` khác nil từ hàng đầu), các hàng cao hơn báo sau làm hàng lời đổi lần nữa. Sửa: số đo lưu theo từng lời (`MeasuredNeed.heights[index]`), `messageNeed` chỉ có khi **đủ mọi lời** của `SortLine.all` đã báo (lấy max); màn chỉ hiện khi đó (hoặc fallback 300 ms như cũ). Probe: cách đếm cũ cũng đếm sai một lần — trong cùng một lượt cập nhật `settled` bật và hàng đổi 122 → 146, `onChange(of: messageRow)` đọc `settled` đã true nên cộng 1 dù khung hiện đầu tiên đã vẽ ở 146 (trước đó opacity 0). Probe nay ghi `shownRow` = chiều cao hàng ở khung hiện đầu, chỉ đếm khi hàng khác `shownRow` sau đó (đúng bất kể SwiftUI báo `settled` hay `messageRow` trước). Nếu fallback 300 ms hiện màn trước khi đo xong rồi hàng đổi, probe vẫn đếm (lỗi thật, không che).

**Lỗi 2 (`vi_first` cắt dòng đầu, `row=108;need=89`) và lỗi 3 (`everyBubbleLinePrintsWhole`, 844 dòng cắt).** Cùng một nguyên nhân: `lineLimit(3)` trên chữ vẽ. Ở "Tiếng Việt trước" dòng VI mang cỡ dòng đầu (18 đậm), câu gợi ý "Đến lượt em rồi! …" cần 4 dòng ở iPhone 16/16e (91 pt), 5 dòng ở Slide Over (114); hàng đo ẩn dùng chính view có giới hạn nên đo ra chiều cao đã cắt/co (89) → hàng không lớn lên. Phân loại 844 dòng từ log: 53 iPhone 16 + 52(+1) iPhone 16e (đều câu gợi ý đó, `vi_first`), còn lại Slide Over 320 (cả `bilingual`/`en_first`: gợi ý EN 4 dòng, tên giỏ + `pick_group` 4 dòng). `messageNeed`/`OneBasketLayout.of` không sai; trần 122 không phải nguyên nhân (hàng đã lớn tới 146). Sửa: bỏ giới hạn dòng (`OneBasketMetrics.lines` xoá), giữ `minimumScaleFactor 0.85` làm đệm; hàng lời cao theo câu dài nhất đo bằng chính view nên mọi dòng in đủ. Ước: iPhone 16/16e `vi_first` hàng ~111–114 (< 146 của "Cả hai", không đổi bố cục chế độ "Cả hai"); Slide Over "Cả hai" ~186 trên trang ~1000. `OneBasketBubbleFitTests` thêm kiểm tổng chiều cao ≤ trang (vì không còn trần dòng).

**Lỗi 4 (`messageRowFitsItsLongestLine:220`, ô kệ co ở trang 804 khi hàng 130).** Test đúng theo đề xuất A ("giỏ mở nhường chỗ, ô kệ giữ nguyên"); code sai: tính co ô với hàng đã gồm `need`, nên phần hàng tăng vì câu dài lấy từ ô kệ trước. Sửa `OneBasketLayout.of`: co ô (120 → 104) và co hàng (122 → 108) như SK-071 với hàng chưa tính `need`; sau đó hàng = `max(hàng, need)`, phần thêm lấy từ giỏ mở (sàn 200). Chỉ khi giỏ chạm sàn mà ô còn > 104 thì ô mới co tiếp (không dưới 104), để trang vẫn vừa. Không sửa test.

**File đổi vòng này**
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/PlaySort.swift` (`OneBasketLayout.of`, chú thích).
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/OneBasketSortStep.swift` (`MeasuredNeed` theo từng lời, `messageNeed` khi đủ, `sortLines`, probe `shownRow`/`moves`, xoá `OneBasketMetrics.lines`).
- `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/OneBasketBubble.swift` (bỏ `lineLimit` chữ vẽ, chú thích).
- `apps/ios/Packages/SKKit/Tests/LessonPlayerTests/OneBasketBubbleFitTests.swift` (kiểm tổng ≤ trang, chú thích).

**Lệnh lượt máy 2 (tester; một lượt, iPhone 16; `pgrep -fl 'xcodebuild|content-cli|cli.ts|run-vi'` rỗng; `memory_pressure` ≥ 20%, đĩa ≥ 10 GB)**
```sh
cd /Users/buiduyluu/Documents/personal/science-kids/apps/ios
xcrun simctl boot "iPhone 16"      # rồi VOLUME_DOWN ×20 nếu có tool simulator
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination "platform=iOS Simulator,name=iPhone 16" -derivedDataPath build/DerivedData > build/sk164-r2-build.log 2>&1; echo "build exit $?"
TEST_RUNNER_SK_MUTE_AUDIO=1 \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination "platform=iOS Simulator,name=iPhone 16" -derivedDataPath build/DerivedData -resultBundlePath build/sk164-r2.xcresult \
  -only-testing:LessonPlayerTests \
  -only-testing:ScienceKidsUITests/SK164ExplorerDebtUITests/testLongBasketNamesPrintWholeInVietnamese \
  -only-testing:ScienceKidsUITests/SK161ExplorerE1UITests \
  -only-testing:ScienceKidsUITests/SK162ExplorerE2UITests \
  -only-testing:ScienceKidsUITests/SK163ExplorerE3UITests > build/sk164-r2.log 2>&1; echo "test exit $?"
grep -E "OneBasketBubbleFitTests|SK164 bubble|message row moved|bubble (longest|first|second) line" build/sk164-r2.log
xcrun xcresulttool export attachments --path build/sk164-r2.xcresult --output-path build/sk164-r2-shots
xcrun simctl shutdown "iPhone 16"
```
- `LessonPlayerTests` cả bộ (gồm `OneBasketSessionTests`, `OneBasketBubbleFitTests`, `WordFitLayoutTests`, `KeyPointPicturesTests`, `RecapTests`). Các ca đã đạt ở lượt 1 và không đụng tới (SK164 `testPackRebuiltForSK164`, `testFlowersLesson7ToReward`, SK071, SK116, SK124, ContentKit, InfoPlist) không cần chạy lại; `testFlowersLesson7ToReward` chạm màn giỏ nhưng không đọc probe hàng lời — tuỳ tester thêm nếu muốn ảnh `sk164-c7-*` theo bố cục mới.
- Mong đợi: SK161/162/163 `…OpensItsPlay` và `testLongBasketNamesPrintWholeInVietnamese` không còn `moves=1`, `con-vat-an-gi vi_first` `whole` với `need` ~111+ và `row == need`; `OneBasketBubbleFitTests` 0 dòng cắt, dòng log `N baskets, M lines measured; rows over 122: k` (k ≥ 106 như cũ cộng Slide Over); `messageRowFitsItsLongestLine` 4/6 đạt.

**Tester cần xem ảnh:** `sk164-play-gn6-vi-first` (dòng VI 4 dòng đủ chữ, giỏ mở thấp hơn một chút, ô kệ không đổi); `sk164-play-gn6-vi`, `sk164-play-noi6-vi` không đổi so với lượt 1. Chưa kiểm: iPad và iPhone 16e/Slide Over trên máy (chỉ qua unit test).

### tester lượt máy 2 (11/12)
Một lượt, iPhone 16 (3E0435D8…), build lại (`build exit 0`), `TEST_RUNNER_SK_MUTE_AUDIO=1`. Tài nguyên: memory free 44% trước, 29–31% giữa, 28% sau; đĩa 55 → 54 GiB. Simulator đã shutdown. Log `apps/ios/build/sk164-r2.log`, xcresult `apps/ios/build/sk164-r2.xcresult`, ảnh `apps/ios/build/sk164-r2-shots`.
- **Đạt:** `LessonPlayerTests` cả bộ ("Test run with 296 tests passed"; gồm `OneBasketBubbleFitTests` (53 baskets, 7947 lines measured; rows over 122: 159; 0 dòng cắt, test pass) và `OneBasketSessionTests.messageRowFitsItsLongestLine` 4 và 6 thẻ); SK161, SK162, SK163 (mỗi lớp 3/3, gồm `…EveryE{1,2,3}LessonOpensItsPlay`: hết `moves=1` ở mọi bài giỏ Explorer); SK164 `testFlowersLesson7ToReward`, `testPackRebuiltForSK164`; SK071 `testShotsTwoMoreBasketLessons`. Chế độ "Cả hai" (`con-vat-an-gi`, `dong-co-xavan`): `whole`, không `moves=1`.
- **CÒN 1 LỖI:** `SK164ExplorerDebtUITests.testLongBasketNamesPrintWholeInVietnamese` đỏ (`SK164ExplorerDebtUITests.swift:136`), chỉ ca `con-vat-an-gi` chế độ `vi_first`: "message row moved once shown whole;lines=15;measured=15;row=112;need=112;moves=1;cut=". Chữ `whole` và `row == need` (đạt), nhưng hàng lời vẫn đổi 1 lần sau khi hiện (`moves=1`). Chỉ xảy ra ở `vi_first` (mở lại bằng launch riêng, `measured=15` = một dòng mỗi lời; chế độ "Cả hai" thì 0). Nghi: khi `vi_first` hàng đo ẩn báo đủ nhưng `messageRow` đổi lần nữa sau `shownRow` (ví dụ câu `pick_group` đổi sang `feedback` có need khác, hoặc `settled` bật bởi fallback 300 ms trước khi đủ `heights`). ios-dev xem `shownRow`/`MeasuredNeed.heights` ở chế độ `vi_first`.
- Ảnh `sk164-play-gn6-vi-first`: lời VI 3 dòng ("ĂN THỰC VẬT Em chạm vào những hình hợp với giỏ này nhé.") đủ chữ, không "…"; ô kệ (hình bên dưới) không co. Giữa bong bóng và giỏ còn khoảng trống khá lớn (hàng 112 so với chữ 3 dòng), chỉ là góp ý bố cục, không chặn.
- Kết luận: 3/4 lỗi cũ đã hết (cắt chữ, ô kệ co, `moves=1` ở các lượt quét); còn `vi_first` `moves=1`. Vòng sửa 2/3 cho ios-dev.

### ios-dev sửa vòng 2 (11/12)
Vòng sửa 2/3, lỗi còn lại: `testLongBasketNamesPrintWholeInVietnamese` `con-vat-an-gi vi_first` `row=112;need=112;moves=1`. Chỉ sửa `apps/ios`; không boot máy.

**Nguyên nhân (suy từ số, chưa đo trực tiếp trên máy).**
- Hàng lời phụ thuộc chiều cao trang **chỉ khi `need` nằm giữa 108 và 122**. Không có `height` hoặc trang đủ cao thì hàng = `max(122, need)`; trang iPhone 16 (~740) thì hàng = `max(108, need)`.
  - "Cả hai" ở mọi bài có `need` 146 > 122, nên hàng = 146 dù trang báo số nào: `moves=0`.
  - `vi_first` `con-vat-an-gi` có `need` 112: trang báo số đầu lớn thì hàng 122; trang báo lại số thật thì hàng xuống 112: `moves=1`.
  - Lượt 1 cũng khớp: `vi_first` `need` 89, hàng 122 → 108.
- Vì vậy chỉ ca này đỏ. Giả thuyết `pick_group` → `feedback` bị loại: `need` là max của mọi lời, không đổi theo lời đang hiện. Giả thuyết fallback 300 ms do font chậm cũng bị loại: font giống chế độ "Cả hai".
- Lỗi thật trong code: `settled` nhận ngay chiều cao trang đầu tiên được báo, chưa chờ nó đứng yên. Lỗi này cũng có thể làm giỏ mở nhảy ở "Cả hai", nhưng probe chỉ đếm hàng lời nên không thấy.
- Test UI không đổi chế độ ngôn ngữ giữa chừng: mỗi ca là một lần mở app riêng, với `-SKTestProfile <mode>` và `-SKResetProfile YES`; hồ sơ tạo một lần, và `messageKey` gồm chế độ. Vậy `moves=1` là lỗi thật, không sửa test.

**Sửa (`OneBasketSortStep.swift`).**
- Màn chỉ hiện khi kích thước đã biết (đủ `messageNeed` và, trên phone, có `height`) **và đứng yên 120 ms** (`stableWait`). Mỗi lần `height`, `messageNeed` hoặc dạng phone/iPad đổi thì đếm lại từ đầu.
- Đã hiện là chốt (`sizesStable`), không ẩn lại.
- Fallback 300 ms giữ nguyên, để không bao giờ màn trắng.
- Không thêm chuyển động; Reduce Motion không đổi gì.

**Probe tự chẩn đoán.** `lesson.play.message.longest` thêm, trước `cut=`, các trường `shown=<hàng lúc hiện>;via=need|wait;pages=<pt>@<ms>>…` (tối đa 6 số trang đã báo, tính ms từ lúc hiện bước). `ExplorerBatch` in nguyên chuỗi khi lỗi. Nếu lượt 3 còn `moves=1`:
- `via=wait`: fallback hiện trước khi kích thước đứng yên.
- `pages` có số đổi sau mốc ~120 ms: trang báo lại muộn.

Định dạng `;moves=N;` giữ nguyên, nên `bubbleCut` và `probeNumber` không đổi.

**Khoảng trống giữa bong bóng và giỏ (góp ý, giữ nguyên).** Đo trên ảnh `sk164-play-gn6-vi-first` (r2): bong bóng đã cao đúng bằng hàng 112, không có phần trống thừa trong hàng. Khoảng ~57 pt từ đáy bong bóng tới miệng giỏ là `gap` 12 + `openTop` 22 của canvas cộng vành nắp giỏ, giống mọi bài và mọi chế độ. Bong bóng đã lấp đầy hàng nên canh xuống đáy cũng không thu được khoảng này. Muốn giảm thì phải đổi `openTop` của canvas, việc này thuộc designer, không thuộc SK-164.

**File đổi vòng này:** `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/OneBasketSortStep.swift`.
**Đã kiểm:** `xcodebuild build-for-testing -destination 'generic/platform=iOS Simulator'` (không boot máy) **TEST BUILD SUCCEEDED**, log `apps/ios/build/sk164-fix2-build.log`. Chưa chạy test.

**Lệnh lượt máy 3 (tester; một lượt, iPhone 16; `pgrep -fl 'xcodebuild|content-cli|cli.ts|run-vi'` rỗng; `memory_pressure` ≥ 20%, đĩa ≥ 10 GB)**
```sh
cd /Users/buiduyluu/Documents/personal/science-kids/apps/ios
xcrun simctl boot "iPhone 16"      # rồi VOLUME_DOWN ×20 nếu có tool simulator
xcodebuild build-for-testing -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination "platform=iOS Simulator,name=iPhone 16" -derivedDataPath build/DerivedData > build/sk164-r3-build.log 2>&1; echo "build exit $?"
TEST_RUNNER_SK_MUTE_AUDIO=1 \
xcodebuild test-without-building -project ScienceKids.xcodeproj -scheme ScienceKids \
  -destination "platform=iOS Simulator,name=iPhone 16" -derivedDataPath build/DerivedData -resultBundlePath build/sk164-r3.xcresult \
  -only-testing:LessonPlayerTests \
  -only-testing:ScienceKidsUITests/SK164ExplorerDebtUITests/testLongBasketNamesPrintWholeInVietnamese \
  -only-testing:ScienceKidsUITests/SK161ExplorerE1UITests > build/sk164-r3.log 2>&1; echo "test exit $?"
grep -E "SK164 bubble|message row moved|bubble (longest|first|second) line|OneBasketBubbleFitTests:" build/sk164-r3.log
xcrun xcresulttool export attachments --path build/sk164-r3.xcresult --output-path build/sk164-r3-shots
xcrun simctl shutdown "iPhone 16"
```
- Mong đợi:
  - `con-vat-an-gi vi_first`: `moves=0`, `via=need`, `shown=112`.
  - Ba ca SK164 và SK161 (lớp quét Explorer E1, 3 ca) đạt.
  - `LessonPlayerTests` đạt cả bộ.
- Tester ghi lại chuỗi `pages=` của ca `vi_first` (dòng `SK164 bubble … · longest …` nay in cả probe `longest`; file đổi thêm `apps/ios/ScienceKidsUITests/SK164ExplorerDebtUITests.swift`, chỉ thêm dòng in), để xác nhận nguyên nhân trang báo lại số.

### tester lượt máy 3 (11/12)
Một lượt, iPhone 16 (3E0435D8…), build lại `build exit 0`, `test exit 0`, `TEST_RUNNER_SK_MUTE_AUDIO=1`. Tài nguyên: memory free 32% trước, 31% sau; đĩa 52 → 51 GiB. Simulator đã shutdown. Log `apps/ios/build/sk164-r3.log`, xcresult `apps/ios/build/sk164-r3.xcresult`.
- **ĐẠT toàn bộ:** `LessonPlayerTests` ("Test run with 296 tests passed"; `OneBasketBubbleFitTests: 53 baskets, 7947 lines measured; rows over 122: 159`, 0 dòng cắt); `SK164ExplorerDebtUITests` 3/3 (`testLongBasketNamesPrintWholeInVietnamese` nay đạt, `testFlowersLesson7ToReward`, `testPackRebuiltForSK164`); `SK161ExplorerE1UITests` 3/3. `grep moves=1` = 0.
- Probe `longest` nguyên chuỗi:
  - `con-vat-an-gi vi_first`: `whole;lines=15;measured=15;row=112;need=112;moves=0;shown=112;via=need;pages=812@7>719@44;cut=`
  - `con-vat-an-gi YES`: `whole;lines=15;measured=30;row=146;need=146;moves=0;shown=146;via=need;pages=812@9>719@61;cut=`
  - `dong-co-xavan YES`: `whole;lines=15;measured=30;row=146;need=146;moves=0;shown=146;via=need;pages=812@9>719@54;cut=`
- Kết luận: lỗi `moves=1` ở `vi_first` đã hết (trang báo 812 rồi 719 trong 44 ms, màn hiện sau khi đứng yên). SK-164 phần app đạt trong phạm vi các lớp đã chạy lượt này; SK162/SK163 sweep và SK071 không chạy lại ở lượt 3 (đạt ở lượt 2, ios-dev chỉ đổi thời điểm hiện màn trong `OneBasketSortStep`; nên pm cân nhắc có cần một lượt SK162/SK163 trước khi đóng).

### pm nghiệm thu (11/12)
Đối chiếu từng tiêu chí với dev số trước, dev A1/A2/A3, tester vòng 1, 2 và ba lượt máy. **Done**, commit `4bb7895` (phiên chính). Tick 19/23 ô; để trống: ô commit (chờ), ô K1–K16 (`noi/04`, `ct/03` chưa lưới 16 cột), ô `images check` (`option_and_card` 2 và `tt/02` nhận lại ở bước 0), ô ảnh (`q2_calf` chưa xem trong app). Không ô nào có lỗi phát hiện; lý do và nơi chuyển nợ ở Quyết định (c), (d). Tên test đổi `testShotsLesson2And5` → `testShotsTwoMoreBasketLessons` ở tiêu chí App và iPhone 16. Không chạy lại `SK162`/`SK163` (Quyết định (b)); ba lượt quét chạy lại ở SK-165.

**Bảng dòng đỏ theo cột (pm chép từ dev, cột A3 lấy từ `### dev A3` và tester vòng 2):**
| Mục | Trước (HEAD `40903f4`) | A1 | A2 | A3 (trước TTS, sau sửa `gn/01:216`) |
| --- | --- | --- | --- | --- |
| `validate` Explorer `--key-points` | 0 lỗi, 129 | 0 lỗi, 127 | 1 lỗi, 126 | **0 lỗi, 126** (tester vòng 2) |
| `validate` toàn kho | 0 lỗi, 508 | 0 lỗi, 506 | 1 lỗi, 505 | **0 lỗi, 505** |
| `key_point_picture` | 7 | 5 | 4 | **4** (nhận) |
| `measure-explorer --fail` | 0 vượt | 0 vượt | 1 vượt (`gn/01:210`) | **0 vượt** |
| `ids` | — | 0 mới, 0 trống | 0 mới, 0 trống | **0 mới, 0 trống** |
| K14 vượt trần Explorer | 1 (`ct/03`) | 1 | 1 | **1** (A3 không đổi md) |
| Khối bump `version` | — | 6 | 7 | **7**, đều HEAD + 1 |
| `images check` lệch khung · small · `option_and_card` · `twice_in_run` · `places_in_lesson` | 24 · 0 · 2 · 0 · 144 | 0 · 0 · 2 · 0 · 144 | 0 · 0 · 2 · 0 · 144 | **0 · 0 · 2 · 0 · 144** (A3 không đổi JSON) |
| Chuỗi `same_as` toàn kho (Explorer) · chết | 19 (2) · 0 | 17 (0) · 0 | 17 (0) · 0 | **17 (0) · 0** |
| Clip mới EN / VI | — | 45 / 46 (ước) | 55 / 56 (ước) | **53 / 56** thật; 2 VI còn cờ |
| Gói phẳng · tách | `8313538f1163` · `607c3bca0032` | — | — | **`60fd33fc3a33` · `fa523b3710ac`** |

**Lượt máy:** lượt 1 build + SK-121 + kiểm gói (KHÔNG ĐẠT phần bubble: 4 lỗi) → ios-dev vòng 1 → lượt 2 (còn `vi_first` `moves=1`) → ios-dev vòng 2 → lượt 3 ĐẠT. Hai vòng sửa / tối đa 3. Lỗi mascot đã sửa: hàng lời đo theo mọi lời của màn (không chỉ lời đầu); bỏ `lineLimit(3)` làm cắt dòng VI ở `vi_first`; ô kệ không co khi hàng lời cao (phần thêm lấy từ giỏ mở); màn chỉ hiện khi kích thước trang đứng yên 120 ms.

**Nợ chuyển đi:** `noi/04`, `ct/03` lưới 16 cột → A5; `q2_calf` trong app + quét `SK161`/`SK162`/`SK163` → lượt máy SK-165; khoảng trống bong bóng–giỏ (`openTop` canvas) → A5, designer; `cay/07` q3 "hard and grey" quá lộ, `q4_lake`, `q4_old` yếu → giữ (nhận ở phiên chính sau tester vòng 2).
