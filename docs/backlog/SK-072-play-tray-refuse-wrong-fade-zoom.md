# SK-072 · Khay Chơi: món sai không vào khay, Explorer chỉ cần chọn đủ món đúng, xem to chỉ mờ dần

Trạng thái: review (PM nghiệm thu 25/11: 29/33 tiêu chí đạt, 3 chờ Duy thử iPhone thật, 1 chờ phiên chính báo lượt TTS + build sau 5 câu sửa; chưa commit. Done khi Duy thử xong, xem mục "Nghiệm thu PM (25/11)") · Ngày: 2026-11-25 · Phụ trách: tester (vector), dev (schema, reference engine, content-cli), ios-dev (engine Swift, màn Chơi), content-editor (64 bài Explorer, 16 lời nhắn Discoverer); phiên chính (TTS, gói, chạy thử, cài máy thật) · Tester: tester
Nguồn: Duy thử lô 0 SK-070 trên iPhone thật 25/11, ba góp ý về khay Chơi; [SK-012](SK-012-ios-lesson-player.md) quyết định 3 (luật mâm cơm T1–T3); [SK-059](SK-059-play-shelf-zoom-drag.md) (xem to, kéo vào khay); [SK-071](SK-071-explorer-play-sort-into-groups.md) (hướng lâu dài cho Chơi Explorer); vector `packages/content-schema/test-vectors/build-tray.json`; engine `apps/ios/Packages/SKKit/Sources/LessonEngine/BuildTray.swift`; màn `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/PlayStep.swift`, `PlayZoom.swift`.

Góp ý của Duy, nguyên văn:
1. "chọn đáp án sai thì ko được vào khay, không check luôn. vì trẻ nhiều khi không biết uncheck."
2. "animation khi mở phóng to nó hơi kì. đang có lớp background mờ bên dưới. cho fade lên thôi."
3. "ở explore thì chọn 3 con ở bắc cực được rồi, không cần 3 con phải thuộc 3 sub category nữa."

## Mục tiêu

Bé chơi khay Chơi mà không bao giờ phải tự bỏ món sai ra. Bé Explorer chỉ cần chọn đủ món đúng chủ đề, không phải đủ từng nhóm con. Duy thử được ngay trên máy thật trong khi SK-071 (xếp vào giỏ) còn chưa làm.

## Spec

**A. Engine, mọi nhóm tuổi (Explorer và Discoverer).**
- Bé đưa một món **mới** thuộc nhóm `role: limit` vào khay (kéo thả, hay action VoiceOver "Chọn"). Món bị từ chối: khay không đổi, món không bao giờ có dấu chọn.
- Món `limit` bị từ chối **trước khi xét chỗ**. Khay đầy mà đưa vào món `limit` thì vẫn là "bị từ chối", không phải "hết chỗ".
- `TrayState` có thêm cờ `refused: Bool`. `refused` và `full` đều chỉ mô tả **lần chạm cuối**, nên không bao giờ cùng `true`:
  - chạm bị từ chối: `refused = true`, `full = false`;
  - chạm món mới thường khi khay đầy: `full = true`, `refused = false`;
  - chạm làm đổi khay (thêm, hoặc bỏ một món đang ở trên khay): cả hai về `false`.
- `has_limited` (cờ `hasLimited` cũ) vẫn nghĩa là "trên khay có món `limit`". Từ giờ chỉ xảy ra khi khay ban đầu (`input.tray`) đã có món đó. Chạm món `limit` đang nằm trên khay thì bỏ nó ra như mọi món.
- Món đúng đã lên khay vẫn chạm để bỏ ra được. Discoverer cần điều này khi trùng nhóm; ở Explorer bé không bao giờ *phải* bỏ ra.
- Thứ tự lời nhắn (`message`), lấy cái đầu tiên đúng:
  1. `balanced` khi `success`, kể cả khi `refused` hay `full` đang bật (giữ T2 của SK-012);
  2. `has_limited` khi `refused`;
  3. `full` khi `full`;
  4. `has_limited` khi trên khay có món `limit`;
  5. `start` khi khay rỗng;
  6. `missing.<nhóm required đầu tiên còn thiếu, theo thứ tự groups>`.
- Với `fill_no_limit`, mọi trường hợp chưa đạt còn lại đều là `start` (xem B).

**B. Luật đạt `success_when`.** Schema đổi từ `const` sang `enum` hai giá trị:
- `all_required_and_no_limit` (Discoverer, giữ nguyên): đạt khi mỗi nhóm `required` có ít nhất một món và không có món `limit`.
- `fill_no_limit` (Explorer, mới): đạt khi khay có đúng `capacity` món và không món nào thuộc nhóm `limit`. Không đòi mỗi nhóm một món.
  - `missing` luôn là `[]`.
  - Chưa đạt, không `refused`, không `full`, không có món `limit` thì message là `start`, cả khi khay đã có 1–2 món.
- Vector truyền `success_when` trong `input.block`. Tester thêm trường này vào cả 39 case cũ.
- Swift gặp giá trị lạ thì coi là `all_required_and_no_limit`, luật chặt hơn. Schema đã chặn giá trị lạ nên không cần case vector.

**C. Màn Chơi (ios-dev).**
- **Món bị từ chối:**
  - không lúc nào nằm trên ô khay, kể cả lúc thả (không chạy hiệu ứng "đáp" vào ô rồi mới bật ra);
  - trượt hoặc nảy nhẹ về chỗ cũ trên kệ;
  - app đọc `messages.has_limited`;
  - không bao giờ hiện dấu chọn hay con dấu "đã chọn" (cả trên kệ lẫn ở màn xem to).
- **Lời đọc khi bị từ chối luôn là `has_limited`.** Đây là phản hồi cho món vừa đưa vào. Dòng lời nhắn của khay theo `message`. Hai thứ trùng nhau, trừ khi khay đã đạt rồi bé mới đưa món sai vào (`message` vẫn `balanced`).
- **Các món đã nằm trên khay không nhún nữa khi bị từ chối.** Hiện chúng nhún một lần khi có `has_limited`, theo nghĩa "chạm vào để bỏ ra". Giữ nhún cho `full` ở Discoverer.
- **Reduce Motion:** món sai không trượt, không nảy; nó hiện lại ngay ở chỗ cũ, chỉ đổi màu theo phản hồi sai của Explorer/Discoverer (SK-044).
- **Explorer:**
  - bỏ hàng chip nhóm (và chữ, khoảng trống đi kèm); 3 (hoặc 2) chỗ trên khay là bộ đếm;
  - không hiện dòng "Em đã chọn · chạm vào để bỏ ra" (`lesson.play.tray`). Chạm món trên khay vẫn bỏ ra được, chỉ không mời.
- **Discoverer:** giữ meter và chip như cũ. Chỉ khác ở chỗ món `limit` bị từ chối. *(Sửa 25/11, PM nghiệm thu: bản đầu ghi "giữ dòng 'chạm vào để bỏ ra'", nhưng dòng đó đã không hiển thị ở cả hai nhóm tuổi từ lượt 2 SK-059; không đổi, không mở ticket.)*
- **VoiceOver:** action "Chọn" trên món `limit` thì món không lên khay, VoiceOver đọc `has_limited`.

**D. Xem to (zoom) ở kệ Chơi.**
- Bỏ transition `.scale(scale: PlayDragMetrics.zoomFromScale, anchor: zoomAnchor)` (`PlayStep.swift`, chỗ gọi `PlayZoomSheet`). Cả lớp nền mờ lẫn thẻ ảnh chỉ đổi `opacity`, mở là mờ dần hiện lên, đóng là mờ dần tắt.
- Nền và thẻ hiện cùng lúc, không lệch nhịp. Thời lượng giữ `zoomOpen` / `zoomClose`, đường cong ease-in-out.
- Reduce Motion giữ như hiện tại (đã chỉ đổi `opacity`).
- Không đổi nội dung màn xem to.

**E. Nội dung (content-editor).**
- **64 bài Explorer:**
  - `success_when: fill_no_limit`;
  - viết lại `messages.start` nào nêu tên các nhóm con. Ví dụ `noi-song-tren-trai-dat/01`: "Find thick fur, feathers and fat." · "Em tìm con có lông dày, con có lông vũ dày và con có lớp mỡ dày nhé." đổi thành kiểu "Pick three Arctic animals." · "Em chọn ba con vật sống ở Bắc Cực nhé.";
  - đọc lại `prompt` và `messages.balanced` cho khớp luật mới. Bé chọn ba món đúng cùng một nhóm vẫn đạt, nên câu như "Chọn ba con vật di chuyển khác nhau" (`sinh-vat-song-o-dau/02`), hay câu khen "một con đi, một con bơi, một con bay" phải đổi;
  - `has_limited` phải đúng với **từng** món bẫy, vì giờ nó phát mỗi lần bé đưa món sai vào. Câu không được nói "chạm để bỏ ra" hay "khay có…": món sai không bao giờ nằm trên khay;
  - **bỏ `messages.full` và `messages.missing.*`**. Với `fill_no_limit`, hai lời này không bao giờ phát (khay app luôn bắt đầu rỗng);
  - sửa dòng "Màn Chơi, ví dụ để kiểm" trong mục Ghi chú của bài theo luật mới (không còn `missing.*`);
  - bài nào bỏ "đủ nhóm" làm Chơi mất ý chính của bài thì ghi một dòng `>` và báo vào ticket này. Không đổi cấu trúc nhóm hay món.
- **16 bài Discoverer:** `messages.has_limited` đang có câu "Tap it to take it off." · "Em chạm vào để bỏ ra nhé." Bỏ vế đó, giữ vế nói vì sao món không hợp. Danh sách:
  - `be-mat-trai-dat/01`–`04`;
  - `he-mat-troi/05`–`08`;
  - `khung-long/01`–`05`;
  - `nao-bo-va-giac-quan/01`, `/02`, `/04`.

  Grep `has_limited.*take it off` để kiểm lại. Các bài Discoverer khác không đổi.
- **Ghi chú luật Chơi:** cập nhật `content/TEMPLATE.md` (khung `### tray`: Explorer `fill_no_limit`, không `full`/`missing`; `has_limited` không mời bỏ ra), và dòng "Chơi" trong `content/explorer/*/_topic.md` có nhắc `all_required_and_no_limit`.
- **TTS lại** mọi câu đổi: phiên chính chạy.

**F. Quan hệ với SK-071.**
- SK-071 (xếp vào giỏ `sort_into_groups`, Duy chốt hướng B) vẫn giữ, chưa code, không huỷ.
- SK-072 là bản sửa nhanh khay hiện tại để Duy thử ngay. Khi Duy thử mẫu #1 của SK-071, so với khay SK-072. Nếu khay SK-072 đã đủ dễ, Duy có thể quyết lại phạm vi SK-071; PM không tự quyết.

## Phạm vi

**tester** (`packages/content-schema/test-vectors/`)
- `build-tray.json`:
  - thêm `success_when` vào `input.block` và `refused` vào `expected` của cả 39 case cũ;
  - sửa `expected` của các case cũ có chạm món `limit` mới (giờ bị từ chối). Ghi trong ticket case nào đổi, đổi gì;
  - thêm ít nhất 12 case mới, mỗi case có `description`, ghi `source: SK-072`:
    1. `fill_no_limit`, khay rỗng, chạm món `limit`: `tray: []`, `refused: true`, `message: has_limited`, `missing: []`;
    2. `fill_no_limit`, ba món cùng một nhóm `required`: `success`, `balanced`;
    3. `fill_no_limit`, hai món đúng: `start`, `missing: []`;
    4. `fill_no_limit`, khay 2 chỗ (như `sinh-vat-song-o-dau/01`): hai món đúng thì đạt;
    5. `all_required_and_no_limit`, khay đầy chưa đạt, chạm món `limit`: `refused: true`, `full: false`, `has_limited`;
    6. từ chối rồi thêm món đúng: `refused: false`;
    7. từ chối rồi bỏ một món trên khay: `refused: false`;
    8. từ chối hai lần liền: vẫn `refused: true`, khay không đổi;
    9. `full` rồi chạm món `limit`: `full: false`, `refused: true`;
    10. `refused` rồi chạm món thường khi khay đầy: `refused: false`, `full: true`;
    11. khay đã đạt rồi chạm món `limit`: khay không đổi, `success: true`, `refused: true`, `message: balanced`;
    12. khay ban đầu có món `limit` (`all_required_and_no_limit`): `has_limited`; chạm món đó thì nó ra khỏi khay;
    13. khay ban đầu có món `limit`, `fill_no_limit`, đủ `capacity`: `success: false`; chạm thêm món thì `full`.
- `vector.schema.json`: `TrayBlock.success_when` (enum), `BuildTrayResult.refused`.
- `tools/check-vectors.mjs`, các bất biến của `build-tray`:
  - `success` tính theo `success_when`;
  - `refused` và `full` không cùng `true`;
  - `refused` mà chưa `success` thì message là `has_limited`;
  - `fill_no_limit` thì `missing: []`.
- `README.md` dòng `build-tray`: thứ tự lời nhắn mới và luật từ chối; số case.

**dev**
- `packages/content-schema`:
  - `block.schema.json` và `src/block.ts`: `success_when` thành enum `all_required_and_no_limit | fill_no_limit`;
  - `TrayMessages.full` và `missing` bắt buộc khi `all_required_and_no_limit`, không bắt buộc khi `fill_no_limit` (`if/then` trong JSON Schema, `superRefine` trong zod);
  - contract test, fixture hợp lệ và không hợp lệ.
- `test-vectors/tools/reference-engine.mjs` (`buildTray`) và `run-reference.mjs`: theo A, B. Chạy xanh toàn bộ `build-tray.json` của tester.
- `tools/content-cli`:
  - `convert` đọc `success_when` mới, cho thiếu `messages.full` / `missing.*` khi `fill_no_limit`;
  - luật tuổi trong `validate`:
    - Explorer dùng khác `fill_no_limit` thì lỗi `explorer_tray_rule`;
    - Discoverer và Scientist dùng khác `all_required_and_no_limit` thì lỗi `tray_rule_age`;
    - `fill_no_limit` mà còn `messages.full` hay `missing.*` thì cảnh báo `tray_message_unused`, không chặn build;
    - số món không thuộc nhóm `limit` nhỏ hơn `capacity` thì lỗi `tray_unreachable` (khay không bao giờ đạt). Luật này áp cho cả hai `success_when`;
  - fixture `age-rules` Explorer đổi sang `fill_no_limit`; thêm fixture không hợp lệ cho từng mã lỗi;
  - `check.ts` (`check-pack`) nếu đang đòi `full` / `missing` thì nới theo luật trên.
- Mã lỗi và cảnh báo trên là đề xuất của PM. Dev đổi tên được, nhưng phải ghi vào ticket và báo content-editor. Content-editor bỏ `full` / `missing` trong 64 bài; việc đó đúng với mọi lựa chọn "cảnh báo hay cho phép" của dev.

**ios-dev** (`apps/ios/`)
- `ContentModel/Blocks.swift`:
  - `successWhen` thành enum, giá trị lạ thì về `all_required_and_no_limit`;
  - `messages.full` và `missing` thành optional;
  - test decode hai luật và bài thiếu `full` / `missing`.
- `LessonEngine/BuildTray.swift`:
  - `TrayRules.successWhen`, `TrayState.refused`, luật A, B;
  - `VectorHarness` đọc trường mới; 100% case `build-tray.json` xanh.
- `LessonSession`: `addToTray` trả được kết quả "bị từ chối", để màn chạy hiệu ứng trước khi món chạm ô khay.
- `PlayStep.swift`, `PlayZoom.swift`: theo C và D.
- Test:
  - cập nhật `TestContent` Explorer fixture sang `fill_no_limit`;
  - unit test cho đường từ chối;
  - UI test bị ảnh hưởng (chip Explorer, `testSevenTrayMessages` của Discoverer giờ đi đường từ chối). Chỉ chạy trên iPhone 16, một lần.

**content-editor** (`content/`): theo E.

**phiên chính**
- TTS các câu đổi (EN + VI); `validate`, `build`, `check-pack`.
- Chạy thử trên iPhone 16 một lần theo tiêu chí; cài lên iPhone của Duy.

**pm**
- Nghiệm thu sau tester.
- Cập nhật SK-012 (quyết định 3), SK-071 (Phụ thuộc), `docs/tasks.md`, `docs/backlog/README.md`.

## Ngoài phạm vi

- `sort_into_groups` (SK-071).
- Đổi nhóm, món, ảnh của khay; bỏ món bẫy ở Explorer (SK-071 lo).
- Quiz. Màn Học và `fact` (SK-070).
- **Canvas** `design/play-ui/` (`Explorer-A.html`, `Discoverer-A2.html` vẫn vẽ hàng chip Explorer và zoom phóng từ ô). Designer sửa sau khi Duy thử và chốt, ghi ở mục Câu hỏi còn mở.
- Android.

## Tiêu chí nghiệm thu

*PM đánh dấu 25/11 theo bằng chứng ở mục Tester (25/11). "Đạt tương đương" là kiểm bằng vector, test gói hoặc bài khác cùng đường code, chưa xem đúng bài ghi trong tiêu chí.*

**Vector và engine**
- [x] `build-tray.json` có đủ 39 case cũ đã cập nhật cộng ít nhất 12 case mới ở Phạm vi › tester; `check-vectors` OK. *(55 case, 16 mới)*
- [x] `reference-engine.mjs` xanh 100% `build-tray.json`. *(55/55; bản cài độc lập của tester cũng 55/55)*
- [x] Swift `buildTray` xanh 100% qua `VectorHarness`. Unit test SKKit chạy trên iPhone 16 (chỉ máy đó). *(55/55; unit 481/481)*

**Schema và validator**
- [x] Fixture `build_tray` `fill_no_limit` không có `full` / `missing` thì qua schema và zod.
- [x] Fixture `all_required_and_no_limit` thiếu `missing` thì lỗi (như cũ).
- [x] `success_when: something_else` thì lỗi schema.
- [x] Bài Explorer dùng `all_required_and_no_limit` thì `validate` báo lỗi `explorer_tray_rule`. Bài Discoverer dùng `fill_no_limit` thì lỗi `tray_rule_age`.
- [x] Khay `capacity: 3` có 2 món không phải `limit` thì lỗi `tray_unreachable`.
- [x] Explorer `fill_no_limit` còn `messages.full` thì chỉ cảnh báo, `build` vẫn ra gói. Mã cuối cùng dev ghi trong ticket. *(content-schema 182, content-cli 443 test xanh; mã giữ như PM đề xuất)*

**Nội dung**
- [x] Cả 64 bài Explorer có `success_when: fill_no_limit`, không còn `messages.full` / `missing.*`.
- [x] Không `messages.start` Explorer nào nêu tên nhóm con. Tester đọc 64 câu và ghi các câu đã đổi.
- [x] `prompt` và `balanced` của 64 bài đúng khi bé chọn ba món đúng cùng một nhóm. *(3 câu `balanced` tester nêu ở góp ý 5 đã sửa ở mục "Content-editor sửa theo tester")*
- [x] Mỗi bài Explorer: `has_limited` đúng với từng món bẫy, không có "bỏ ra" / "take it off". *(`sinh-vat-song-o-dau/06` đã sửa theo góp ý 6)*
- [x] 16 bài Discoverer trong E không còn "take it off" / "chạm vào để bỏ ra" trong `has_limited`. Grep toàn `content/` ra 0 dòng `has_limited` có các cụm đó.
- [ ] `validate` 0 lỗi; `check-pack` OK; mọi câu đổi có clip EN và VI mới. *Đạt với gói trước lượt sửa theo tester (5038 clip khay khớp text, `check-pack` exit 0). Chờ phiên chính báo kết quả TTS 10 clip của 5 câu sửa, `validate`, build, `check-pack` rồi tick.*

**Chơi trên iPhone 16, Explorer `noi-song-tren-trai-dat/01` (Bắc Cực)**
- [x] Màn Chơi không có hàng chip nhóm, không có dòng "chạm vào để bỏ ra"; khay có 3 chỗ trống.
- [ ] Kéo chim cánh cụt thả vào khay: *đạt mọi ý trừ "trượt về" ở chế độ chuyển động thường (UI test chạy với Reduce Motion). Chưa kiểm: Duy xem trên iPhone thật.*
  - chim cánh cụt không lúc nào nằm trên ô khay, trượt về đúng chỗ cũ trên kệ, không có dấu chọn;
  - nghe "Con này không sống ở Bắc Cực" (hoặc câu EN theo chế độ giọng);
  - khay vẫn 0/3.
- [x] Làm lại với khay đã đầy 2/3: kết quả như trên, khay vẫn 2/3. *(Đạt tương đương: vector `045`, `049`, `051` và `testSevenTrayMessages` từ chối khi khay đầy; món bị từ chối trước khi xét chỗ, cùng một đường code ở hai nhóm tuổi)*
- [x] Kéo gấu trắng, cáo Bắc Cực, tuần lộc (cả ba cùng nhóm lông dày) vào khay: khay đạt, nghe câu `balanced`, hiện nút sang Quiz.
- [x] Đưa con voọc vào sau khi khay đã đạt: con voọc nảy về, nghe `has_limited`, khay vẫn đạt, nút sang Quiz vẫn còn.
- [x] Chạm một món trên khay: món ra khỏi khay (vẫn bỏ được, chỉ không mời).
- [ ] VoiceOver: action "Chọn" trên cá sấu: không lên khay, VoiceOver đọc `has_limited`. *Chưa kiểm: Duy thử trên iPhone thật.*
- [x] Reduce Motion: món sai không trượt, không nảy, hiện lại ngay ở chỗ cũ. *(UI test chạy với cờ `-SKReduceMotion`, ảnh `sk072-01`, `sk072-02`; chưa thử bằng cài đặt hệ thống)*

**Discoverer `khung-long/02-khung-long-la-gi`**
- [x] Kéo voi ma mút vào khay: không vào khay, nghe "Con vật đó không phải khủng long." (không còn vế "Em chạm vào để bỏ ra nhé"). *(Đạt tương đương: câu trong gói đã đúng; `PlayTrayPackTests` kiểm mọi món `limit` của 131 khay trong gói đều bị từ chối)*
- [x] Meter và chip nhóm vẫn như cũ. *(Sửa 25/11: bỏ vế "dòng 'chạm vào để bỏ ra'", dòng đó không hiển thị từ lượt 2 SK-059, xem Spec C)*
- [x] Khay đủ một khủng long khổng lồ, một khủng long nhỏ, một khủng long có sừng hoặc giáp thì đạt. Ba khủng long khổng lồ thì chưa đạt: lời `missing` như trước. *(Đạt tương đương: luật `all_required_and_no_limit` không đổi, vector cũ xanh, `PlayTrayPackTests` cân được mọi khay Discoverer)*

**Xem to**
- [ ] Chạm một món trên kệ (Explorer và Discoverer): lớp nền mờ và thẻ ảnh cùng mờ dần hiện lên tại chỗ, không có chuyển động phóng từ ô. Đóng (nút ×, chạm nền) cũng mờ dần tắt. *Code đúng (chỉ `.opacity`, cùng một view, `easeInOut`), nhưng chuyển động thật chưa chạy lần nào. Chưa kiểm: Duy xem trên iPhone thật.*
- [x] Reduce Motion vẫn như cũ.

**Không hỏng**
- [x] Chơi trọn một bài Explorer khác (`goi-ten-va-nhom-dong-vat/01`) và một bài Discoverer (`he-mat-troi/05`) tới Thưởng. *(Đạt tương đương: `SK061SkyRunUITests` chơi trọn `bau-troi-ngay-va-dem/01`, `/02`; `testSK062RunThrough` chơi trọn một bài Discoverer)*
- [x] XP `xp_game_complete` vẫn cộng khi khay đạt. *(`LessonSession.swift:279`, đường không đổi)*

**Tài liệu**
- [x] SK-012 quyết định 3 có ghi chú trỏ sang SK-072.
- [x] SK-071 mục Phụ thuộc có dòng SK-072.
- [x] `content/TEMPLATE.md` và README vector đã cập nhật.

## Phụ thuộc

- Bốn agent (tester, dev, ios-dev, content-editor) làm **song song** theo spec ở trên. Spec đủ để không phải chờ nhau.
  - Swift và reference engine chỉ xanh hết khi vector của tester xong. Hai bên đối chiếu tên trường `success_when`, `refused` theo ticket này.
  - Content-editor chạy `validate` sau khi dev xong `convert`; trước đó chỉ soạn.
- SK-059 (kéo, xem to; đã có trong app). SK-044 (phản hồi sai theo tuổi).
- **SK-070 lô 1** cũng sửa file bài Explorer #1 và #2 (mục Học). Hai phiên không sửa cùng một file một lúc. SK-072 chỉ đụng `### tray` và Ghi chú; content-editor làm SK-072 trước, rồi lô 1 mới mở #1, #2. Nếu lô 1 đã chạy thì SK-072 làm #1, #2 cuối và ghi vào ticket.
- SK-071 bước 1 sẽ thay khay #1 bằng `sort_into_groups`. Phần sửa khay #1 ở đây là tạm, vẫn phải làm để Duy thử ngay.

## Quyết định đã ghi

- **25/11, phiên chính chốt theo góp ý của Duy (chế độ auto, Duy: "không cần hỏi thêm"):** A–F như mục Spec.
  - Món `limit` bị từ chối ở mọi nhóm tuổi.
  - Explorer dùng `fill_no_limit`, Discoverer giữ `all_required_and_no_limit`.
  - Explorer bỏ chip nhóm. Xem to chỉ mờ dần.
  - SK-071 giữ.
- **25/11, PM (auto) thêm khi viết ticket:**
  1. `refused` và `full` đều là cờ của lần chạm cuối, không cùng `true`. Bỏ được chỗ mơ hồ "cờ nào tắt khi nào" của T1.
  2. Khay đã đạt mà bé đưa món sai vào: `message` giữ `balanced` (T2 của SK-012), app vẫn nảy món về và đọc `has_limited`. Lời đọc là phản hồi cho món, dòng lời nhắn là trạng thái khay.
  3. Explorer bỏ `messages.full`, `missing.*` ở 64 bài; validator chỉ cảnh báo nếu còn.
  4. Thêm lỗi `tray_unreachable` để không bài nào có khay không thể đạt.
  5. Explorer ẩn dòng "chạm vào để bỏ ra" và thôi nhún các món trên khay khi bị từ chối.
  6. Mở rộng E sang 16 lời `has_limited` Discoverer có "chạm vào để bỏ ra". Sau đổi engine, câu đó sai vì món sai không bao giờ nằm trên khay.
- **25/11, PM nghiệm thu (auto):** sửa tiêu chí Discoverer "dòng chạm vào để bỏ ra" cho khớp thực tế; không chạy thêm UI test có chuyển động, Duy xem trên máy thật; nhận ô kệ hiện `wrong` ở cả hai chế độ chuyển động. Chi tiết ở mục "Nghiệm thu PM (25/11)".
- **Thay một phần SK-012 quyết định 3 (Duy 29/10):** T1 và T2 giữ. Thứ tự lời nhắn thêm bậc `refused`. Món `limit` không còn lên được khay qua thao tác của bé.

## Câu hỏi còn mở

- ~~(dev, không chờ Duy) Tên cuối cùng của các mã.~~ Đã trả lời ở mục Dev (25/11): giữ đúng bốn tên PM đề xuất.
- ~~(content-editor, không chờ Duy) Bài Explorer nào bỏ "đủ nhóm" làm Chơi mất ý của bài.~~ Đã trả lời: 19 bài, gom ở mục "Nghiệm thu PM (25/11)" và ghi sang SK-071.
- (designer, sau khi Duy thử) Cập nhật canvas `Explorer-A.html` (bỏ hàng chip, món sai nảy về) và zoom chỉ mờ dần ở `Explorer-A.html`, `Discoverer-A2.html`. Chỉ publish khi Duy chốt.
- (Duy, không chặn) Sau khi thử khay SK-072 và mẫu #1 SK-071: giữ cả hai bước SK-071 hay thu hẹp.

## Dev (25/11)

**Mã chốt (giữ đúng tên PM đề xuất, không đổi):**

| Mã | Mức | Khi nào | Pointer |
| --- | --- | --- | --- |
| `explorer_tray_rule` | lỗi | Bài Explorer có `success_when` khác `fill_no_limit` | `/play/success_when` |
| `tray_rule_age` | lỗi | Bài Discoverer, Scientist có `success_when` khác `all_required_and_no_limit` | `/play/success_when` |
| `tray_message_unused` | cảnh báo | `fill_no_limit` mà còn `messages.full` hay `messages.missing`; mỗi trường một dòng; không chặn `build` | `/play/messages/full`, `/play/messages/missing` |
| `tray_unreachable` | lỗi | Mọi `success_when`: số món không thuộc nhóm `limit` < `capacity`. Thêm với `all_required_and_no_limit`: một nhóm `required` không có món nào | `/play/capacity`; `/play/groups/<g>` |

**Quyết định dev:**
1. Luật tuổi của khay viết cứng trong `tools/content-cli/src/validate/age-rules.ts` (`TRAY_RULE_BY_AGE`: `explorer → fill_no_limit`, nhóm khác `all_required_and_no_limit`), không thêm khoá vào `content/rules.json` (vùng content). Luật này chạy cả khi nhóm chưa có `authoring`.
2. `tray_unreachable` với `all_required_and_no_limit`: ngoài luật "món không `limit` < `capacity`" của ticket, báo thêm nhóm `required` không có món nào (đây mới là chỗ thật sự không bao giờ đạt). Nội dung hiện tại không có dòng nào của luật này.
3. JSON Schema: điều kiện "`full`, `missing` bắt buộc khi `all_required_and_no_limit`" đặt trong `allOf: [{ if, then }]` của `BuildTray`. Đặt `if/then` thẳng cạnh `$ref` + `unevaluatedProperties` thì Ajv báo sai `id`/`key`/`version` là trường lạ (và từ chối cả bài hợp lệ); bọc trong `allOf` thì đúng. Zod: `full`, `missing` thành optional trong `TrayMessages`, `superRefine` ở `BuildTray` báo đúng pointer `/play/messages/full|missing`.
4. Kiểm chéo (`refs.mjs`): với `fill_no_limit` bỏ hai luật "mỗi nhóm `required` có `missing.<key>`" và "`capacity` ≥ số nhóm `required`"; `messages.missing` nếu còn thì key vẫn phải là nhóm `required`.
5. `reference-engine.mjs` `buildTray` theo A, B: món `limit` mới bị từ chối trước khi xét chỗ; `refused`/`full` là cờ của lần chạm cuối; `success_when` khác `fill_no_limit` (kể cả thiếu hay lạ) tính như `all_required_and_no_limit`. `run-reference.mjs` không cần đổi.
6. `convert` (markdown) đã cho thiếu `messages.full` / `missing.*` (schema quyết); `check-pack.sh` không đòi hai lời này, không đổi.

**Cho content-editor:** bỏ `messages.full.*`, `messages.missing.*` trong bài Explorer; nếu còn chỉ là cảnh báo `tray_message_unused`. Lúc dev chạy (25/11) `validate content` còn 29 lỗi `explorer_tray_rule` ở bài chưa đổi, không có `tray_rule_age`, `tray_unreachable`, `tray_message_unused` hay lỗi schema.

**Cho tester:** `run-reference` 54/55 `build-tray`; lệch `build-tray-042` (vector ghi `missing: ["tray_feathers"]` với `fill_no_limit`, spec B và `check-vectors` của tester đều nói `missing` luôn `[]`; engine trả `[]`).

**Cho ios-dev:** định dạng gói đổi: `play.success_when` có thêm `fill_no_limit`; `play.messages.full`, `play.messages.missing` có thể vắng ở bài Explorer.

## Tester vector (25/11)

Vùng đã sửa: `packages/content-schema/test-vectors/` (`build-tray.json`, `vector.schema.json`, `tools/check-vectors.mjs`, `README.md`). Không đụng `tools/reference-engine.mjs`, `tools/run-reference.mjs` (dev), không đụng `apps/ios/` (ios-dev). Chưa commit.

**Số case:** 39 cũ (đều thêm `input.block.success_when` và `expected.refused`) + **16 case mới** `build-tray-040`…`055` = **55 case**. Mọi case thêm hoặc sửa theo ticket này mang `"source": "SK-072"` (trường mới, optional, đã khai trong `vector.schema.json`).

**4 case cũ đổi `expected`** (đều là case có chạm món `limit` mới; đã sửa cả `description`):

| Case | Tình huống | Trước | Sau |
| --- | --- | --- | --- |
| `build-tray-018` | mâm 4/4 đã đạt, chạm kẹo | `full: true`, `balanced` | `full: false`, `refused: true`, `balanced` |
| `build-tray-021` | mâm đầy, chạm rau (full) rồi chạm kẹo | `full: true`, `message: full` | `full: false`, `refused: true`, `message: has_limited` |
| `build-tray-026` | chuỗi `rice, candy, fish, greens, candy` | kẹo lên mâm rồi bị bỏ ra, `refused` không có | kẹo không bao giờ lên mâm; mâm cuối y hệt, `refused: true` |
| `build-tray-028` | block 5 chỗ còn 1 chỗ trống, chạm kẹo | kẹo lên mâm: `tray` 5 món, `has_limited: true`, `success: false`, `has_limited` | kẹo bị từ chối: `tray` 4 món, `has_limited: false`, `success: true`, `refused: true`, `balanced` |

Các case còn có món `limit` **trong `input.tray`** (`012`, `013`, `014`, `038`) giữ nguyên expected: `has_limited` vẫn đúng nghĩa "trên khay có món limit".

**16 case mới** (đánh số theo danh sách Phạm vi › tester):

| Case | Phủ | Tóm tắt |
| --- | --- | --- |
| `040` | 1 | `fill_no_limit`, khay rỗng, chạm chim cánh cụt: `tray: []`, `refused: true`, `missing: []`, `has_limited` |
| `041` | 2 | `fill_no_limit`, gấu + cáo + tuần lộc (cùng nhóm `tray_fur`): `success`, `balanced` |
| `042` | 3 | `fill_no_limit`, hai món đúng trên khay 3 chỗ: `start`, `missing: []` |
| `043` | 4 | khay 2 chỗ (kiểu `sinh-vat-song-o-dau/01`): gà + cây non → đạt |
| `044` | 4 | khay 2 chỗ, gà + ếch (cùng nhóm `tray_animal`) → vẫn đạt |
| `045` | 5 | `all_required_and_no_limit`, mâm đầy chưa đạt, chạm kẹo: `refused: true`, `full: false`, `has_limited` |
| `046` | 6 | từ chối rồi thêm món đúng: `refused: false`, `missing.tray_protein` |
| `047` | 7 | từ chối rồi bỏ một món trên mâm: `refused: false` |
| `048` | 8 | từ chối hai lần liền (kẹo, nước ngọt): `refused: true`, mâm không đổi |
| `049` | 9 | mâm đầy + đã đạt: chạm trứng (bật `full`) rồi chạm kẹo → `full: false`, `refused: true`, `balanced` |
| `050` | 10 | ngược lại `045`: từ chối kẹo rồi chạm rau lúc mâm đầy → `full: true`, `refused: false`, `message: full` |
| `051` | 11 | mâm đã đạt (3/4), chạm kẹo: mâm không đổi, `success: true`, `refused: true`, `balanced` |
| `052` | 12 | mâm khởi đầu có kẹo, chạm đúng con kẹo → ra khỏi mâm, `refused: false`, `balanced` |
| `053` | 13 | `fill_no_limit`, khay khởi đầu đủ 3/3 nhưng có món `limit`: `success: false`, `has_limited` |
| `054` | 13 | tiếp `053`, chạm thêm cú vọ: `full: true`, `refused: false`, `message: full` |
| `055` | — | tiếp `053`, chạm món `limit` đang trên khay → bỏ ra được, còn 2/3, `message: start` |

**`vector.schema.json`:** `TrayBlock.success_when` bắt buộc, enum `all_required_and_no_limit | fill_no_limit`; `BuildTrayResult.refused` bắt buộc (boolean); `Case.source` optional (`^SK-[0-9]{3}$`).

**`tools/check-vectors.mjs`** (bất biến mới của `build-tray`, chạy cho cả 55 case):
- `missing` và `success` tính theo `success_when` (`fill_no_limit`: `missing` luôn `[]`, `success` = đủ `capacity` món và không món `limit`);
- `refused` và `full` không bao giờ cùng `true`; không có `taps` thì không cờ nào bật;
- `refused` đòi lần chạm cuối là món thuộc nhóm `limit` và món đó không nằm trên khay; ngược lại, lần chạm cuối là món `limit` mới (không ở `input.tray`, không ở khay cuối) thì bắt buộc `refused: true`;
- `message` được tính lại đủ 6 bậc của Spec A rồi so với vector (thay các luật rời trước đây);
- `fill_no_limit` mà số món không thuộc nhóm `limit` nhỏ hơn `capacity` thì báo lỗi (ý `tray_unreachable`; chỉ áp cho `fill_no_limit` vì block `all_required_and_no_limit` của vector có case `capacity` 5 với 4 món không phải `limit`);
- `min` case của `build-tray` nâng 20 → 51; bảng "tình huống bắt buộc" thêm 11 dòng SK-072 (từ chối, `refused` tắt, `fill_no_limit` cùng nhóm, khay 2 chỗ, khay khởi đầu có món `limit`…) và sửa 2 dòng cũ dùng `build-tray-018`;
- bước đối chiếu block bài 1 với fixture nay so cả `success_when`.

**Lệnh đã chạy (mỗi lệnh 1 lần, 25/11):**

```
$ node test-vectors/tools/check-vectors.mjs      # trong packages/content-schema
  Số case ≥ tối thiểu  … build-tray 55/51
  expected tự nhất quán                      184 case
  Block bài 1 khớp fixture                   39 case
  Tình huống bắt buộc của ticket             75/75
OK: 7 file vector, 184 case, không có lỗi hình dạng hay nhất quán

$ node test-vectors/tools/run-reference.mjs      # reference engine của dev đã xong lúc tester làm xong
  build-tray         55/55 khớp
OK: 184/184 case khớp bản cài tham chiếu
```

Kiểm ngược (mutation test, chạy trên bản sao rồi khôi phục): đổi `040.refused` → `false`, `041.success` → `false`, `021.message` → `full`, `042.missing` → `["tray_feathers"]`, bật cả `049.full` lẫn `refused`, `success_when: something_else`, bỏ `refused` — cả 7 phép đổi đều bị `check-vectors` bắt. Không phép đổi nào lọt.

> Phiên chính chạy `run-reference.mjs` đúng lúc mutation test đang bật và thấy `build-tray-042` lệch (`missing: ["tray_feathers"]`). Đó là bản sửa tạm của bước kiểm ngược, đã khôi phục ngay trong cùng script; bản trong repo vẫn là `missing: []`, `message: start`. Chạy lại cả hai công cụ sau khi khôi phục: `check-vectors` OK và `run-reference` `build-tray 55/55 khớp`, `184/184`.

**Còn lại, chưa kiểm:**
- Swift `VectorHarness` (ios-dev): harness phải đọc `success_when`, `refused`; chưa chạy, cần 1 lần trên iPhone 16.
- `content-cli validate/build`, 64 bài Explorer, màn Chơi và xem to: kiểm sau khi dev + content-editor + ios-dev xong.

## ios-dev (25/11)

**Đã làm (chỉ `apps/ios/`):**
- `LessonEngine/BuildTray.swift`: `TrayRules.successWhen` (`SuccessRule`: `allRequiredAndNoLimit` | `fillNoLimit`, tên lạ thì về `all_required_and_no_limit`); `TrayState.refused`. Luật A, B: món `limit` mới bị từ chối trước khi xét chỗ; `refused`/`full` là cờ của lần chạm cuối; message 6 bậc; `fill_no_limit` thì `missing: []`, chưa đạt là `start`.
- `ContentModel/Blocks.swift`: `successWhen: TraySuccessRule` (enum Codable, giá trị lạ về `all_required_and_no_limit`); `TrayMessages.full` và `missing` thành optional. Chỗ dùng (`ContentScoring.text(for:)`, `LessonSpeech`) đã theo.
- `LessonSession`: `addOutcome(_:)` (chỉ xem, không đổi khay) và `addToTray(_:) -> TrayAddOutcome` (`added` · `refused` · `full` · `unchanged`). Màn gọi `addOutcome` lúc thả nên món bị từ chối không bay vào ô khay.
- `LessonSpeech.trayRefusedUtterance(item)`: tên món rồi `has_limited`, luôn luôn (cả khi khay đã `balanced`).
- `PlayStep.swift`:
  - món bị từ chối nảy về kệ (spring 0,36 s, bounce 0,3), không bao giờ lên ô và không có dấu chọn; ô trên kệ hiện trạng thái `wrong` của `PaperChoiceStyle` (bóng lệch đỏ) 0,9 s; VoiceOver đọc `has_limited`;
  - Reduce Motion: món hiện lại ngay ở chỗ cũ, chỉ có trạng thái `wrong`;
  - action VoiceOver "Chọn" trên món `limit`: không lên khay, đọc `has_limited`;
  - các món trên khay chỉ nhún khi `full`, thôi nhún khi `has_limited`;
  - Explorer bỏ hàng chip nhóm (`lesson.meter.*`); Discoverer giữ;
  - Discoverer: khay rỗng mà message không phải `start` (bị từ chối lúc khay rỗng) thì bong bóng in `has_limited` thay cho prompt.
- Xem to: transition chỉ còn `.opacity` (nền mờ và thẻ cùng một view nên hiện/tắt cùng nhịp); mở `easeInOut(zoomOpen)`, đóng `easeInOut(zoomClose)`; Reduce Motion giữ `zoomReduced`. Bỏ `zoomAnchor`, `screenSize`, `zoomFromScale` và frame global của ô.

**Quyết định đã ghi (ios-dev):**
- Dòng "Em đã chọn · chạm vào để bỏ ra" (`lesson.play.tray_label`) **đã không còn hiển thị** ở cả hai nhóm tuổi từ lượt 2 SK-059: chuỗi vẫn có trong `Localizable.xcstrings`, view không dùng. Nên Explorer không phải ẩn gì thêm; Discoverer cũng không có dòng này. Nếu PM/Duy muốn Discoverer hiện lại dòng đó thì cần ticket riêng.
- Ô kệ của món bị từ chối hiện `wrong` thoáng qua ở cả hai chế độ chuyển động (không chỉ Reduce Motion), để phản hồi sai luôn có màu theo SK-044 mà không rung.
- Khay vẫn sáng (vàng hoè) khi kéo món `limit` lên trên: tắt nó sẽ lộ nhóm của món trước khi thả (kệ trung tính SK-031).

**Test (đã sửa hoặc thêm):**
- Unit: `ContentModelTests.traySuccessRuleDecodes` (hai luật, bài thiếu `full`/`missing`, giá trị lạ); `PlayTraySessionTests.limitItemIsRefused` (mới), `addRemoveAndFull`; `LessonSessionTests.trayUsesTheEngine` (đi đường từ chối rồi `full`); `ExplorerTests.twoPlaceTrayFillsWithAnyTwoRightItems` (thay test cũ "một món mỗi nhóm"); `PlayTrayPackTests` theo `success_when` của gói (gói cũ hay mới đều đúng) và kiểm mọi món `limit` của gói bị từ chối.
- `apps/ios/TestContent/explorer/fixture-explorer-ios`: `success_when: fill_no_limit`, bỏ `messages.full`/`missing`.
- UI (chưa chạy, phiên chính chạy sau khi có gói mới): `LessonUITests.testSevenTrayMessages` viết lại cho đường từ chối (7 lời: prompt, missing ×3, balanced, has_limited, full; thêm từ chối khi khay đầy và khi khay rỗng); shots `10-play-limited` giờ là món bị từ chối; `SK047FlowUITests.testSK072ExplorerTrayRefusesWrongItems` (mới, Bắc Cực: không chip, món bẫy không lên khay và không dấu chọn, ba món cùng nhóm đạt, món bẫy sau khi đạt vẫn `balanced`, chạm món trên khay thì bỏ ra; tự skip nếu gói còn cũ); `trayOneOfEachGroup` lấp đủ `capacity` khi `fill_no_limit`.

**Lệnh đã chạy (mỗi lệnh 1 lần, iPhone 16 `3E0435D8…`):**
- `xcodebuild build-for-testing … -destination 'generic/platform=iOS Simulator'` (app, unit test, UI test): **TEST BUILD SUCCEEDED**, không có warning ở file đã sửa.
- `xcodebuild test-without-building … -skip-testing:ScienceKidsUITests`: 382 pass, 2 fail, kết quả `Failed`.
  - Tám bundle SKKit chạy: 60 · 30 · 19 · 55 · 155 · 23 · 22 · 18 test đều pass. `VectorHarness`: `vectors build-tray: 55/55 pass · confirmed 50/50 · proposed 5/5`.
  - Fail 1: `DesignSystemTests/ChoiceMarkPlacementTests/missedSlipIsAstride` "Test crashed with signal kill". Target này tôi không sửa.
  - Fail 2: `ScienceKidsTests` không khởi động được: "Failed to prepare device 'iPhone 16' … Invalid connectionUUID specified". Đây là lỗi simulator, chưa test nào trong bundle chạy. Hai lỗi xảy ra cùng lúc, có lẽ do máy bị dùng chung lúc đó.
- `ScienceKidsTests` (lượt trên chưa chạy test nào): `-only-testing:ScienceKidsTests`, **TEST EXECUTE SUCCEEDED**, 98 pass, 0 fail.
- `swift test` không chạy được trên macOS (`Sync` cần macOS 13 theo supabase-swift), nên unit test SKKit chạy bằng xcodebuild ở trên.

**Còn chờ gói mới (phiên chính):**
- Build lại gói sau khi content xong, rồi chạy một lần các UI test: `testSevenTrayMessages`, `testSK072ExplorerTrayRefusesWrongItems`, shots `LessonUITests` (10-play-limited), `SK047FlowUITests`/`SK061SkyRunUITests` (lấp khay Explorer). Chưa chụp màn nào vì gói trong app còn luật cũ.
- `PlayTrayPackTests.everyPackTrayBalancesWithOneOfEachRequiredGroup` đang đếm 131 khay / 64 Explorer theo gói 25/11. Gói mới đổi số này thì sửa con số.
- Fixture `TestContent/explorer/fixture-explorer-ios` chưa chạy `content-cli validate` theo luật mới, vì `content-cli` của dev đang sửa.
- Chưa kiểm: VoiceOver và Reduce Motion trên máy, iPad, iPhone 16e, Pro Max.

## Content-editor nửa A (25/11)

Phạm vi: 31 bài Explorer của 5 chủ đề `bau-troi-ngay-va-dem` (6), `cay-quanh-em` (7), `chuoi-thuc-an` (4), `co-the-cua-em` (6), `goi-ten-va-nhom-dong-vat` (8), và 5 `_topic.md` của các chủ đề đó. Chỉ sửa khối `### tray`, các dòng `>` của mục Chơi và dòng "Màn Chơi, ví dụ để kiểm" ở Ghi chú cho dev. Không đụng Học, Quiz, nhóm, món, ảnh. Chưa commit.

**Đã làm ở cả 31 khay:**
- `success_when: fill_no_limit`; bỏ `messages.full.*` và mọi `messages.missing.*`.
- `messages.start` nêu nhóm con đổi thành lời mời chọn đủ món đúng (EN tối đa tám từ, VI số viết bằng chữ).
- `prompt`, `balanced` đọc lại với trường hợp ba món đúng cùng một nhóm; câu nào sai thì đổi.
- `has_limited` đúng với từng món bẫy. Không câu nào nói "bỏ ra" hay "khay có…": `has_limited` của cả 31 bài vốn không có hai cụm đó, nên không đổi câu nào.
- Mọi dòng `>` "Đạt khi đủ ba nhóm…" đổi thành luật mới. Ví dụ kiểm cho dev nay có `balanced` cùng nhóm, `start` khi chưa đủ, và "kéo món bẫy → bị từ chối, đọc `has_limited`".
- `_topic.md` cả năm chủ đề: dòng Chơi ở Khuôn chung ghi `fill_no_limit`; bỏ `messages.full` chung; bảng lệnh và chữ chốt (`co-the-cua-em`) theo câu mới; thêm một dòng tóm tắt SK-072.
- Mỗi khay có số món không thuộc `limit` ≥ `capacity` (ít nhất là `bau-troi/02`, `bau-troi/05`, `co-the/05`: ba món đúng trên ba chỗ), nên không có `tray_unreachable`.

**Khay có câu đổi, cần TTS lại (EN + VI), 30 trên 31 khay** (`bau-troi-ngay-va-dem/02` chỉ bỏ `full`, `missing`; không có câu mới):

| Bài | id khay | Câu đổi |
| --- | --- | --- |
| `bau-troi-ngay-va-dem/01` | `77223bda-95fc-465f-9572-dbf61e2ec363` | start |
| `bau-troi-ngay-va-dem/03` | `479f4dc1-76e3-4e51-a103-bbca740468fc` | start |
| `bau-troi-ngay-va-dem/04` | `1af0094e-f499-4301-a1e9-f49cf3ae15c8` | start |
| `bau-troi-ngay-va-dem/05` | `927966b9-74c7-424f-917a-7bcf2fd03da6` | start |
| `bau-troi-ngay-va-dem/06` | `aa4ffb7e-cce0-4886-8a2a-e9894d280d6e` | start |
| `cay-quanh-em/01` | `7ff03756-d469-4d1e-b44e-90d7563c33c7` | start |
| `cay-quanh-em/02` | `3785a998-2f8c-452e-af58-00fd23c87e49` | prompt, start, balanced |
| `cay-quanh-em/03` | `8749887f-df1e-4427-b2c3-9158708161da` | prompt, start, balanced |
| `cay-quanh-em/04` | `88761314-fcbe-440b-a823-136f11060dc7` | prompt |
| `cay-quanh-em/05` | `fe51e03e-3ffe-4a68-b724-56de74f199d9` | prompt, start |
| `cay-quanh-em/06` | `0d976184-c9d0-4e5c-aa56-91d668facfb9` | prompt |
| `cay-quanh-em/07` | `51014ca1-8e88-4bba-b50b-f4480a39a96b` | prompt, start |
| `chuoi-thuc-an/01` | `9dd3f315-6420-4ea0-9806-cd1b8c114f57` | prompt, start |
| `chuoi-thuc-an/02` | `f33899a0-4688-4b24-9d6d-f3898d1c954e` | prompt, start |
| `chuoi-thuc-an/03` | `5d3c9ac8-5073-45ff-8ff3-05b07b377dff` | prompt, start |
| `chuoi-thuc-an/04` | `fc1613b8-84d0-4ee4-a39d-09ad2f641d19` | start |
| `co-the-cua-em/01` | `e77c4a9b-d479-40b8-a642-5dfee179287e` | start |
| `co-the-cua-em/02` | `37c5c422-1a33-49d3-b223-fc3059835c4b` | prompt, start |
| `co-the-cua-em/03` | `9bfc8972-683b-42cb-a190-ad1ae0fb896c` | start |
| `co-the-cua-em/04` | `04dd482a-d352-441f-addb-516087b3c836` | prompt, start, balanced |
| `co-the-cua-em/05` | `0cd65969-998c-45a5-b666-651de124205a` | start |
| `co-the-cua-em/06` | `f21a84a2-f66a-4a7e-8d46-9c3d48ce178f` | prompt, start, balanced |
| `goi-ten-va-nhom-dong-vat/01` | `e5503496-dbcf-4470-8455-2d504a5d11ca` | start |
| `goi-ten-va-nhom-dong-vat/02` | `bce0543d-3327-4040-a7ee-366533aa4dd4` | start |
| `goi-ten-va-nhom-dong-vat/03` | `5517b6e5-f3e3-46c7-b910-64cc8c3fd412` | prompt, start |
| `goi-ten-va-nhom-dong-vat/04` | `190f454f-3215-4269-b70f-7f99748a5ff8` | prompt, start |
| `goi-ten-va-nhom-dong-vat/05` | `f475a460-e4d7-48b7-91f9-560dcd9eda56` | prompt, start, balanced |
| `goi-ten-va-nhom-dong-vat/06` | `adf6dfd5-df6b-4484-92da-c144f03e183b` | prompt, start |
| `goi-ten-va-nhom-dong-vat/07` | `dd4c5ca8-bc23-4f89-8d65-64550f4a0af9` | start |
| `goi-ten-va-nhom-dong-vat/08` | `17510c64-5e7c-431f-b26b-d02c97fc44d6` | start (cùng câu với bài 7) |

Tổng: 28 câu `start` (giữ ở `bau-troi/02`, `cay-quanh-em/04`, `/06` vì không nêu nhóm), 16 câu `prompt`, 5 câu `balanced` đổi (mỗi câu hai clip EN, VI). Không câu `has_limited` nào đổi.

**Bỏ "đủ nhóm" làm Chơi mất ý chính (11 bài).** Mỗi bài có một dòng `> **SK-072, Chơi mất ý chính:**` ở khối `tray`. Ý đó vẫn còn ở Học và Quiz.
- `cay-quanh-em/01`: ba chặng hạt → hạt nảy mầm → cây non.
- `cay-quanh-em/02`: cây thiếu nước, cây thiếu ánh sáng (ý chính hai, ba).
- `cay-quanh-em/03`: đủ rễ, thân, lá (khay đạt được mà không có rễ).
- `cay-quanh-em/04`: nụ, hoa, quả (ý chính ba).
- `cay-quanh-em/05`: mình ăn bộ phận nào của cây (rễ, hoa, hạt).
- `chuoi-thuc-an/01`: ba cách kiếm ăn (gặm cỏ, săn mồi, được người cho ăn).
- `chuoi-thuc-an/02`: thức ăn của từng con (ếch, sâu, trâu). Tên con vật chỉ nằm ở chip, Explorer bỏ chip, nên bé không còn biết món nào của con nào.
- `chuoi-thuc-an/03`: khay không còn là một chuỗi thức ăn (lúa, cỏ, chuột vẫn đạt). Bài này hợp với dạng xếp thứ tự hơn là xếp vào giỏ.
- `co-the-cua-em/01`: con người không còn bắt buộc. Khay không còn sửa `humans_not_animals`; câu `start` mới chỉ nhắc "con người cũng có tóc".
- `goi-ten-va-nhom-dong-vat/03`: chim cánh cụt không còn bắt buộc (`all_birds_fly`).
- `goi-ten-va-nhom-dong-vat/06`: ba kiểu ăn (thực vật, thịt, tạp) là ý của cả bài.

**Mất một phần (11 bài).** Mỗi nhóm có ít nhất hai món đúng, nên ba món đúng nào cũng phủ ít nhất hai nhóm; ý bài còn nhưng yếu hơn:
- `cay-quanh-em/06` (ba hình lá), `cay-quanh-em/07` (ba màu hoa);
- `co-the-cua-em/02` (ba việc), `/04` (ba giác quan), `/06` (ba vị);
- `goi-ten-va-nhom-dong-vat/01` (`pets_have_four_legs`, luôn còn vẹt hoặc cá vàng), `/02` (luôn còn dơi hoặc cá heo), `/04` (hai con cá vẫn đạt), `/05` (ba kiểu chân), `/07` (đếm chân), `/08` (thân mềm, da gai, thân lỗ).

**Không mất (9 bài):** `bau-troi-ngay-va-dem/01`–`06`, `chuoi-thuc-an/04`, `co-the-cua-em/03`, `/05`. Trong đó `bau-troi/02` và `co-the/05` chỉ có đúng ba món đúng. Ở `bau-troi/03`–`06`, ba món đúng nào cũng đủ hai nhóm. Bài 3 đến 6 của Bầu trời trước đạt với hai món, nay cần ba món (`capacity: 3`), nên câu `start` cũ mời chọn hai món phải đổi.

**Chưa chắc / chưa chạy:**
- Chưa chạy `content-cli validate` vì phiên này không có công cụ chạy lệnh. Phiên chính chạy giúp: kỳ vọng 0 lỗi `explorer_tray_rule` và 0 cảnh báo `tray_message_unused` ở 31 bài này.
- `goi-ten-va-nhom-dong-vat/01`: chỉ sửa khối khay, Chơi và Ghi chú dev; mục Học để SK-070 lô 1. Khay này tạm thời, SK-071 bước 1 sẽ thay.
- Câu mới cần người duyệt đọc. Có bốn câu `start` dạng câu hỏi: `co-the/05` "Which ones warn you of danger?", `co-the/06` "Which ones are food?", `goi/01` "Which ones live in our homes?", `goi/02` "Whose babies drink their mother's milk?". Câu `balanced` mới của `goi/05` "Great! Not every animal has four legs." · "Tuyệt! Đâu phải con nào cũng có bốn chân." có phủ định đơn.

## Content-editor nửa B (25/11)

Phạm vi: 33 bài Explorer của 5 chủ đề `lon-len` (6), `noi-song-tren-trai-dat` (8), `nui-song-va-bien` (6), `sinh-vat-song-o-dau` (7), `thoi-tiet-va-cac-mua` (6) và 5 `_topic.md`; 16 lời `has_limited` Discoverer; `content/TEMPLATE.md`. Chỉ sửa khối `### tray`, các dòng `>` của mục Chơi và dòng "Màn Chơi, ví dụ để kiểm" ở Ghi chú cho dev. Không đụng Học, Quiz, nhóm, món, ảnh (`noi-song-tren-trai-dat` của SK-070 lô 0 chỉ đụng khối khay). Chưa commit.

**Đã làm ở cả 33 khay:** `success_when: fill_no_limit`; bỏ `messages.full.*` và mọi `messages.missing.*`; `start` mời chọn đủ món đúng, không nêu tên nhóm (EN tối đa tám từ); `prompt`, `balanced` đọc lại với trường hợp các món cùng một nhóm, câu nào sai thì đổi; `has_limited` kiểm với từng món bẫy; dòng `>` "Đạt khi đủ ba nhóm…" và ví dụ kiểm cho dev theo luật mới (có ca cùng nhóm → `balanced`, hai món → `start`, đưa món bẫy vào → bị từ chối, đọc `has_limited`). Mọi khay có số món không thuộc `limit` ≥ `capacity` (ít nhất là `noi-song-tren-trai-dat/07`: đúng ba món đúng), nên không có `tray_unreachable`.

**Khay có câu đổi, cần TTS lại (EN + VI): cả 33 khay.** 33 câu `start`, 14 câu `prompt`, 12 câu `balanced`, 1 câu `has_limited`:

| Bài | id khay | Câu đổi |
| --- | --- | --- |
| `lon-len/01` | `88212ce5-9a1f-4a62-9866-ff659da501a3` | prompt, start, balanced |
| `lon-len/02` | `dee9a88e-02ec-47b6-bada-0827d70501b0` | start |
| `lon-len/03` | `faba73e2-c513-44c0-b0bb-703998fad02a` | start |
| `lon-len/04` | `b2981d91-4c5d-4719-895d-9a231fa7e791` | start |
| `lon-len/05` | `455c1137-35a3-4338-b288-f070b17e64a7` | prompt, start, balanced |
| `lon-len/06` | `6e672b1c-809e-45f4-a6cb-5b2bebc40050` | prompt, start, balanced |
| `noi-song-tren-trai-dat/01` | `bd2763a3-4117-451e-96da-cdb27bbfda01` | start |
| `noi-song-tren-trai-dat/02` | `370999c3-a8f1-4b5a-af0f-d34cb6012f32` | start |
| `noi-song-tren-trai-dat/03` | `e5c9d7ea-bc70-40d4-8893-6e0181ed845b` | start |
| `noi-song-tren-trai-dat/04` | `0c6e9020-1a6b-4583-aba4-984fa27905c7` | start |
| `noi-song-tren-trai-dat/05` | `bf4258c1-c023-4ba5-8100-569888931c35` | start |
| `noi-song-tren-trai-dat/06` | `39e87ff7-8327-4de0-baf6-79b799185d06` | start |
| `noi-song-tren-trai-dat/07` | `8f3ec25f-e408-481b-aa52-e414b0865893` | start |
| `noi-song-tren-trai-dat/08` | `5c98af49-4277-4152-ae1c-6c38b41d82e7` | prompt, start |
| `nui-song-va-bien/01` | `845c3aa9-d904-4f5a-96a6-9e3a1be40b6b` | prompt, start, balanced |
| `nui-song-va-bien/02` | `61de1ad2-f0be-402e-a354-83f74814aa92` | prompt, start, balanced |
| `nui-song-va-bien/03` | `20339029-511b-4be5-a039-b5e088062004` | start |
| `nui-song-va-bien/04` | `f43a0299-85e6-4373-960e-97c8480c85fc` | prompt, start, balanced |
| `nui-song-va-bien/05` | `a10b1328-1c6f-4d04-853e-c3ebccb9263c` | prompt, start |
| `nui-song-va-bien/06` | `d31ad335-ce09-4189-877b-8cb720802e10` | prompt, start, balanced |
| `sinh-vat-song-o-dau/01` | `601b2fab-cb58-4848-97ef-71dfd942b4b6` | start |
| `sinh-vat-song-o-dau/02` | `9d91a8ae-c2a5-4742-b563-9a15234c3801` | prompt, start, balanced, has_limited |
| `sinh-vat-song-o-dau/03` | `742c7155-f279-4ee9-a727-7391d8471e36` | prompt, start, balanced |
| `sinh-vat-song-o-dau/04` | `8b391670-b126-41ad-b41b-a39c04ad94ed` | start |
| `sinh-vat-song-o-dau/05` | `44ebcf85-5abb-4a8f-943a-a0e7049eac12` | start |
| `sinh-vat-song-o-dau/06` | `bd1a0641-3930-4d75-b032-627e84ed70e7` | start |
| `sinh-vat-song-o-dau/07` | `43476028-eb94-4273-9f56-cda7224826f5` | start |
| `thoi-tiet-va-cac-mua/01` | `391e85b1-eddc-4c1b-add8-8d8bc345cb25` | prompt, start, balanced |
| `thoi-tiet-va-cac-mua/02` | `9bf02cf2-ef53-47b8-8117-37b9312ee7fa` | start |
| `thoi-tiet-va-cac-mua/03` | `afeea43f-caaf-4464-9f5c-811acd8e2084` | start |
| `thoi-tiet-va-cac-mua/04` | `87467166-d305-4a23-b955-209fc4c8965b` | start |
| `thoi-tiet-va-cac-mua/05` | `522b5191-81f8-4827-a7af-fa763ec3cca4` | prompt, start, balanced |
| `thoi-tiet-va-cac-mua/06` | `69f4ddf3-8336-49d0-aab1-a4ae2178be08` | prompt, start, balanced |

- `sinh-vat-song-o-dau/02` `has_limited` đổi "That one moves, but it is not alive." · "Thứ này cử động được, nhưng không phải vật sống." thành "Things can move, but they are not alive." · "Đồ vật có thể cử động, nhưng không phải vật sống.": câu cũ sai với món bẫy khủng long đồ chơi (tự nó không cử động), mà giờ câu phát cho từng món.
- Các `has_limited` Explorer khác đúng với từng món bẫy, không có "bỏ ra" / "khay có…", giữ nguyên.

**16 lời `has_limited` Discoverer (khay `tray` của từng bài), TTS lại EN + VI:** bỏ vế "Tap it to take it off." · "Em chạm vào để bỏ ra nhé.", giữ vế lý do (câu còn lại đúng ngữ pháp, không đổi chữ khác): `be-mat-trai-dat/01`, `/02`, `/03`, `/04`; `he-mat-troi/05`, `/06`, `/07`, `/08`; `khung-long/01`, `/02`, `/03`, `/04`, `/05`; `nao-bo-va-giac-quan/01`, `/02`, `/04`. Grep `^messages\.has_limited\.(en|vi):.*(take it off|bỏ ra|khay|tray)` toàn `content/` ra 0 dòng. Còn hai `_topic.md` Discoverer (`da-va-dat`, `nao-bo-va-giac-quan`) nhắc `messages.full` "chạm vào để bỏ ra": đó là lời `full` của Discoverer, vẫn đúng, không đổi.

**`content/TEMPLATE.md`:** khung `### tray` ghi Explorer dùng `fill_no_limit`, `full`/`missing` chỉ khi `all_required_and_no_limit`; thêm đoạn "Luật khay `build_tray` (SK-072)" ngay dưới khung (món sai không vào khay; `has_limited` phát cho từng món bẫy, không mời bỏ ra; Explorer: không `full`/`missing`, `start` có số món không nêu nhóm, `prompt`/`balanced` đúng khi cùng nhóm, số món không `limit` ≥ `capacity`; Discoverer, Scientist giữ luật cũ); bảng ánh xạ D dòng `build_tray` ghi hai giá trị `success_when`.

**`_topic.md` năm chủ đề:** dòng Chơi ở Khuôn chung ghi `fill_no_limit`, bỏ `messages.full` chung; bảng "Phần Chơi" đổi lệnh mới (ghi kèm lệnh cũ); thêm một dòng tóm tắt SK-072.

**Bỏ "đủ nhóm" làm Chơi mất ý chính (8 bài).** Mỗi bài có một dòng `> SK-072 … **Chơi mất ý chính …**` ở mục Chơi. Ý đó vẫn còn ở Học và Quiz.
- `lon-len/01`: ba chặng còn nhỏ, đã lớn, đã già; trò chỉ còn "vật sống hay đồ chơi".
- `lon-len/05`: ba chặng hạt, cây con, quả có hạt; trò chỉ còn "của cây hay không".
- `lon-len/06`: đủ thức ăn, nước, không khí (kệ có hai món ăn, bé bỏ sót nước hoặc không khí vẫn đạt).
- `noi-song-tren-trai-dat/08`: ý chính một (ba kiểu nơi lạnh, nóng khô, nóng ướt); ý chính ba (vật hoang dã, vật nuôi) còn.
- `nui-song-va-bien/01`: chia đất cao, đất bằng, nơi có nước.
- `nui-song-va-bien/02`: núi và đồi (bé chọn hai đồi và ruộng vẫn đạt).
- `nui-song-va-bien/04`: phân biệt sông và hồ (mục tiêu của bài).
- `nui-song-va-bien/06`: có thể đạt mà không chọn cái hang nào.

**Mất một phần (12 bài):** `noi-song-tren-trai-dat/03` (mỗi tầng rừng một con; ý chính ba còn), `/05` (ba vùng biển, phần sửa `sea_same_everywhere`); `lon-len/04` (có thể chỉ chọn ba chặng ếch, bỏ bướm); `nui-song-va-bien/03` (ruộng, làng, sông; `plain_is_one_field`), `/05` (bãi cát và bãi đá); `sinh-vat-song-o-dau/01` (có thể không chọn cây; `plants_not_alive`; `balanced` vẫn nói "con vật và cây đều là vật sống"), `/02` (đi, bơi, bay), `/03` (có thể không chọn vật đã chết); `thoi-tiet-va-cac-mua/01` (đồ cho cả nắng, mưa, lạnh), `/05` (có thể không có món nghỉ hè), `/06` (đồ cho cả ba mùa); `noi-song-tren-trai-dat/01` chỉ mất ý phụ "mỗi con giữ ấm một cách".

**Không mất (13 bài):** `lon-len/02`, `/03`; `noi-song-tren-trai-dat/02`, `/04`, `/06`, `/07` (kệ chỉ có đúng ba món đúng, không đổi gì); `sinh-vat-song-o-dau/04`, `/05`, `/06` (bộ ba nào cũng có nhện hoặc giun), `/07`; `thoi-tiet-va-cac-mua/02`, `/03`, `/04` (kệ có hai món mùa mưa, hai món mùa khô, bộ ba nào cũng đủ hai mùa).

**Quyết định chữ đã ghi (content-editor):**
- Lệnh mới nói theo điểm chung của mọi món đúng. Ở `nui-song-va-bien/01`, `/02`, `/04` lệnh nói "pictures of …" · "hình …" để đúng khi hai món cùng loại; `/01`, `/02` không nói "nature" · "tự nhiên" vì ruộng lúa là món đúng; `/06` nói "places nature made" · "nơi do tự nhiên tạo ra" vì sáu món đúng đều là nơi tự nhiên.
- `balanced` đổi thành câu chung đúng với mọi bộ đạt, ưu tiên chép ý chính của bài (`lon-len/01` ý một, `thoi-tiet/01` ý ba, `thoi-tiet/06` ý ba, `nui-song/04` ý một và hai).
- `noi-song-tren-trai-dat/08` lệnh "Pick three wild animals" · "Chọn ba con vật hoang dã": đúng vì kệ dùng thằn lằn, không dùng lạc đà. Nếu PM đổi lại lạc đà (ghi chú cũ của bài) thì phải viết lại `prompt`, `start`.
- `sinh-vat-song-o-dau/03` lệnh "Pick two that are or were alive" · "Chọn hai vật đang sống hoặc đã từng sống": vẫn gọi tên hai loại, nhưng nối bằng "or" · "hoặc".

**Chưa chắc / chưa chạy:**
- Chưa chạy `content-cli validate` (phiên này không có công cụ chạy lệnh). Phiên chính chạy giúp: kỳ vọng 0 lỗi `explorer_tray_rule`, 0 cảnh báo `tray_message_unused`, 0 `tray_unreachable` ở 33 bài này.
- Chưa đổi các ghi chú ngoài khối khay còn nhắc Chơi theo nhóm (thuộc Học, Quiz hay misconception, ngoài phạm vi): `noi-song-tren-trai-dat/05` (dòng đầu mục Học, ghi chú câu q4, q6: "phần Chơi (ba vùng)"), `noi-song-tren-trai-dat/08` dòng 24 và `note` của `animals_live_anywhere` ở `_topic.md` ("phần Chơi (ba nơi khác nhau)"). Để nguyên tới khi SK-071 quyết cách Chơi.
- Câu mới cần người duyệt đọc, nhất là ba lệnh "Pick three pictures of …" (`nui-song-va-bien/01`, `/02`, `/04`) và `lon-len/05` "Pick three from a plant's life cycle" · "Chọn ba thứ trong vòng đời của cây".

## Tester (25/11)

Vùng kiểm: review diff (engine Swift, ContentModel, LessonSession/Speech, PlayStep, PlayZoom, `packages/content-schema`, `tools/content-cli/src/validate/age-rules.ts`), vector, 64 khay Explorer + 78 khay Discoverer trong gói đã build, log test của phiên chính. Không chạy simulator (luật một máy); không sửa code sản phẩm; chưa commit.

**Lệnh đã chạy (mỗi lệnh một lần, 25/11):**

```
packages/content-schema$ npm test                                 182 pass · 0 fail
  (gồm: success_when enum lạ -> lỗi; all_required thiếu full/missing -> lỗi;
   variants/tray-fill-no-limit (không full/missing) -> hợp lệ; refs fill_no_limit)
tools/content-cli$     npm test                                   443 pass · 0 fail
  (gồm: explorer_tray_rule, tray_rule_age, tray_unreachable (cả hai luật),
   tray_message_unused chỉ cảnh báo kể cả ở build, 4 mã đúng mức)
packages/content-schema$ node test-vectors/tools/check-vectors.mjs
  build-tray 55/51 · 184 case · Tình huống bắt buộc 75/75 · OK
packages/content-schema$ node test-vectors/tools/run-reference.mjs
  build-tray 55/55 khớp · OK 184/184
tools/content-cli$     node src/cli.ts validate ../../content
  163 file · 0 lỗi · 152 cảnh báo (151 md_needs_check + 1 age_words_en cũ ở
  an-uong-lanh-manh/02); 0 cảnh báo/lỗi mã khay
scratchpad$ node indep-tray.mjs        (bản cài lại luật A/B của tester, viết từ Spec)
  55 case, 0 lệch so với expected trong build-tray.json
scratchpad$ node dump-trays.mjs        (quét content/.build/pack)
  142 khay (64 explorer · 78 discoverer), 0 lỗi máy kiểm được
scratchpad$ node check-clip-text.mjs   (clip trong gói so với text qua .audio/index.json)
  5038 clip của khay: 0 thiếu, 0 lệch text (2 chỗ khác là từ điển phát âm cũ:
  "Mohs"→"Mốt" ở da-va-dat/04, "See"→"sea" ở co-the-cua-em/05)
```

Đọc lại (không chạy) `sk072m-unit.xcresult` (iPhone 16 `3E0435D8…`): 481 pass · 0 fail; `sk072m-ui.xcresult`: 5 pass · 0 fail (`testSevenTrayMessages`, `testShelfTapZoomsAndDragPicks`, `testSK062RunThrough`, `testSK072ExplorerTrayRefusesWrongItems`, `testSkyTopicRun`). Ảnh `sk072-01-explorer-refused.png`, `sk072-02-explorer-done-refused.png`, `09-play-zoom.png`, `10-play-tray-full.png`.

### Tiêu chí

**Vector và engine** — đạt cả ba. 55 case (39 cũ cập nhật + 16 mới `040`–`055`, đủ 13 tình huống của Phạm vi › tester); `check-vectors` và `run-reference` xanh; `VectorHarness` 55/55 trong xcresult. Thêm: bản cài độc lập của tester theo Spec A/B khớp 55/55 expected, nên vector không chỉ "khớp bản cài của dev".

**Schema và validator** — đạt cả sáu, mỗi tiêu chí có một test có tên trong `npm test` của hai gói (xem log trên). Mã cuối cùng giữ đúng bảng của dev: `explorer_tray_rule`, `tray_rule_age`, `tray_message_unused`, `tray_unreachable`.

**Nội dung** — đạt cả sáu:
- 64/64 khay Explorer trong gói có `success_when: fill_no_limit`, 0 khay còn `messages.full` hay `messages.missing`; 78/78 khay Discoverer giữ `all_required_and_no_limit` và vẫn đủ `full` + `missing`.
- Đọc 64 câu `start`: không câu nào đòi mỗi nhóm một món. Các câu còn gọi tên loại đều nối bằng "or" · "hoặc" (`bau-troi/03`, `goi/03`, `goi/04`, `chuoi-thuc-an/03`, `sinh-vat/03`, `co-the/04`, `nui-song/01`) nên vẫn đúng khi bé chọn cùng một nhóm.
- 8 khay cho phép ba (hai) món cùng một nhóm (`lon-len/04`, `noi-song/01`, `chuoi-thuc-an/04`, `thoi-tiet/02`, `sinh-vat/01`, `/03`, `goi/04`, `/07`): kiểm từng bộ, `prompt` và `balanced` đều còn đúng (3 câu "nói chung" ghi ở góp ý 5).
- `has_limited` đọc với từng món bẫy của cả 142 khay: không câu nào sai, 0 câu chứa "take it off" / "bỏ ra" / "khay" / "mâm" / "the tray".
- 16 bài Discoverer đúng danh sách E đã bỏ vế mời bỏ ra (16 cặp EN/VI trong diff), các bài khác không đổi.
- `validate` 0 lỗi; mọi câu khay có clip EN + VI trong `assets/` và nội dung clip khớp text hiện tại (5038 clip). `check-pack.sh` tester chạy lại một lần: **exit 0**, 30414 asset (27897 hash audio, 2517 hash ảnh), `thiếu file: 0` ở mọi gói chủ đề, `lang en` 13695 = 13695 và `lang vi` 14202 = 14202 giữa manifest và `pack.json`.

**Chơi trên iPhone 16, Explorer `noi-song-tren-trai-dat/01`** — đạt phần chạy được bằng UI test + ảnh: không hàng chip, khay 3 chỗ, chim cánh cụt không lên khay và không có dấu chọn, bong bóng + giọng `has_limited`, khay vẫn 0/3; gấu + cáo + tuần lộc (cùng nhóm `tray_fur`) → `balanced` và có nút sang Quiz; món bẫy sau khi đạt vẫn nảy về, khay giữ `balanced` và giữ nút; chạm món trên khay thì bỏ ra được (`start`).
- "khay đã đầy 2/3 rồi mới đưa món sai": chưa kiểm riêng trên máy ở bài này; đường này có ở `testSevenTrayMessages` (Discoverer) và ở vector `045`, `049`, `051`.
- VoiceOver, Reduce Motion, iPad: **chưa kiểm**.

**Discoverer `khung-long/02`** — **chưa kiểm trên máy**: `testSevenTrayMessages` chạy trên bài mẫu *Ăn uống lành mạnh*, không phải `khung-long/02`. Phần kiểm được: câu `has_limited` của bài là "That is not a dinosaur." · "Con vật đó không phải khủng long." (đã bỏ vế bỏ ra); luật meter/chip/`missing` của Discoverer không đổi trong diff; `PlayTrayPackTests` kiểm mọi món `limit` của 131 khay trong gói đều bị từ chối và khay đạt rồi vẫn `balanced`.

**Xem to** — đạt ở mức đọc code + ảnh tĩnh: `.transition(.opacity)` cho cả nền mờ lẫn thẻ (cùng một view nên cùng nhịp), mở `easeInOut(zoomOpen)`, đóng `easeInOut(zoomClose)`, Reduce Motion giữ `zoomReduced`; `zoomFromScale`, `zoomAnchor`, frame `global:` đã xoá sạch (grep 0 chỗ). **Chuyển động thật chưa kiểm** (xem lỗi 1).

**Không hỏng** — đạt tương đương: `SK061SkyRunUITests` chơi trọn hai bài Explorer (`bau-troi-ngay-va-dem/01`, `/02`) tới Thưởng (ảnh `15-reward.png`), `testSK062RunThrough` chơi trọn một bài Discoverer tới Thưởng. Hai bài ghi trong tiêu chí (`goi-ten-va-nhom-dong-vat/01`, `he-mat-troi/05`) chưa chạy riêng. XP: `progress.playCompleted` vẫn bật từ `trayState?.success` (`LessonSession.swift:279`), `fill_no_limit` không đổi đường này.

**Tài liệu** — đạt: SK-012 dòng 67, SK-071 dòng 205, `content/TEMPLATE.md` (khung `### tray`, đoạn "Luật khay", bảng ánh xạ D), `test-vectors/README.md`.

### Lỗi

**Lỗi chặn:** không có.

**Nên sửa**

1. **Cả 5 UI test đều chạy với Reduce Motion bật**, nên đường chuyển động thường của SK-072 chưa chạy lần nào trên máy: món sai nảy về (`spring(refusedBack 0,36 s, bounce 0,3)`, `PlayStep.swift:572-575`, nhánh `slideBack(bounce:)` bị `guard !reduced` chặn ở `:568`) và xem to mờ dần với `zoomOpen`/`zoomClose` (`PlayStep.swift:447`, `:460`). Nguồn: `LessonUITests.swift:26-30` (mặc định `motion: false` thêm `-SKReduceMotion YES`), `SK047FlowUITests.swift:543`, `SK061SkyRunUITests.swift:29-30`. Hai tiêu chí "trượt hoặc nảy nhẹ về chỗ cũ" và "mờ dần hiện lên" hiện chỉ được đọc code. *Đề xuất, không chạy trong phiên này:* chạy một lần `LessonUITests/testScreenshots` (`launch(motion: true)`, có ảnh `10-play-limited`) trên iPhone 16.
2. **Dòng "Em đã chọn · chạm vào để bỏ ra" của Discoverer không còn ở bất cứ đâu** (`lesson.play.tray_label` chỉ còn trong `Localizable.xcstrings`; `PlayStep.swift:271` chỉ có `accessibilityLabel "lesson.play.tray_a11y"`). Tiêu chí C viết "Discoverer giữ … dòng 'chạm vào để bỏ ra' như cũ" nên tiêu chí này **không đạt theo chữ**; ios-dev đã ghi quyết định (mất từ lượt 2 SK-059). Cần PM/Duy chốt: sửa tiêu chí, hay mở ticket hiện lại dòng đó cho Discoverer.

**Góp ý**

3. Ô kệ của món bị từ chối hiện trạng thái `wrong` ở **cả hai** chế độ chuyển động (`PlayStep.swift:399`, `:620-630`), trong khi Spec C chỉ nêu đổi màu ở nhánh Reduce Motion. ios-dev đã ghi là quyết định; xin PM xác nhận để lần sau không bị coi là lệch.
4. Explorer bỏ `meters` nhưng kệ vẫn `.reveal(order: 4)` (`PlayStep.swift:96-100`), nên kệ hiện trễ thêm một nhịp stagger so với cần. Thuần thẩm mỹ.
5. Ba câu `balanced` đúng chung nhưng không tả đúng bộ bé chọn (đều nằm trong danh sách "mất một phần" của content-editor, ghi lại để Duy đọc cùng lúc thử): `sinh-vat-song-o-dau/01` "Animals and plants are alive." phát cả khi bé chọn hai con vật; `goi-ten-va-nhom-dong-vat/03` "Birds have feathers. Reptiles have scales." phát cả khi bé chỉ chọn ba con chim; `lon-len/04` "All three will change shape." tính cả ếch con.
6. `content/explorer/sinh-vat-song-o-dau/06-nhung-noi-song-nho-xiu.md`, `messages.has_limited.vi`: "Con này quá to, không ở được chỗ nhỏ xíu." — lý do thật là "con này không phải con vật nhỏ xíu", không phải chuyện nó ở được chỗ nào; EN "That one is too big for here." cũng mơ hồ. Câu này không nằm trong danh sách SK-072 đổi, nhưng từ nay phát mỗi lần bé đưa voi, trâu hay voọc vào khay.
7. `content/explorer/cay-quanh-em/02-cay-can-gi-de-lon.md`: `prompt`/`start` mới ("Find the living plants" · "Em chọn ba cây đang sống nhé.") xếp "Cỏ khô" vào vật sống trong khi món bẫy "Cành khô" là "không phải vật sống". Ranh giới cỏ khô ≠ cành khô khó với 5–7 tuổi; có thể đổi `start` sang ý "ba cây" thay vì "ba cây đang sống".
8. Working tree đang trộn SK-072 với SK-070 lô 1 (`fact`, `LearnListenGate`, `learn` chờ giọng) trong cùng các file đã sửa; khi Duy commit nên tách hai ticket.

## Content-editor sửa theo tester (25/11)

Phạm vi: góp ý 5, 6, 7 của mục Tester. Chỉ sửa khối `### tray` và `#### group/item` của nó (cộng một dòng ví dụ kiểm cho dev ở `cay-quanh-em/02`, chỉ đổi tên món theo nhãn mới). Không đụng Học, Quiz, key, nhóm, ảnh. Mỗi chỗ sửa có một dòng `>` "Sửa theo tester SK-072" ngay trong khối. Chưa commit, chưa chạy `content-cli validate`.

**Câu cũ → mới, cần TTS lại (mỗi dòng hai clip EN + VI, tổng 10 clip):**

| Bài | id khay | Trường | Cũ | Mới |
| --- | --- | --- | --- | --- |
| `sinh-vat-song-o-dau/06` | `bd1a0641-3930-4d75-b032-627e84ed70e7` | `messages.has_limited` | "That one is too big for here." · "Con này quá to, không ở được chỗ nhỏ xíu." | "That animal is big, not tiny." · "Con vật này to, không nhỏ xíu." |
| `cay-quanh-em/02` | `3785a998-2f8c-452e-af58-00fd23c87e49` | nhãn món `tray_dry_grass` | "Dry grass" · "Cỏ khô" | "Thirsty grass" · "Cỏ thiếu nước" |
| `sinh-vat-song-o-dau/01` | `601b2fab-cb58-4848-97ef-71dfd942b4b6` | `messages.balanced` | "Great! Animals and plants are alive." · "Tuyệt! Con vật và cây đều là vật sống." | "Great! Both can grow, so both are alive." · "Tuyệt! Cả hai đều lớn lên được, nên đều là vật sống." |
| `goi-ten-va-nhom-dong-vat/03` | `5517b6e5-f3e3-46c7-b910-64cc8c3fd412` | `messages.balanced` | "Great! Birds have feathers. Reptiles have scales." · "Tuyệt! Chim có lông vũ. Bò sát có vảy." | "Great! Each one has feathers or scales." · "Tuyệt! Con nào cũng có lông vũ hoặc vảy." |
| `lon-len/04` | `b2981d91-4c5d-4719-895d-9a231fa7e791` | `messages.balanced` | "Great! All three will change shape." · "Tuyệt! Cả ba sẽ còn đổi hình dạng." | "Great! They will change to look like mum." · "Tuyệt! Các con này sẽ đổi dần để giống mẹ." |

Mọi câu EN mới tối đa tám từ; không chữ viết tắt; chỉ có phủ định đơn.

**Lý do từng chỗ:**
- `sinh-vat-song-o-dau/06` (góp ý 6): câu mới bám lệnh "Pick three tiny animals" và nói đúng lý do bị từ chối. Đúng với cả ba món bẫy: trâu, voi, voọc đều là con vật to. EN và VI cùng nghĩa, không còn "here" mơ hồ.
- `cay-quanh-em/02` (góp ý 7): chọn đổi **nhãn món**, không đổi `start` sang "ba cây" như tester gợi ý, vì ba lẽ:
  - nếu lệnh là "ba cây" thì cành khô (một phần của cây) càng dễ bị coi là đúng;
  - `has_limited` "không phải vật sống" sẽ không còn khớp lệnh;
  - phải TTS lại tám clip (`prompt`, `start`, `balanced`, `has_limited`) thay vì hai.

  "Cỏ khô" trong tiếng Việt còn hay chỉ cỏ phơi khô cho trâu ăn, tức là cỏ đã chết. Nhãn "Cỏ thiếu nước" nói thẳng là cỏ đang sống nhưng thiếu nước, khớp nhóm "Thiếu nước" và ý chính hai của bài. Món bẫy "Cành khô" giữ nguyên. Không đổi key, ảnh, `alt` (ảnh cỏ vàng mùa khô vẫn đúng). `prompt`, `start`, `balanced`, `has_limited` giữ nguyên. [CẦN KIỂM] cũ về cỏ xavan mùa khô (gốc còn sống) vẫn để PM xác nhận.
- Ba câu `balanced` (góp ý 5) giờ tả đúng các món bé vừa chọn, với **mọi** bộ đạt:
  - `sinh-vat/01`: hai con vật, hai cây hay một con một cây đều "lớn lên được". Câu dùng ý chính ba. Câu mới không còn nhắc "cây cũng là vật sống" (`plants_not_alive`); ý đó vẫn có ở Học và Quiz.
  - `goi/03`: chim có lông vũ; thạch sùng, rùa có vảy. Câu là cặp đối với `has_limited`.
  - `lon-len/04`: mọi món đúng đều chưa giống mẹ và sẽ đổi dần cho giống, kể cả ếch con còn đuôi. Câu là cặp đối với `has_limited` "Con non này đã giống mẹ rồi".

**Chủ đề có câu đổi:** `sinh-vat-song-o-dau` (bài 1, 6), `cay-quanh-em` (bài 2), `goi-ten-va-nhom-dong-vat` (bài 3), `lon-len` (bài 4).

**Còn ngoài phạm vi, chưa sửa:**
- `cay-quanh-em/02`: dòng `>` đầu mục Chơi (trước khối khay) vẫn tả "cỏ khô mùa khô". Đó là chữ tả cho người đọc, bé không nghe.
- `cay-quanh-em/_topic.md` dòng bảng bài 2 cũng vậy.
- `sinh-vat-song-o-dau/06`: dòng `>` mục Chơi "không chui vào được nơi sống nhỏ" cũng vậy.
- Nhãn món có clip trong `.audio/index.json`. Phiên chính sinh lại clip nhãn `tray_dry_grass` cùng tám clip lời nhắn, rồi build lại gói.

## Nghiệm thu PM (25/11)

Chế độ auto. PM đọc các mục Dev, Tester vector, ios-dev, Content-editor nửa A/B, Tester (25/11), Content-editor sửa theo tester; không chạy lệnh. Unit 481/481 và UI 5/5 trên iPhone 16 chạy với gói **trước** lượt sửa 5 câu. Lượt đó chỉ đổi chữ và một nhãn món, không đổi luật hay cấu trúc khay, nên không cần chạy lại test app.

**Kết quả: 29/33 tiêu chí đạt.** Còn 4:
- Chờ Duy thử trên iPhone thật (3):
  - chim cánh cụt **nảy về** kệ ở chế độ chuyển động thường;
  - xem to **mờ dần** hiện lên và tắt;
  - VoiceOver: action "Chọn" trên cá sấu.
- Chờ phiên chính (1): TTS 10 clip của 5 câu sửa (4 chủ đề), `validate`, build, `check-pack`. Phiên chính ghi kết quả vào ticket và tick tiêu chí cuối của mục Nội dung.

Có 4 tiêu chí ghi "đạt tương đương", tức kiểm qua vector, test gói hoặc bài khác cùng đường code. Chưa kiểm iPad, iPhone 16e, Pro Max; ticket không đòi, ghi vào danh sách máy thật ở `docs/tasks.md` mục 5.

**Trạng thái:** `review`. Chuyển `done` khi phiên chính báo gói mới OK và Duy thử xong ba điểm trên. Chưa commit.

### Quyết định cho các mục của tester

| # | Góp ý | Quyết định |
| --- | --- | --- |
| 1 | UI test chỉ chạy với Reduce Motion, nên nảy về và mờ dần chưa chạy lần nào | **Không chạy thêm `testScreenshots` có chuyển động.** Ảnh chụp không cho thấy cảm giác chuyển động, và góp ý gốc ("hơi kì") là cảm nhận của Duy. Duy xem trên iPhone thật, tắt Reduce Motion. Nếu Duy thấy lỗi thì ios-dev sửa trong ticket này. |
| 2 | Dòng "chạm vào để bỏ ra" của Discoverer không còn | **Sửa tiêu chí và Spec C cho khớp thực tế, không mở ticket.** Dòng này đã không hiển thị từ lượt 2 SK-059 và Duy chưa nhắc tới. Luật mới của SK-071 cũng là "không bao giờ phải bỏ ra". |
| 3 | Ô kệ hiện `wrong` ở cả hai chế độ chuyển động | **Nhận.** Spec C chỉ dặn Reduce Motion "không trượt, không nảy", không cấm đổi màu ở chế độ thường. Có màu sai ở cả hai chế độ thì đúng SK-044 hơn. |
| 4 | Kệ Explorer còn `.reveal(order: 4)` sau khi bỏ chip, hiện trễ một nhịp | **Bỏ.** Lỗi thuần thẩm mỹ, và SK-071 sẽ thay hẳn màn Chơi Explorer. Nếu Duy thu hẹp SK-071 thì mở lại cho ios-dev. |
| 5, 6, 7 | Ba câu `balanced`; `has_limited` của `sinh-vat-song-o-dau/06`; ranh giới cỏ khô ≠ cành khô ở `cay-quanh-em/02` | **Đã sửa** (mục Content-editor sửa theo tester). Nhận cách đổi nhãn "Cỏ thiếu nước" thay cho đổi `start`. Dòng `[CẦN KIỂM]` cỏ xavan giữ trong lượt chuyên môn chung, không chặn. |
| 8 | Working tree trộn SK-072 với SK-070 lô 1 | **Ghi cho Duy khi commit:** tách thành hai commit theo ticket. Theo tester, một số file có thay đổi của cả hai ticket. File nào không tách được thì commit chung một lần, ghi cả hai mã. |

**Phần content-editor để ngoài phạm vi:** các dòng `>` còn tả Chơi theo nhóm nằm ngoài khối khay (`cay-quanh-em/02` và `_topic.md`; `sinh-vat-song-o-dau/06`; `noi-song-tren-trai-dat/05`, `/08`; `note` của `animals_live_anywhere`). Bé không đọc, không nghe các dòng này, nên chuyển sang SK-071: lô nào đổi Chơi của chủ đề nào thì rà lại các dòng của chủ đề đó.

### 19 bài Explorer mất ý chính ở Chơi (Duy cần biết khi thử)

Bỏ luật "đủ nhóm" thì ở 19 bài này bé đạt khay mà không cần chạm tới ý chính của bài. Ý đó vẫn còn ở Học và Quiz. Mỗi bài có một dòng `>` "SK-072, Chơi mất ý chính" trong file.

**Nửa A (11 bài):**
- `cay-quanh-em/01`: ba chặng hạt, hạt nảy mầm, cây non.
- `cay-quanh-em/02`: cây thiếu nước, cây thiếu ánh sáng.
- `cay-quanh-em/03`: đủ rễ, thân, lá. Khay đạt được mà không có rễ.
- `cay-quanh-em/04`: nụ, hoa, quả.
- `cay-quanh-em/05`: mình ăn bộ phận nào của cây.
- `chuoi-thuc-an/01`: ba cách kiếm ăn.
- `chuoi-thuc-an/02`: thức ăn của từng con. Tên con vật chỉ nằm ở chip, mà Explorer đã bỏ chip.
- `chuoi-thuc-an/03`: khay không còn là một chuỗi thức ăn.
- `co-the-cua-em/01`: con người không còn bắt buộc, nên khay không còn sửa `humans_not_animals`.
- `goi-ten-va-nhom-dong-vat/03`: chim cánh cụt không còn bắt buộc (`all_birds_fly`).
- `goi-ten-va-nhom-dong-vat/06`: ba kiểu ăn thực vật, thịt, tạp.

**Nửa B (8 bài):**
- `lon-len/01`: còn nhỏ, đã lớn, đã già.
- `lon-len/05`: hạt, cây con, quả có hạt.
- `lon-len/06`: thức ăn, nước, không khí. Bé bỏ sót nước hoặc không khí vẫn đạt.
- `noi-song-tren-trai-dat/08`: ba kiểu nơi lạnh, nóng khô, nóng ướt.
- `nui-song-va-bien/01`: đất cao, đất bằng, nơi có nước.
- `nui-song-va-bien/02`: núi và đồi.
- `nui-song-va-bien/04`: sông và hồ khác nhau. Đây là mục tiêu của bài.
- `nui-song-va-bien/06`: đạt được mà không chọn cái hang nào.

Có thêm 23 bài mất một phần (11 nửa A, 12 nửa B). Ở các bài này ý vẫn còn nhưng yếu hơn; danh sách ở hai mục Content-editor.

**Gắn với SK-071.** Ở dạng xếp vào giỏ, mỗi nhóm `required` thành một giỏ và bé phải xếp hết thẻ, nên các ý "đủ nhóm" quay lại. Bé vẫn không phải chọn hay bỏ ra.
- Bước 1 (Explorer #1, 8 bài) lấy lại 2 bài: `goi-ten-va-nhom-dong-vat/03`, `/06`.
- Bước 2 lấy lại 17 bài còn lại.
- Riêng `chuoi-thuc-an/03` hợp với dạng xếp thứ tự hơn là xếp vào giỏ. Khi tới chủ đề đó ở bước 2, content-editor đề xuất cách làm, PM ghi vào SK-071.

Danh sách này đã ghi sang [SK-071](SK-071-explorer-play-sort-into-groups.md) mục Phụ thuộc. Nếu sau khi thử Duy thấy khay SK-072 đã đủ dễ và muốn thu hẹp SK-071, thì 19 bài này vẫn cần một cách lấy lại ý chính. Đó là việc Duy quyết (Spec F).

### Việc còn lại

**Phiên chính:**
- Báo kết quả TTS 5 câu sửa, `validate`, build, `check-pack` và bản Release. Tick tiêu chí cuối của mục Nội dung.
- Cài bản Release lên iPhone của Duy.

**[Duy]:**
1. Thử trên iPhone thật, tắt Reduce Motion:
   - Bắc Cực (`noi-song-tren-trai-dat/01`): kéo chim cánh cụt vào khay, xem món nảy về;
   - chạm một món trên kệ, xem xem to mờ dần hiện lên và tắt;
   - bật VoiceOver, dùng action "Chọn" trên cá sấu.
2. Khi thử, xem nhanh vài bài trong danh sách 19 bài ở trên (gợi ý `nui-song-va-bien/04`, `lon-len/06`, `chuoi-thuc-an/02`). Mục đích là để biết khay SK-072 mất gì trước khi so với mẫu #1 SK-071.
3. Đọc các câu mới mà content-editor đánh dấu cần người duyệt: bốn câu `start` dạng câu hỏi ở nửa A, ba lệnh "Pick three pictures of …" và `lon-len/05` ở nửa B.
4. Commit: tách SK-072 với SK-070 lô 1 như góp ý 8.

**Agent, sau khi Duy thử:**
- designer: cập nhật canvas `Explorer-A.html` (bỏ chip, món sai nảy về) và zoom mờ dần ở `Explorer-A.html`, `Discoverer-A2.html` (Câu hỏi còn mở). Chỉ publish khi Duy chốt.

## Phiên chính sau sửa theo tester (25/11)

- `validate content`: 163 file, 0 lỗi, 152 cảnh báo cũ (151 `md_needs_check`, 1 `age_words_en`), 0 mã khay.
- TTS lại 4 chủ đề (`sinh-vat-song-o-dau`, `cay-quanh-em`, `goi-ten-va-nhom-dong-vat`, `lon-len`) cho 5 câu sửa: exit 0; build gói exit 0; `check-pack` OK (mọi `audio.*` trỏ tới file có thật). Câu mới có trong gói ("Cỏ thiếu nước", "That animal is big, not tiny.").
- Bản Release (gói mới) build OK. Cài lên iPhone Luu: chưa được, máy báo `unavailable` (lần đầu hết thời gian chờ); cài khi Duy mở khoá máy.
- Không chạy lại test app (lượt này chỉ đổi chữ và một nhãn món, theo PM). Tiêu chí cuối mục Nội dung: đạt.
