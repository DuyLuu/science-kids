# SK-164 · Nợ Explorer sau ba lô soi E1–E3 (A5 phần Explorer)

Trạng thái: in_progress (bước 0: dev số trước ∥ content-editor P, Q, R đọc và lập kế hoạch ∥ ios-dev đọc nợ mascot; chưa sửa) · Ngày: 2026-12-11 · Phụ trách: pm (bước 0, chốt từng dòng nợ) → dev số trước ∥ content-editor ba phiên (P #1 + #4, Q #5 + #6, R #7–#10) ∥ designer ∥ ios-dev → dev (pipeline) → tester · Tester: tester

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
- `SK071RealLessonUITests.testShotsLesson2And5` dựng `Sort` trên *Gọi tên* 02, 05 nay là `arrange_board`: sửa test theo dạng Chơi hiện hành.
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
- [ ] Thảo luận có bảng mọi dòng nợ ở mục Phạm vi (`file:dòng` · việc · ai · đề xuất) và pm chốt từng dòng ở Quyết định trước vòng 1; có bảng `topic_play_*` mười chủ đề và quyết định pm (nhận có lý do, hay ticket riêng).

**Nội dung**
- [ ] `validate $EX --min-app-version 0.4.0 --key-points`: `key_point_picture` ở Explorer 7 (mốc: `noi/04:28`, `noi/08:29`, `:33`, `ct/03:30`, `:32`, `ct/05:30`, `cay/07:33`) : mỗi dòng hoặc hết (máy), hoặc có lý do pm nhận lại ở Quyết định (`noi/08` hai dòng miễn L6 được giữ); `cay/07` bắt buộc hết. Dán số trước → sau.
- [ ] `cay/07` ý chính 3 là một điều bé thấy được trong hình (G1), không phủ định, ≤ 8 từ, ghép được một ô (máy); q3, q5 sửa theo có `version` HEAD + 1; tester chấm đủ K1–K16 bài này.
- [ ] Mỗi dòng K3 trong mục Phạm vi (`cay/01:136`, `cay/05:153`, `cay/07:198`, `lon/03:192`, `ct/01:192`) đã sửa để chữ khớp hình, hoặc có dòng `> K3:` lý do pm nhận. Tester kiểm từng dòng, có khoá ảnh.
- [ ] G1, G5: `grep -niE 'phở|pho\b'` ở chữ bé nghe `co-the-cua-em/06` = 0 hoặc có ví dụ nơi khác đứng cạnh (tester ghi dòng); thẻ "Red light" thay bằng dấu hiệu tự nhiên; hai `fact` dặn an toàn `nui/05:175`, `nui/06:154` đã đổi hoặc có lý do (Quiz dựa vào).
- [ ] `gn/01` q5, `gn/04` q6: dấu hiệu chọn nằm ở câu chính hoặc `fact` của chính bài (K10), dòng `> dựa trên ô` trỏ đúng; `noi/05:184` câu chính một ý.
- [ ] `_topic.md` #5, #6 khớp ý chính hiện tại của `tt/01`, `tt/03`, `ct/02`–`ct/05` (tester so từng dòng); `grep -n 'herd\|festival'` ở ghi chú `>` các dòng đã kê = 0 (trừ dòng lịch sử ghi rõ "đã bỏ"); `nui-song-va-bien/_topic.md` có câu giải nghĩa luật "hình bờ biển Việt Nam"; `content/TEMPLATE.md` tiêu đề mục "Lời đọc ở `## Học`" nhắc Explorer.
- [ ] Tester chấm đủ K1–K16 `cay-quanh-em/01`, `bau-troi-ngay-va-dem/01`, `cay-quanh-em/07` và mọi bài đổi ý chính; lưới mỗi bài một dòng × 16 cột, ô T có `file:dòng`; 0 T nặng. Bài còn lại soát K3, K10, K11, K12, K13.

**Máy kiểm**
- [ ] `validate` toàn kho 0 lỗi; ở mọi bài đã sửa `age_words_en`, `hint_too_long`, `fact_numbers`, `fact_words_en`, `rubric_*` = 0 trước TTS; `measure-explorer` mười thư mục 0 vượt.
- [ ] K14 `terms --group explorer`: không bài Explorer nào tăng so số trước; vượt trần cả nhóm vẫn 1 (`ct/03`); Discoverer, Scientist trùng byte.
- [ ] Số khối bump đếm bằng grep `^version: ` so `git show HEAD:`, đều HEAD + 1; câu chỉ đổi lời có `> version giữ 1 (SK-164…)`; `ids` 0 trống.
- [ ] Dev bảng dòng đỏ theo cột ở A1, kẻ lại ở A3 có cột A3.

**Ảnh**
- [ ] `images check` mười thư mục JSON Explorer (dán số file, ≥ 64): `option_and_card` 2 → **0**, `twice_in_run` 0, `places_in_lesson` không tăng so số trước và `tt/02` −1; lệch khung `noi-song-tren-trai-dat` 24 → 0 hoặc mỗi dòng còn lại có lý do; `image_small` 0.
- [ ] Chuỗi `same_as` Explorer 2 → **0**; toàn kho 19 → 17 (dán danh sách); con trỏ chết toàn `content/images/` 0.
- [ ] Ảnh mới chỉ CC0/PD/CC BY hoặc giấy cắt style E, credit đủ, không AI; ảnh không mở được trang gốc ghi tên để pm đưa `cho-duy.md` mục 8. Tester mở bằng mắt 14 ảnh `q4_*` SK-163, `q5_old_tree`, `q2_calf` (trong app) và mọi ảnh mới; ghi kết luận từng ảnh.

**App**
- [ ] Lời mascot màn giỏ không cắt chữ VI với hai giỏ nhãn dài (`gn/06` "PLANT-EATER", `noi/06` "EATS LEAVES"): UI test bật VI chụp hai màn và khẳng định toàn lời hiện đủ (cách đo ios-dev ghi ở Thảo luận); tester xem ảnh; quét `fit85` hay `WordFitLayoutTests` không có nhãn mới bị cắt.
- [ ] `SK071RealLessonUITests.testShotsLesson2And5` xanh (hoặc thay bằng test đúng dạng `arrange_board`, có lý do).

**TTS, build, test**
- [ ] Một bản `run-vi.sh`: `pgrep -fl 'content-cli|cli.ts|run-vi'` rỗng → dòng `TTS VI: <agent>, bắt đầu <giờ>, PID <n>` ngay khi khởi động → `VIDONE`. Ghi số clip mới EN/VI, số clip VI mới còn cờ, hash gói phẳng và tách trước → sau; sáu bước build exit 0.
- [ ] iPhone 16 (tắt tiếng SK-113, `pgrep -x xcodebuild` rỗng trước): `KeyPointPicturesTests`, `RecapTests`, `ContentPackTests`, `InfoPlistTests`, `SK116ArrangeLabelsUITests` bảng Explorer, `SK161`/`SK162`/`SK163` kiểm gói, `SK071RealLessonUITests.testShotsLesson2And5`, `SK164…` (chơi trọn `cay/07` tới Thưởng, hai màn giỏ nhãn dài VI) xanh; ghi swap trước và sau.
- [ ] **Kèm SK-121:** kích thước `.app` Debug sau build (cùng cách đo SK-120: số byte và MiB) và kết luận về `GET` tĩnh; pm dùng số này để đóng hay giữ SK-121.

**Kết thúc**
- [ ] `[CẦN KIỂM]` mới liệt kê ở Thảo luận; pm cộng `cho-duy.md` mục 9.
- [ ] Commit một lần bằng `git commit -- <đường dẫn>`, message có `SK-164`, dòng cuối `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Không push.
- [ ] pm cập nhật `autopilot.md` (A5a, A5 gỡ các dòng đã trả), `progress-<ngày>.md`, SK-121 nếu đóng.

## Phụ thuộc
- SK-163 commit trước (số trước đo trên HEAD sau commit đó).
- TTS, build tuần tự; không chạy `build`/`tts` khi ios-dev đang build hay tester đang test; một simulator iPhone 16.
- Không chặn và không bị chặn bởi Duy thử bản Explorer (`cho-duy.md` mục 7), nghe clip (mục 8), chuyên môn (mục 9).

## Quyết định đã ghi
- (pm 11/12) **Việc kế sau SK-163 là A5, cắt phần Explorer thành SK-164.** Lý do: hàng "Ưu tiên sau đích" còn A4 (SK-121, chỉ chờ Duy upload R2 và một số đo) và A5 (nợ chất lượng, mở sau A2, A2 đã done); A5 quá lớn cho một ticket, phần Explorer là nợ mới nhất (ba lô soi vừa nhận), nằm trong P0 "Explorer trên máy" và Duy sắp thử bản Explorer; Discoverer, Scientist để ticket A5 sau.
- (pm 11/12) **Kèm phần đo của SK-121 vào lượt simulator SK-164.** Lý do: một simulator, một lượt test mỗi ticket; SK-123, SK-124 đã done, epic chỉ còn đo `.app` và kiểm `GET`, rẻ khi đã build.
- (pm 11/12) **Ba phiên content-editor theo nhóm chủ đề, mỗi phiên ≤ 7 bài** (P 4, Q 5, R 6). Lý do: bài học E2, E3.
- (pm 11/12) **`topic_play_*` chỉ xét ở bước 0**, đổi dạng Chơi không làm trong ticket này. Lý do: đổi Chơi là dựng lại màn, cần designer và test riêng; ticket này là nợ nhẹ.

## Câu hỏi còn mở
- (→ dev) Số trước mục 4, bảng `topic_play_*`, danh sách đủ 19 chuỗi `same_as`.
- (→ R) Ý chính 3 mới của `cay/07` (điều bé thấy được, ghép một ô) và q3, q5 sửa thế nào; ảnh cần thêm không.
- (→ Q) `ct/03:30`, `:32`, `ct/05:30` có ghép được ô mà không đổi ý bài Oak không; thẻ "Red light" thay bằng dấu hiệu gì.
- (→ ios-dev) Cách sửa lời mascot bị cắt và cách test chứng minh "không cắt".
- (→ designer) Ảnh dọc coat, T-shirt có không, hay đổi thẻ.

## Thảo luận

### pm mở ticket (11/12)
- Bài học SK-163 đưa vào phạm vi và tiêu chí: designer bàn giao kèm bảng `alt`/chữ bé nghe tả ảnh cũ; sau mọi lượt sửa chữ kiểm K10 cho câu Quiz dựa vào câu vừa sửa (R3 lỡ bỏ "Bright" ở `cay/04:171`); brief tester liệt kê tên bài bắt buộc chấm đủ (SK-163 thiếu `cay/01`, `bau/01`); designer đo tỉ lệ ảnh sau crop trước khi ghi khung; ghi swap trước và sau.
- Kế: phiên chính giao song song dev số trước + ba content-editor P, Q, R đọc và lập kế hoạch + ios-dev đọc nợ mascot + designer đọc mục 2; pm chốt bước 0 rồi mới sửa.
