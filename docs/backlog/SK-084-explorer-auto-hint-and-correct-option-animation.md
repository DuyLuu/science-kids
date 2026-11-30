# SK-084 · Gợi ý tự động ở Explorer và animation cho lựa chọn đúng

Trạng thái: review (*29/11 sáng, PM:* designer spec + canvas, dev bốn mã `hint_*`, ios-dev app; iPhone 16 unit 549/549, UI 12/12; chờ Duy duyệt hình, Giảm chuyển động và VoiceOver trên máy thật; tester chưa rà diff app) · Ngày: 2026-11-28 · Phụ trách: designer (spec animation, bản giảm chuyển động) → ios-dev (thang gợi ý trong màn Quiz và Chơi) · dev (mã kiểm `hint_*` trong `validate`) · Tester: tester · PM nghiệm thu
Nguồn: Duy 28/11 ("cần thêm hint. ở phần explore thì auto hint. animation cho cái option đúng"); [docs/quiz-engine-proposal.md](../quiz-engine-proposal.md) mục 3.6 (thang gợi ý theo lứa); [docs/learning-philosophy.md](../learning-philosophy.md) nguyên tắc 2 và 3 (mỗi chạm có phản hồi ngay; sai là một phần của học; bé không bao giờ kẹt) *(nguyên tắc 2 là nguyên tắc mới, Duy đã đi theo ở quyết định 8–11 và SK-084; chờ Duy gật chữ; rà 28/11 tối)*; `content/TEMPLATE.md` mục `hint` (dòng 149–198: một câu ≤ 8 từ, không nói đáp án, không nhắc vị trí); [SK-026](SK-026-quiz-formats-by-age.md) (Explorer: sai thì tự đọc `hint`, không có nút; Discoverer: nút gợi ý); [SK-059](SK-059-play-shelf-zoom-drag.md) (bàn tay gợi ý); [SK-071](SK-071-explorer-play-sort-into-groups.md) (sai 2 lần → giỏ đúng sáng).

## Mục tiêu

Bé 5–7 tuổi không bao giờ kẹt ở một câu: app tự gợi ý bằng lời khi bé đứng im hay chọn sai, và gợi ý bằng mắt (lựa chọn đúng động đậy) tăng dần cho tới khi bé chạm đúng. Không nút, không chữ, không đổi luật chấm.

## Hiện trạng (28/11)

- Mọi câu đã có `hint` (EN, VI), `feedback` theo lựa chọn, `explanation_correct`, `explanation_wrong`. Explorer: chọn sai → app đọc `feedback` rồi `hint`; hết lượt → `explanation_wrong`. Không có nút gợi ý (SK-026).
- Chưa có: gợi ý khi bé **không chạm gì**; gợi ý **bằng mắt** cho lựa chọn đúng; cách đi tiếp khi hết lượt mà bé vẫn chưa chạm đúng (hiện app hiện giải thích rồi nút sang câu).
- Giỏ (SK-071): sai 2 lần cùng một thẻ → giỏ đúng sáng. Khay: bỏ (SK-078).
- Giảm chuyển động: DesignSystem đã có kiểm `reduceMotion` ở vài component (designer và ios-dev rà lại chỗ nào).

## Phạm vi

**1. Designer (`design/`, spec trong ticket này)**
- Spec hai mức gợi ý bằng mắt, style E (không viền):
  - **Nhún nhẹ** (bậc 1): scale 1 → 1,06 → 1, 300 ms, hai nhịp, cách nhau 150 ms; chỉ chạy sau khi linh vật đọc xong `hint`.
  - **Nâng và nhún rõ** (bậc 2): lớp bóng hai tầng dày hơn (như nút nhấn của `TwoLayerButton`), nền chuyển `vang_hoe_light`, nhún ba nhịp scale 1 → 1,1; lặp mỗi 4 s tới khi bé chạm.
  - **Giảm chuyển động:** không scale; bậc 1 = nền `vang_hoe_light`; bậc 2 = nền + bóng dày + bàn tay chỉ của SK-059 đặt cạnh lựa chọn.
- Áp cho: lựa chọn `single_choice` (thẻ hình), hai biểu tượng gật/lắc của `true_false`, thẻ trong kho của `order_sequence` (thẻ đúng cho ô đang sáng), thẻ đúng ở giỏ khi giỏ sáng.
- Vẽ một màn tham chiếu trên canvas Explorer (câu `single_choice` ở bậc 2, bản thường và bản giảm chuyển động). Số ms, scale ghi vào ticket; ios-dev lấy từ đây.

**2. ios-dev (`apps/ios`, chỉ Explorer; Discoverer và Scientist giữ như nay)**
- Thang gợi ý trong màn Quiz (`QuizStep` hay tương đương):
  1. Mở câu: đọc câu hỏi (có).
  2. **Đứng im 8 s** (đ, chỉnh được bằng hằng `idleHintSeconds`) không chạm: đọc lại câu hỏi rồi `hint`. Không gợi ý bằng mắt. Chỉ một lần mỗi câu.
  3. **Sai lần 1:** đọc `feedback` (nếu có) + `hint` như nay; đọc xong thì lựa chọn đúng **nhún nhẹ** (bậc 1).
  4. **Hết lượt** (sai lần 2; `true_false` là sai lần 1): lựa chọn đúng **nâng và nhún rõ** (bậc 2), app đọc tên lựa chọn đúng rồi `explanation_wrong`. Bé **chạm lựa chọn đúng** để đi tiếp (không chấm, không đổi sao); nút sang câu vẫn có cho người lớn. Chạm lựa chọn khác thì chỉ đọc tên, không phản hồi sai.
  5. Đúng (lần nào): như nay.
- Giỏ (`SortStep`): khi giỏ đúng sáng (sai 2 lần, SK-071), thẻ đang nhấc nhún nhẹ; không đổi engine, không đổi vector.
- `order_sequence` Explorer: ô đang sáng (nếu đã có "từng ô một" từ SK-080) hay ô trống kế tiếp: hết lượt → thẻ đúng cho ô đó nhún rõ.
- Tôn trọng `accessibilityReduceMotion`: dùng bản tĩnh của designer. VoiceOver: khi bậc 2 bật, lựa chọn đúng thêm `accessibilityHint` "Đáp án" (chuỗi chung trong `Localizable`, EN và VI).
- Hẹn giờ đứng im dừng khi app nền, khi linh vật đang nói, khi bé đang kéo thẻ.
- Không thêm trường nội dung: app suy lựa chọn đúng từ `correct` của câu.
- Test: unit cho máy trạng thái gợi ý (đứng im → bậc 0 lời; sai 1 → bậc 1; hết lượt → bậc 2; đúng → tắt; `true_false` sai 1 → bậc 2); UI test một câu `single_choice` và một câu `true_false` ở `goi-ten-va-nhom-dong-vat/01`; chạy **một lần trên iPhone 16**.

**3. dev (`tools/content-cli`)**
- `validate` thêm mã (cảnh báo, mọi nhóm): `hint_missing`, `hint_reveals_answer` (hint EN hoặc VI chứa nhãn của lựa chọn đúng, so chữ thường, bỏ dấu), `hint_too_long` (quá `max_words_en`), `hint_names_position` (chữ "first", "left", "last", "đầu", "bên trái", "cuối"…; đã là luật TEMPLATE dòng 192). Ghi số cảnh báo theo mã và theo chủ đề vào ticket; content-editor sửa ở lượt mở bài có sẵn (SK-074, SK-079), không mở lượt riêng.

**4. pm**
- `technical-plan.md` B4 (phần Quiz, Explorer): thêm một dòng "gợi ý tự động và gợi ý bằng mắt, SK-084". `docs/tasks.md`, `docs/backlog/README.md` (mục "Quiz theo công cụ tư duy, bỏ khay"): thêm hàng SK-084.
- SK-083: `quiz plan` ghi `hint_kind` cho từng ô (đề xuất engine mục 3.6); không làm ở ticket này.

## Ngoài phạm vi

- Discoverer, Scientist: giữ nút gợi ý và luật SK-026; thang của hai nhóm ghi ở đề xuất engine 3.6 để làm sau (ticket riêng khi Duy duyệt).
- Đổi luật chấm, sao, XP. Viết lại `hint` đang có (chỉ cảnh báo).
- Animation cho `arrange_board` (theo SK-080 khi có format).

## Tiêu chí nghiệm thu

Designer:
- [ ] Spec hai bậc + bản giảm chuyển động ghi trong ticket, có số ms và scale; màn tham chiếu trên canvas Explorer, Duy duyệt hình.

App (một lượt trên iPhone 16):
- [x] `goi-ten-va-nhom-dong-vat/01` câu 1: không chạm 8 s → nghe lại câu hỏi và `hint`; lựa chọn không động đậy. *(ios-dev 29/11: `SK084ExplorerHintUITests` pass trên iPhone 16, ảnh `sk084-01-idle`)*
- [x] Chọn sai lần 1 → nghe `feedback` + `hint`; sau đó lựa chọn đúng nhún nhẹ hai nhịp; chọn sai lần 2 → lựa chọn đúng nâng lên, nhún rõ, lặp; app đọc tên nó và `explanation_wrong`; chạm nó → sang câu kế; sao của bài không đổi so với trước ticket. *(ios-dev 29/11: UI test pass; "sao không đổi" kiểm bằng unit `goingOnOutOfTriesScoresNothing`: đi tiếp không gọi `submit`. Hình nhún: ảnh `sk084-02`, `sk084-03`, Duy xem)*
- [x] Câu `true_false` sai lần 1 → thẳng bậc 2. *(ios-dev 29/11: UI test pass, không lúc nào qua bậc 1)*
- [ ] Bật Giảm chuyển động trong Cài đặt: không có scale; bậc 1 đổi nền; bậc 2 nền + bóng dày + bàn tay chỉ. *(ios-dev 29/11: làm xong, `testReduceMotionStillHints` pass, ảnh `sk084-11…13`; chờ Duy duyệt hình)*
- [x] Giỏ: sai 2 lần → giỏ đúng sáng và thẻ đang nhấc nhún nhẹ. *(ios-dev 29/11: một giỏ: mọi thẻ trong `hinted` màu bậc 2 + nâng + nhún bậc 1 một lần (`SK071OneBasketUITests` 3/3 pass); nhiều giỏ, Explorer: thẻ đang kéo hoặc đang xem to nhún bậc 1 một lần khi giỏ của nó sáng (`SK071RealLessonUITests` 7/7 pass, nhún chỉ thấy bằng mắt))*
- [ ] VoiceOver đọc "Đáp án" ở lựa chọn đúng khi bậc 2 bật (Duy thử trên máy thật).
- [x] Unit máy trạng thái gợi ý xanh; UI test hai câu xanh; số test ghi vào ticket. *(ios-dev 29/11: `ExplorerHintTests` 13 test, UI 2 test; xem "Kết quả ios-dev (29/11)")*

content-cli:
- [x] `validate content`: bốn mã mới chạy; bảng số theo mã và chủ đề ghi vào ticket; 0 lỗi mới (chỉ cảnh báo). *(dev 29/11, PM nghiệm thu theo báo cáo dev; tester chưa rà diff: xem "Kết quả dev")*

## Kết quả dev (29/11, PM chép từ báo cáo dev)

- Bốn mã cảnh báo, mọi nhóm, bỏ qua bài lưu kho: `hint_missing`, `hint_reveals_answer`, `hint_too_long`, `hint_names_position`. Test mới `tools/content-cli/test/hints.test.ts` (8 test). Khoá tắt `authoring.hint_warnings: false` (cần cho fixture bài 1 có q3, q5 dính `hint_too_long`, q5 dính `hint_reveals_answer`).
- `hint_too_long` đếm cả hint, nên `age_words_en` thôi đếm hint (một vấn đề một dòng). Từ chỉ chỗ viết hoa giữa câu (tên ô Học, ví dụ "the Middle picture") không báo `hint_names_position`. `hint_missing` = 0 vì schema đã bắt buộc `hint`; mã này chỉ bắt chữ giữ chỗ (`TODO`, `…`).
- `npm test` content-cli 518/518 lúc đó (sau lượt dev kế: 520/520); `validate content` 0 lỗi.
- Số theo chủ đề (29/11, 0 giờ):

| Chủ đề | `hint_reveals_answer` | `hint_too_long` |
| --- | --- | --- |
| `be-mat-trai-dat` | | 2 |
| `khung-long` | | 3 |
| `dai-duong` | 2 | |
| `nao-bo-va-giac-quan` | 1 | |
| `nui-song-va-bien` | 1 | |
| `sinh-vat-song-o-dau` | 1 | |

  `hint_names_position` 0, `hint_missing` 0. Có thể báo nhầm: "sao biển" khớp đáp án "biển" (`dai-duong`). Content-editor sửa ở lượt mở bài có sẵn (SK-079, SK-071 bước 2, lô `fact` SK-076), không mở lượt riêng.
- Ghi chú PM cho ios-dev (29/11): ở chế độ từng giỏ một (SK-071 bước 2) `held` luôn `null` và `hinted` là **mọi** thẻ đúng chưa xếp của giỏ đang mở; tiêu chí "thẻ đang nhấc nhún nhẹ" đọc là "các thẻ trong `hinted` nhún nhẹ" ở chế độ này.

## Phụ thuộc

- Không bị chặn. Độc lập với SK-078 (khay) và SK-080 (`arrange_board`); phần `order_sequence` "ô đang sáng" chỉ làm nếu SK-080 đợt 1 đã có, không thì áp cho ô trống kế tiếp.
- *(rà 28/11 tối)* **Thứ tự sửa `SortStep`** (ba ticket cùng đụng): **SK-071 bước 2 → SK-084 → SK-079**; hai phiên không mở `SortStep` cùng lúc. Phần Quiz (`QuizStep`) của ticket này làm được trước, không chờ.
- **Thứ tự sửa `rules.json` và `age-rules.ts`** *(rà 28/11 tối)*: SK-078 → SK-079 → SK-081 → SK-080 → SK-083; SK-084 (`hint_*`) chen được bất kỳ lúc nào nhưng không cùng lúc với ticket khác.

## Quyết định đã ghi

- **Duy 28/11:** Explorer gợi ý tự động, không nút; lựa chọn đúng có animation. Đề xuất engine 3.6 ghi thang ba lứa; ticket này chỉ làm Explorer.
- **Duy 28/11 (lượt 2):** bậc 1 là **nhún nhẹ ngay** sau sai lần 1, chấp nhận lần thử 2 gần như chắc đúng với 5–7 tuổi (nguyên tắc "không ai bị kẹt"; chấm ngầm không đổi).
- Phiên chính 28/11 (chế độ auto, designer và ios-dev đổi được nếu có lý do, ghi vào ticket): 8 s đứng im; bậc 1 sau sai lần 1, bậc 2 khi hết lượt; hết lượt bé chạm lựa chọn đúng để đi tiếp; không thêm trường nội dung.
- **Duy 29/11 sáng: theo đề xuất PM** (Chờ Duy 5; `docs/progress-2026-11-29.md`): màn gợi ý `Explorer-Quiz-Hint.dc.html` duyệt theo đề xuất designer (nút gợi ý là nút loa; nhún thẻ, không nhún giỏ; ở chế độ từng giỏ một "thẻ đang nhấc nhún" đọc là "các thẻ trong `hinted` nhún"). Duy vẫn xem lại khi mở canvas. Còn: ô `true_false` bậc 2 bị thanh mũi tên che nửa dưới (designer xem, ios-dev sửa, lượt 29/11).

## Câu hỏi còn mở

- ~~(Duy) Bậc 1 nhún nhẹ ngay hay chỉ đổi nền?~~ **Duy chốt 28/11: nhún nhẹ ngay** sau sai lần 1 (ghi ở Quyết định đã ghi).
- ~~(designer) Giỏ khi giỏ sáng: nhún thẻ hay nhún giỏ? Đề xuất nhún thẻ đang nhấc, vì giỏ đã sáng.~~ *Duy 29/11 sáng: theo đề xuất (nhún thẻ).*

## Spec designer (28–29/11)

Canvas (chưa publish): `design/play-ui/project/Explorer-Quiz-Hint.dc.html` (bản thường) và `Explorer-Quiz-Hint-RM.dc.html` (giảm chuyển động bật sẵn). Board "Explorer 4 · Quiz · gợi ý bằng mắt". Câu `single_choice` q4 của khung A ("Which one is a bird?": cá, gà, chó). Tweak `state`: bậc 0 (đứng im 8 s), bậc 1 (sai lần 1), bậc 2 (hết lượt, mặc định). Chạm thẻ để chơi tiếp: ở bậc 2, chạm gà thì đi tiếp, chạm thẻ khác chỉ đọc tên. Bản giảm chuyển động có bàn tay chỉ tĩnh. Cả hai bản vừa 844.

### 1. Ba bậc

| | Khi nào | Bản thường | Giảm chuyển động |
| --- | --- | --- | --- |
| **Bậc 0** | Đứng im 8 s | Chỉ lời: đọc lại câu hỏi rồi `hint`. Không động, không đổi màu | Như bản thường |
| **Bậc 1 · nhún nhẹ** | Sai lần 1, **sau khi đọc xong** `feedback` + `hint` | Lựa chọn đúng nhún **1 → 1,06 → 1**, **hai nhịp**. Mỗi nhịp 300: lên 130, cong (.2,.8,.2,1); xuống 170, cong (.4,0,.6,1). Hai nhịp cách 150, tổng **750**. Chạy một lần. Gốc ở tâm. Không đổi nền, bóng giữ `shadow.paper_3` | Không scale. Nền đổi sang **`vang_hoe_light`** (vai trò `feedback_missed`) ngay lúc lẽ ra nhún. Giữ tới khi bé chạm hoặc sang bậc 2. Bóng giữ `paper_3` |
| **Bậc 2 · nâng và nhún rõ** | Hết lượt (sai lần 2; `true_false` sai lần 1) | **Nền** `vang_hoe_light`, đổi trong 160 (`paperStateAnimation`). **Lớp dưới** `vang_hoe` lệch y **7**, dùng hình học `shadow.button_under` của `TwoLayerButton`. **Bóng rơi** `muc_bong` (0, 10, blur 10, α 0,25). **Nâng −6 pt** trong 220, cong (.2,.8,.2,1). Nâng xong là nhún: **1 → 1,10 → 1, ba nhịp**. Mỗi nhịp 280 (lên 120, xuống 160), cách 80, một loạt 1000. **Lặp mỗi 4000** tính từ đầu loạt này tới đầu loạt sau, tới khi bé chạm. Loạt đầu chạy cùng lúc app đọc tên lựa chọn đúng | Nền + lớp dưới 7 + bóng rơi + nâng 6, **hiện ngay**, không scale. **Bàn tay chỉ** `ArtHintHand` 68 × 89 tĩnh, đầu ngón (26, 5) đặt tại (mép phải thẻ − 76, giữa thẻ + 3). Bàn tay vẽ trên các thẻ khác, không nhận chạm. iPad ×1,33 |

- Ở bậc 2, nhún là **chuyển động lặp duy nhất của màn**: linh vật không đung đưa, mũi tên sang câu (cho người lớn) hiện nhưng **không nhún**. Bé chạm lựa chọn đúng để đi tiếp; lúc đó mũi tên mới nhún như thường.
- Dừng nhún khi bé chạm bất kỳ thẻ nào (chạm thẻ khác chỉ đọc tên; nhún lại ở mốc 4 s kế), khi app vào nền, khi VoiceOver đang đọc phần tử đó.
- Lựa chọn sai đã thử giữ như nay: giấy lõm, hình xám. Bậc 2 không có mẩu gấp góc.
- VoiceOver: khi bậc 2 bật, lựa chọn đúng có `accessibilityHint` "Đáp án" · "Answer". Canvas để `aria-description`.

### 2. Bốn chỗ áp
1. **`single_choice` (thẻ hình):** như bảng trên, scale cả nút (thẻ + hình), gốc ở tâm. Khi nhún thì đặt thẻ lên trên (zIndex), vì 1,10 nở 6–17 pt mỗi bên, lấn sang khe 12.
2. **`true_false` (hai biểu tượng gật/lắc):** chỉ có bậc 2, vì sai lần 1 là hết lượt. Áp cho cả ô của biểu tượng đúng. Giảm chuyển động: bàn tay đặt ở góc phải dưới ô đó.
3. **`order_sequence` (thẻ trong kho):** thẻ đúng cho ô đang sáng (SK-080) hoặc cho ô trống kế tiếp. Sai lần 1 → thẻ đó bậc 1; hết lượt → bậc 2. Thẻ kho nhỏ (≈ 96), nên vẫn dùng 1,06 và 1,10, và đặt thẻ lên trên khi nhún.
4. **Thẻ ở màn giỏ khi giỏ sáng (SK-071):**
   - Chế độ một giỏ: sai 2 lần cộng dồn thì mọi thẻ đúng còn trên kệ dùng **màu của bậc 2** (nền, lớp dưới, nâng) và **nhún bậc 1 một lần**, không lặp. Có thể nhiều thẻ cùng sáng, nên không lặp, để giữ luật một chuyển động lặp mỗi màn. Giảm chuyển động: màu + nâng, không nhún, không bàn tay. Spec và số đo: SK-071 mục "Spec màn một giỏ mở", dòng "Sai lần 2".
   - Chế độ nhiều giỏ của bước 1 (tới khi bước 2 thay): thẻ đang kéo hoặc đang xem to nhún bậc 1 một lần khi giỏ đúng của nó sáng.

### 3. Trả lời câu hỏi mở "nhún thẻ hay nhún giỏ"
**Nhún thẻ** (theo khuyến nghị ticket). *Designer chốt qua đêm, Duy xem lại.*
- Câu bé đang kẹt là "hình nào", không phải "giỏ nào". Nên cái động phải là hình.
- Ở chế độ một giỏ (SK-071 bước 2) chỉ có một giỏ nhận thẻ, nên nhún giỏ không chỉ ra điều gì.
- Ở chế độ nhiều giỏ, giỏ đúng đã sáng và đã nhún 380 khi sáng (spec bước 1). Nhún thêm thẻ cho mắt đi từ thẻ tới giỏ.
- Màn một giỏ không nhún giỏ trong mọi trường hợp.

### 4. Component đã kiểm `reduceMotion` (chỉ đọc `apps/ios`, 28/11)
- **Gốc:** `DesignSystem/Motion/MotionPolicy.swift`. `@ReducedMotion` gộp cài đặt hệ thống và `reduceMotionOverride` (dùng cho test). `MotionPolicy.animation(_:reduced:)` trả `nil` khi giảm.
- **Modifier của DesignSystem có kiểm** (component nào dùng thì được kiểm theo):
  - `KeyframeMotion` (`.motion(preset)`, `.reveal`): hiện trạng thái cuối ngay.
  - `StateMotion`: `pressEffect`, `paperStateAnimation`, `PaperPressStyle`, `FlipCard`.
- **Component dùng các modifier đó:** `PaperChoice` (dấu `stamp`, `paperStateAnimation`), `Seal` (`OptionalMotion`), `TwoLayerButton` (`pressEffect`, `paperStateAnimation`), `ProgressSquares`, `PaperIconButton`, `BottomNavStrip` (`paperPress`).
- **Không có chuyển động, không cần kiểm:** `PaperCard`, `PaperTag`, `ContentPicture`, `PlaceholderArt`, `Journey*`.
- **View LessonPlayer tự kiểm `@ReducedMotion`:** `ExplorerLearnStep`, `ExplorerParts` (`ExplorerNextButton`, `ListeningStrip`), `PlayStep`, `SortStep` (nhún giỏ chỉ tăng trigger khi không giảm), `RecapStep`, `DiscovererQuestionStep`. `PlayZoom` nhận `reduced` từ view cha.
- **Chưa tự kiểm:** `ExplorerQuestionStep`, `ExplorerOrderSequence`. Hai view này chỉ dựa vào modifier của DesignSystem, nên gợi ý mới phải thêm kiểm. Đề xuất ios-dev làm một modifier chung trong DesignSystem, ví dụ `.choiceHint(level:)` đọc `@ReducedMotion` bên trong, dùng cho cả bốn chỗ: bậc 1, bậc 2, bản tĩnh và bàn tay đều ở một nơi. Không cần token mới. Nếu muốn đặt tên, có thể thêm `motion.preset.hint_soft`, `hint_strong` vào `packages/design-tokens`; designer chưa thêm.

### 5. Còn chưa chắc
- Bậc 1 dựa vào lúc đọc xong `feedback` + `hint`, nên cần một callback xong lời từ `speechPlayer`. Nếu không có, chạy bậc 1 sau 1,6 s (như canvas).
- 1,10 trên thẻ 345 × 128 nở 17 pt ngang. Đã thử trên canvas, không chạm mép màn (lề 20). Trên iPad (thẻ 3 cột), nhìn lại khi dựng.
- Duy duyệt hình: tiêu chí Designer vẫn để [ ].

## Kết quả ios-dev (29/11)

*(ios-dev, chế độ auto qua đêm; chỗ nhỏ ghi "ios-dev chốt qua đêm, Duy xem lại".)*

### 1. Đã làm
- **DesignSystem `Components/ChoiceHint.swift`** (modifier chung theo đề xuất designer §4): `ChoiceHintLevel` (`off`, `soft`, `strong`); `.choiceHint(_:hand:paused:)` lo phần động (bậc 1 hai nhịp 1,06, 130/170, cách 150; bậc 2 nâng 6 trong 220 rồi ba nhịp 1,10, 120/160, cách 80, lặp mỗi 4000; zIndex lên trên; dừng khi app không active, khi VoiceOver đang ở phần tử, khi `paused`); `.choiceHintBounce(_:trigger:)` (một loạt nhún, cho giỏ); `ChoiceHintLook` lo giấy (bậc 2 và bậc 1 giảm chuyển động: nền `feedback_missed` = vàng hoè nhạt; bậc 2: lớp dưới vàng hoè lệch 7 + bóng mực 0/10/10/0,25). Tự đọc `@ReducedMotion`: không scale, bậc 2 nâng ngay + bàn tay `ArtHintHand` tĩnh (đầu ngón tại mép phải − 76, giữa + 3; iPad × 1,33). Không thêm token.
- **Máy trạng thái `LessonPlayer/ExplorerHint.swift`** (`ExplorerHintLadder`, thuần): `idleHintSeconds = 8`; đồng hồ đứng im chạy khi câu chưa xong, không đang đọc tên thẻ, linh vật im, không kéo, app active; một lần mỗi câu; bậc 1 sau khi lời của lần sai (tên + `feedback` + `hint`) dứt, tối thiểu 1,6 s (dự phòng khi không có clip); bậc 2 khi hết lượt; đúng → tắt; chạm khi hết lượt: thẻ đúng → đi tiếp (không `submit`), thẻ khác → chỉ đọc tên.
- **`ExplorerQuestionStep`**: thang gợi ý cho `single_choice` và `true_false` (Khởi động và Quiz); hết lượt thẻ nào cũng chạm được (đúng đi tiếp, khác đọc tên); bong bóng ở bậc 0 hiện câu hỏi + `hint`; hết lượt app đọc: tên thẻ vừa chạm, `feedback`, **tên lựa chọn đúng**, `explanation_wrong` (`explorerLine(…, namesAnswer: true)`, chỉ Explorer; Discoverer giữ lời SK-044); bậc 2: linh vật không đung đưa, mũi tên vẫn có nhưng không nhún. VoiceOver: thẻ đúng ở bậc 2 có `accessibilityHint` "Answer" · "Đáp án".
- **`ExplorerOrderSequence`**: bậc 1 = thẻ trong kho của ô trống kế tiếp; hết lượt = bậc 2 trên ô đầu tiên lần thử cuối đặt sai (ô đó giờ hiện thẻ đúng), chạm ô đó → đi tiếp.
- **Giỏ:** `OneBasketSortStep` thay keyframe tự viết bằng `.choiceHintBounce(.soft)` (đúng số ms của spec); `SortStep` (nhiều giỏ, chỉ Explorer): thẻ đang kéo (thẻ bay) hoặc ảnh đang xem to (`PlayZoomSheet.pictureBounce`) nhún bậc 1 một lần khi giỏ đúng của nó sáng. Engine, vector không đổi.
- **Probe debug** (`-SKPlayProbe YES`): `lesson.explorer.hint` (`off`/`soft`/`strong`), `lesson.explorer.hint.idle`.

### 2. ios-dev chốt qua đêm, Duy xem lại
1. **Chuỗi VoiceOver dùng lại khoá có sẵn `lesson.mark.answer`** ("Answer" · "Đáp án", đúng chữ ticket), không thêm khoá mới. Ở bậc 2, "Answer" là hint nên bỏ khỏi `accessibilityValue` của thẻ đó để VoiceOver không đọc hai lần. **Không có khoá chuỗi mới cần clip `ui-voice`.**
2. Đứng im cũng tính khi câu đang ở lượt thử lại (chưa dùng gợi ý đứng im): đọc lại câu hỏi + `hint`; vẫn một lần mỗi câu. Đồng hồ đếm lại từ đầu sau mỗi lời và mỗi chạm. Tắt bằng `-SKNoPlayHint YES` (cùng cờ với các lời nhắc Chơi) cho UI test không nói về gợi ý.
3. Chạm thẻ đúng ở bậc 2 thì sang bước kế **ngay**, không đọc tên trước.
4. Bàn tay của `true_false` (giảm chuyển động): đầu ngón tại (mép phải − 76, đáy − 34). Lưu ý: trên iPhone 16, hai ô gật/lắc nằm dưới ảnh 250 nên **bị thanh mũi tên che nửa dưới** (bố cục có từ trước, trang cuộn được), nên bàn tay và phần lớn ô đúng không thấy được khi chưa cuộn (`sk084-13`). Đề xuất designer xem lại: hoặc ảnh câu `true_false` thấp hơn khi bậc 2, hoặc cuộn tới ô đúng.
5. `order_sequence`: kéo thẻ dùng drag hệ thống nên đồng hồ đứng im không biết bé đang kéo; mỗi lần đặt thẻ thì đếm lại. Hết lượt dùng ô đầu tiên đặt sai làm "ô đang sáng" (chưa có SK-080).
6. Dừng nhún "khi VoiceOver đang đọc phần tử đó" = khi phần tử có tiêu điểm VoiceOver (`AccessibilityFocusState`).

### 3. Lượt chạy một lần trên iPhone 16 (`3E0435D8-…`, 29/11 ~01:30–02:00)
Lệnh: `xcodebuild test` scheme `ScienceKids`, unit mọi target + UI `SK084ExplorerHintUITests`, `SK071OneBasketUITests`, `SK071RealLessonUITests`. Log: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk084/run1/test.log` — `** TEST SUCCEEDED **`.
- Unit: **549/549 pass** (ScienceKidsTests 97; SKKit 61 + 33 + 28 + 55 + 212 + 23 + 22 + 18; `LessonPlayerTests` 212 gồm `ExplorerHintTests` 13 test mới).
- UI: **12/12 pass**: `SK084ExplorerHintUITests` 2/2 (`testSingleChoiceAndTrueFalseLadder` 35 s, `testReduceMotionStillHints` 18 s), `SK071OneBasketUITests` 3/3 (gồm **`testDragAndMotion` pass**), `SK071RealLessonUITests` 7/7. Không có test đỏ, không chạy lại.
- Ảnh: `…/scratchpad/sk084/run1/shots/` — `sk084-01-idle`, `-02-soft`, `-03-strong`, `-04-tf-strong`, `-11-rm-soft`, `-12-rm-strong` (bàn tay tĩnh), `-13-rm-tf-strong`; cùng thư mục có `sk071b-*`, `sk071r-*` của lượt này.
- Simulator đã tắt. Máy chưa kiểm: iPhone 16e, 16 Pro Max, iPad (nhún 1,10 trên thẻ 3 cột), VoiceOver thật, máy thật.

### 4. Việc cho người khác
- **Duy:** duyệt hình bậc 1/bậc 2 và bản giảm chuyển động (ảnh trên), thử VoiceOver "Đáp án" trên máy thật; xem chỗ chốt 1–6.
- **Designer:** mục 2.4 (ô `true_false` bị thanh mũi tên che ở bậc 2).
- **Tester:** rà diff `apps/ios` (file ở mục 1), chạy lại `SK084ExplorerHintUITests` khi cần; chưa có UI test cho `order_sequence` Explorer (bài `goi-ten-va-nhom-dong-vat/01` không có câu thứ tự).

## Ô `true_false` bị thanh mũi tên che: spec sửa (designer 29/11)

> Chế độ auto, PM điều phối. Trả lời mục 2.4 của ios-dev. Đọc code (`ExplorerQuestionStep.swift`, `ExplorerParts.swift`, `LessonParts.swift` `BottomBar`, `DesignSystem/Components/ChoiceHint.swift`) và ảnh `sk084-04-tf-strong`, `sk084-13-rm-tf-strong`, `sk084-03-strong`. Không sửa code.

**1. Vì sao bị che (iPhone 16, số pt đo trên ảnh khớp với code)**
- Khi câu xong (`status.isDone`, `naming == nil`), `BottomBar` hiện bằng `safeAreaInset(.bottom)`. Thanh gồm đệm 8, nút hai lớp 72 + 7, đệm 8, tức 95. Vùng cuộn nhìn thấy còn 59 → 723, tức **664**.
- Cột nội dung cao: đệm trên 18 + thanh trên 72 + khe 12 + **bong bóng B** + 12 + **ảnh 250** + 12 + **ô 168** + đệm 6 + đệm dưới 22, tức **154 + B + 250 + 168**.
- Lúc câu xong, bong bóng nở vì in thêm `feedback` và `explanation_wrong`, mỗi câu hai thứ tiếng. Ở ảnh `sk084-04`, B = **186**, nên cột cao 758, vượt 664 tới **94**. Ô Đúng/Sai bắt đầu ở y 615 nhưng thanh bắt đầu ở 723, nên chỉ thấy 108 trong 168.
- Trang cuộn được nhưng không tự cuộn. Ở bậc 2, ô đúng nâng −6 và nhún 1,10; lớp dưới vàng hoè 7 và bàn tay tĩnh (góc phải dưới) đều nằm sau thanh.
- Cùng lỗi ở `single_choice` (`sk084-03`): B = 228, ba thẻ 136. Thẻ thứ ba bị che. Ở ảnh thì thẻ đúng là thẻ thứ hai nên còn thấy, nhưng nếu đáp án là thẻ thứ ba thì không thấy.

**2. Cách sửa `true_false`: ô co lên, không cuộn** (bố cục thuần, cùng kiểu `DiscovererSortLayout`, đề xuất tên `ExplorerTrueFalseLayout`)
- **Thanh mũi tên giữ nguyên:** ở đáy, trong `safeAreaInset`, nút rộng hết nội dung, 72 + lớp dưới 7, đệm 8. Hiện bằng `rise` như cũ. Không đổi chỗ, để mọi câu Explorer có thanh ở cùng một chỗ.
- **Điều kiện:** chỉ áp khi thanh hiện (`status.isDone && naming == nil`), cả khi đúng lẫn khi hết lượt. Khi câu đang mở, giữ ảnh 250 và ô 168 như nay.
- **Chỗ cho bố cục:** `chỗ = vùng nhìn thấy trên thanh − 154 − B`, với B là chiều cao bong bóng đo được ở trạng thái xong (ở iPhone 16: 664 − 154 − B). Co theo thứ tự:
  1. Ảnh câu hỏi 250 → tối thiểu **160**.
  2. Ô Đúng/Sai 168 → tối thiểu **136**. Biểu tượng gật/lắc = ô − 36 (132 → 100).
  3. Ảnh 160 → tối thiểu **120**.
  4. Vẫn không vừa (B > 256, iPhone SE, cỡ chữ lớn): giữ 120 / 136 và **cuộn để thấy trọn ô đúng**, như mục 3.
- **Ví dụ trên iPhone 16:**
  - B = 186 (ảnh `sk084-04`): chỗ 324, ảnh 160, ô **164** (biểu tượng 128).
  - B = 228: chỗ 282, ảnh 146, ô 136.
- **Khoảng cách:** khe giữa các khối giữ 12. Đáy ô cách mép trên thanh **28** (đệm 6 + 22), đủ cho lớp dưới 7 (× 1,10 = 7,7) và phần nở xuống khi nhún (+8,4 − nâng 6 = +2,4). Bóng rơi mờ 10 được phép lẫn dưới thanh.
- **Vùng chạm:** ô nhỏ nhất ≈ 170 × 136, trên mức tối thiểu Explorer 72. Thanh mũi tên 72 không đổi.
- **Bàn tay tĩnh** (Giảm chuyển động) giữ chỗ: đầu ngón tại (mép phải − 76, đáy − 34). Với ô 136, bàn tay 89 vẫn nằm trong vùng thấy được.
- **Chuyển động:**
  - Ảnh và ô đổi cỡ cùng lúc thanh `rise`, trong 220 ms, cong (.2, .8, .2, 1).
  - Ở bậc 2, nâng và nhún của `choiceHint(.strong)` bắt đầu **sau** khi đổi cỡ xong (trễ 220), để không chồng hai chuyển động lên một ô.
  - Giảm chuyển động: đổi cỡ ngay, không hoạt cảnh. Nâng, nền và bàn tay hiện ngay như spec mục 1.
- **Trở lại cỡ cũ:** chỉ khi sang câu kế, vì mỗi câu dựng lại từ đầu. Trong câu đang xong thì không đổi lại.
- iPad: theo cùng công thức, nhưng vùng nhìn thấy lớn nên thường không co gì.

**3. Dự phòng chung: cuộn tới ô đúng ở bậc 2** (`true_false` khi mục 2 bước 4, và `single_choice`)
- Khi bậc 2 bật, nếu `đáy ô đúng + 28 > mép trên thanh`, cuộn trang (`ScrollViewReader.scrollTo(id ô đúng, anchor: .bottom)`) để ô đúng nằm trọn trên thanh, cách 28.
- Cuộn 280 ms, cong (.2, .8, .2, 1), chạy trước nâng và nhún. Giảm chuyển động: nhảy ngay.
- Cuộn có thể đẩy thanh trên và một phần bong bóng ra khỏi màn. Chấp nhận, vì lời đã được đọc, còn nút loa và bong bóng vẫn cuộn về được.
- `single_choice`: không co thẻ. Ba thẻ 136 + bong bóng 228 vượt khoảng 150, co thẻ cũng không đủ, nên chỉ dùng cuộn.
- Khi đúng ngay (không phải bậc 2), không tự cuộn, vì bé vừa chạm đúng thẻ đó.

**4. Test đề xuất**
- Unit `ExplorerTrueFalseLayout`: (chỗ 324) → 160 / 164; (282) → 146 / 136; (200) → 120 / 136 kèm cờ "cần cuộn".
- UI `SK084ExplorerHintUITests` ở bậc 2 của `true_false`: khung `lesson.tf.<đúng>` nằm trọn trên khung nút mũi tên, với `maxY + 28 ≤ minY` của thanh, ở cả bản thường và Giảm chuyển động. Chụp lại `sk084-04`, `sk084-13`.
- Câu `single_choice` có đáp án ở thẻ thứ ba: sau bậc 2, thẻ đúng nằm trọn trên thanh.

**5. Còn chưa chắc**
- B đo từ một ảnh. Câu `explanation_wrong` dài hơn sẽ làm B lớn hơn, khi đó rơi vào bước co 3 hoặc cuộn; công thức vẫn đúng.
- Ảnh 120–160 cắt `cover` có thể mất chủ thể ở vài ảnh ngang. Nếu Duy thấy ảnh nhỏ quá, đổi thứ tự thành co ô trước (168 → 136) rồi mới co ảnh. Designer chọn giữ ô to trước, vì ở bậc 2 ô đúng là thứ bé cần thấy.
- Chưa dựng artboard cho trạng thái này. Canvas `Explorer-Quiz-Hint.dc.html` chỉ có `single_choice`.

## Tester 29/11 ngày

Rà diff `apps/ios` (đọc, không sửa code). Không mở simulator, không `xcodebuild` (phiên này bị cấm). Chạy thật: vector `sort-into-groups` qua engine Swift biên dịch bằng `swiftc` trên macOS (không simulator) → **34/34 pass**; `check-vectors` 9 file 214 case OK; `run-reference` 214/214 khớp; `npm test` content-cli **563/567, 4 đỏ** (xem SK-071 mục tester).

### Lỗi chặn
Không có.

### Lỗi (không chặn, ios-dev xử lý)

1. **`sayName` chờ lời không có hạn, không huỷ được** — `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerQuestionStep.swift:338-348` (vòng lặp ở dòng 345). `Task { while speech?.speaking == words.id { sleep 100 ms } }` không có mốc thời gian tối đa (khác `waitForWrongTryWords` đã có `softMaxWaitSeconds`) và không bị huỷ khi rời màn. Clip kẹt → `sayingName` ở `true` mãi → `paused` của `.choiceHint` bật mãi → **bậc 2 ngừng nhún vĩnh viễn**, đúng lúc bé cần gợi ý nhất; thêm một vòng lặp 10 Hz chạy nền sau khi view biến mất. Đề xuất: dùng `.task(id:)` như hai chỗ kia, có `softMaxWaitSeconds`.

2. **Đổi Giảm chuyển động giữa chừng làm nhún thêm một loạt** — `apps/ios/Packages/SKKit/Sources/DesignSystem/Components/ChoiceHint.swift:157` và `:172` (`ChoiceHintBounce`) (`trigger: reduced ? 0 : trigger`). Khi `reduced` đổi true → false, trigger nhảy `0 → N` và `keyframeAnimator` nổ một loạt nhún không ai yêu cầu; chiều ngược lại `N → 0` cũng nổ một loạt **trong lúc Giảm chuyển động đang bật** (vi phạm tiêu chí "Giảm chuyển động: không có scale"). Đề xuất: khi `reduced` thì không gắn `keyframeAnimator` (nhánh `if reduced { content }`), thay vì ghim trigger về 0.

3. **Bàn tay Giảm chuyển động đặt trên thẻ `order_sequence` chưa có spec và che gần hết thẻ** — `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/ExplorerOrderSequence.swift:194` (`.choiceHint(placeHint, hand: .trailing)`). Spec designer §2 chỉ định nghĩa bàn tay cho thẻ hình 345 × 128 và ô `true_false`; ô `order_sequence` rộng ≈ 96 (ticket §2.3). `ChoiceHintMotion.handPlacement` đặt đầu ngón ở `width − 76` → x ≈ 20 trên ô 96, bàn tay 68 × 89 phủ gần trọn ô và tràn ra trái. Đề xuất: `hand: .none` cho ô thứ tự, hoặc designer cho số đo riêng.

4. **Bậc 1 của `order_sequence` chạy lại mỗi lần đặt một thẻ** — `ExplorerOrderSequence.swift:253-254` (`hinted = hintedCard(answer:slots:)`). Spec bậc 1 là "chạy một lần" (ticket §1). Ở đây `hinted` đổi theo ô trống kế tiếp, nên mỗi lần bé đặt xong một thẻ, thẻ đúng kế tiếp lại nhún. Có thể là ý tốt, nhưng lệch spec và chưa ai chốt — PM/designer xác nhận rồi ghi vào ticket.

5. **Chuỗi `lesson.mark.answer` đọc từ `bundle: .main` trong package DesignSystem** — `ChoiceHint.swift:124-126`. Chạy trong app thì đúng (đã kiểm: khoá có đủ `en` "Answer" và `vi` "Đáp án" trong `apps/ios/ScienceKids/Resources/Localizable.xcstrings`). Trong unit test / preview của package, `.main` là bundle test nên VoiceOver hint sẽ in ra khoá thô. Chỉ ảnh hưởng test, ghi để khỏi tưởng là lỗi chuỗi.

### Góp ý

6. **Thẻ sáng ở màn giỏ không có dấu hiệu nào cho VoiceOver** — `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/OneBasketSortStep.swift:552-554`. Ở Quiz bậc 2, thẻ đúng được thêm `accessibilityHint` "Đáp án" (đúng ticket). Ở giỏ, `hinted` chỉ đổi màu và nhún; bé dùng VoiceOver không nhận được gợi ý nào sau hai lần sai. Ticket không yêu cầu, nhưng đi ngược nguyên tắc "không ai bị kẹt". Đề xuất PM: thêm một `accessibilityHint` cho thẻ trong `sortLitCards`.

7. **Màu bậc 2 ở màn giỏ hard-code palette thay vì role token** — `OneBasketSortStep.swift:906-907` dùng `Tokens.Palette.vangHoeLight` / `vangHoe`, trong khi `ChoiceHintLook.fill` dùng `Tokens.Role.feedbackMissed` (hiện cùng là `vangHoeLight`, `Tokens.swift:430`). Đổi role sau này sẽ làm hai màn lệch màu. Đề xuất dùng `ChoiceHintLook.fill(.strong, reduced:)`.

8. **Nhánh "nhiều giỏ" của SK-084 §2.4 trong `SortStep` thực tế là code chết ở bản sản phẩm** — `apps/ios/Packages/SKKit/Sources/LessonPlayer/Views/SortStep.swift:201-203` (`focusBounces`) chỉ chạy khi `session.isExplorer` **và** màn nhiều giỏ, mà Explorer nay luôn `one_group_at_a_time` (`content/rules.json › explorer.play_mode`). Chỉ còn đạt tới bằng cờ debug `-SKPlayMode all_at_once`. Giữ thì ghi rõ "chỉ cho test" để phiên sau không tưởng là đường chạy thật.

9. **Chưa có test cho ba điểm**: `ChoiceHintModifier` dừng nhún khi `paused` / khi VoiceOver có tiêu điểm (chỉ SwiftUI, không unit test được); `ExplorerOrderBoard.firstWrongPlace`; UI test `order_sequence` ở Explorer (ios-dev đã ghi ở mục 4). Đề xuất: ít nhất unit test cho `firstWrongPlace` (thuần, dễ).

10. **Số `npm test` ghi ở "Kết quả dev" (518/518, 520/520) đã cũ**: hôm nay bộ test là 567 test và **4 đỏ** (do `arrange_board` của SK-080 vào `content/rules.json` trước khi sửa test). Không phải lỗi SK-084 nhưng tiêu chí "`validate content` … 0 lỗi mới" nên đọc kèm số mới.

### Đã kiểm, đạt
- `ExplorerHintLadder` (13 test) khớp thang 0–2 của ticket: đứng im 8 s một lần mỗi câu; bậc 1 sau khi lời của lần sai dứt (có dự phòng 1,6 s và trần 20 s); `true_false` sai 1 → thẳng bậc 2; chạm thẻ đúng khi hết lượt → `advance()` **không** gọi `submit` (`goOn` guard `.done(false, _, _)`, `ExplorerQuestionStep.swift:332-335`) nên sao không đổi.
- Số ms/scale trong `ChoiceHintMotion` khớp từng con số của bảng §1 (1,06 · 130/170 · 150 · 2 nhịp; 1,10 · 120/160 · 80 · 3 nhịp · lặp 4000; nâng 6 trong 220; bóng 0/10/10/0,25; tay 68 × 89, đầu ngón 26,5, iPad × 1,33).
- Bậc 2 tắt đung đưa linh vật (`ExplorerQuestionStep.swift:91`) và tắt nhún mũi tên (`:114`, `ExplorerParts.swift` `ExplorerNextButton.nudges`) — đúng luật "một chuyển động lặp mỗi màn".
- VoiceOver không lộ đáp án ở bậc 0 và bậc 1: `accessibilityHint` chỉ khác rỗng khi `.strong` (`ChoiceHint.swift:124-126`), và "Answer" được bỏ khỏi `accessibilityValue` để không đọc hai lần (`ExplorerQuestionStep.swift:262`, `:300`).

## ios-dev 29/11 ngày

*(Chế độ auto. Không mở simulator; `build-for-testing` sạch, test chạy ở lượt sau.)*

- **Ô `true_false` (spec designer 29/11):** `ExplorerTrueFalseLayout` (thuần): chỗ = trang trên thanh − 154 − bong bóng; co ảnh 250 → 160, ô 168 → 136 (biểu tượng = ô − 36), ảnh 160 → 120, rồi `needsScroll`. Chỉ khi thanh hiện, chỉ iPhone (iPad giữ cỡ cũ; *ios-dev chốt*). Đo `pageTop`, `barTop` (khung của `BottomBar`), chiều cao bong bóng bằng `onGeometryChange`. Đổi cỡ 220 ms cong (.2,.8,.2,1), Giảm chuyển động đổi ngay. Bậc 2 hiện **sau** khi đổi cỡ (trễ 220) và sau khi cuộn: dự phòng §3 cuộn tới thẻ/ô đúng (`ScrollViewReader`, mốc ẩn 28 dưới thẻ, 280 ms; Giảm chuyển động nhảy ngay) khi đáy + 28 > mép thanh, áp cho `true_false` và `single_choice`. Unit `ExplorerTrueFalseLayoutTests` (324 → 160/164, 282 → 146/136, 200 → 120/136 + cuộn). UI: `SK084ExplorerHintUITests` thêm `assertAboveTheBar` (thường: dư 9 pt cho nhún 1,10; Giảm chuyển động: 0).
- **Lỗi tester:** (1) `sayName` → `.task(id: nameWait)`, trần `softMaxWaitSeconds`, huỷ khi rời màn; (2) `ChoiceHintBounce` không ghim trigger về 0 nữa: chuỗi nhún vẫn chạy theo trigger thật nhưng không vẽ scale khi Giảm chuyển động (bật/tắt không nổ thêm loạt nào); (3) bàn tay ô `order_sequence`: `ChoiceHintHand.fitted` (cao 62 % cạnh ngắn của ô, canh giữa, đáy tay ở đáy ô, nằm trong ô; *ios-dev chọn, Duy xem*), unit `fittedHandStaysInsideASmallPlace`; (4) **PM chốt:** bậc 1 `order_sequence` một lần mỗi câu: thẻ sáng lấy lúc bậc chuyển sang `soft` (`softCard`), đặt thẻ sau đó không sáng thẻ kế; (5) ghi nhận, không đổi (chỉ ảnh hưởng test package).
- **Góp ý:** (6) thẻ sáng ở màn một giỏ có `accessibilityValue` "Answer · Đáp án"; (7) màu bậc 2 màn giỏ lấy `ChoiceHintLook.fill(.strong)` và `ChoiceHintLook.strongUnder`; (8) chú thích "chỉ cho test" ở `SortStep.focusBounces`; (9) `firstWrongPlace` đã có unit; thêm UI test `SK084OrderHintUITests` (`testOrderLadder`, `testOrderLadderReduceMotion`: bài `TestContent/explorer/fixture-explorer-ios` q4, sai 1 → `soft`, đặt thẻ vẫn `soft`, sai 2 → `strong` ở ô 2, chạm ô → câu kế).

## ios-dev 30/11 · E4 (gói 68a72d33ba4c, iPhone 16)

- `SK084ExplorerHintUITests` đỏ ở lượt đầy đủ và lượt chạy lại (dừng theo luật): câu TF w2 mới của `con-vat-nuoi-trong-nha` có bong bóng bậc 2 dài (EN + VI, 4 dòng), khung XCUI `lesson.tf.false` (525, cao 198; Giảm chuyển động 220 trước khi sửa) + 28 vượt mép thanh 723. Ảnh tay: bàn tay `.bottomTrailing` thò 50 pt dưới ô và bị thanh mũi tên cắt.
- Sửa: ô `true_false` dùng `ChoiceHintHand.fitted` (tay trong góc phải dưới của ô, như ô `order_sequence`) ở `ExplorerQuestionStep`. Sau sửa, ảnh cho thấy ô kết thúc ~695, thanh 731, tay không bị che; khung XCUI vẫn cao 198 nên assert còn đỏ. *ios-dev chọn, Duy/designer xem*; tester xem lại `assertAboveTheBar` đo khung nào. Chi tiết, ảnh: SK-080 mục "ios-dev 30/11 · E4–E5".

## content-editor 30/11 · câu Đúng/Sai

*(Nháp AI, chờ Duy xem. Bước E4b của `docs/explorer-device-plan.md`. Duy 30/11: biểu tượng Đúng/Sai Explorer đổi từ bạn nhỏ gật đầu / lắc đầu sang ngón cái chỉ lên / ngón cái chỉ xuống.)*

Câu chốt. ios-dev chép đúng từng ký tự vào `Localizable.xcstrings`; content-editor không sửa file này.

| Khoá | EN | VI | Ghi chú |
| --- | --- | --- | --- |
| `lesson.explorer.tf_intro` | True? Tap the thumbs up. Not true? Tap the thumbs down. | Đúng thì chạm ngón tay cái chỉ lên, sai thì chạm ngón tay cái chỉ xuống. | Thay câu cũ "True? Tap the nod. Not true? Tap the shake." · "Đúng thì chạm bạn gật đầu, sai thì chạm bạn lắc đầu." EN bốn câu ngắn, câu dài nhất năm từ; giữ "Not true" cho khớp nhãn VoiceOver `lesson.explorer.false`. VI dùng "ngón tay cái" (đủ chữ, bé năm tuổi nghe rõ hơn "ngón cái"); không ký hiệu, đọc TTS xuôi. |
| `lesson.explorer.true` | True | Đúng | Giữ nguyên, không nhắc hình. |
| `lesson.explorer.false` | Not true | Sai | Giữ nguyên. |
| `lesson.explorer.true_false` | True or not true | Đúng hay sai | Giữ nguyên. |
| `lesson.recap.not_true_a11y` | Not true | Chưa đúng | Giữ nguyên (nhãn VoiceOver của dấu Sai trên ảnh ở Tổng kết Explorer). |

Đã kiểm:
- `content/ui-voice/strings.json` không có khoá nào nhắc gật, lắc, nod, shake, và không có `lesson.explorer.tf_intro`. Comment của khoá này trong `Localizable.xcstrings` ghi "No voice clip yet". Nếu câu đang được đọc to bằng một đường khác (giọng máy trên thiết bị), dev và ios-dev xác nhận; nếu cần clip thật thì dev thêm khoá vào `strings.json` với đúng câu VI ở bảng trên rồi chạy `ui-voice build`.
- Chữ trẻ nghe trong mọi bài `content/explorer/**`: không câu nào nhắc gật đầu, lắc đầu, nod, shake. Không khoá bài nào cần `tts` lại.

Đề xuất cho vùng khác (không sửa):
- ios-dev: comment của `lesson.explorer.tf_intro`, `lesson.explorer.true`, `lesson.explorer.false`, `lesson.explorer.true_false`, `lesson.recap.not_true_a11y` còn ghi "nod card", "shake card", "the shake"; đổi sang "thumbs-up card", "thumbs-down card" cho khỏi lạc. Tên asset `ArtExplorerShake` (và cặp gật) đổi hay giữ là việc của designer và ios-dev.
- Mặt Na gật / lắc ở Tổng kết Discoverer (`lesson.recap.na_right_a11y`, `na_wrong_a11y`) không thuộc lệnh đổi này; nhãn VoiceOver không nhắc hình, nên không phải đổi chữ.

Ghi chú biên tập đã sửa trong `content/explorer/**` (chỉ ghi chú, không đổi chữ trẻ nghe): bốn mươi ba dòng ở ba mươi chín file. "chạm gật đầu" thành "chạm ngón cái lên", "chạm lắc đầu" thành "chạm ngón cái xuống", "biểu tượng gật đầu, lắc đầu" thành "biểu tượng ngón cái chỉ lên, ngón cái chỉ xuống". Giữ nguyên `goi-ten-va-nhom-dong-vat/_topic.md` dòng 503 (lý do lịch sử của quyết định "Explorer không dùng câu lời Na", vẫn đúng với biểu tượng mới). `content/TEMPLATE.md` không nhắc gật, lắc, nên không sửa.

## designer 30/11 · icon Đúng/Sai

*(Bước E4b của `docs/explorer-device-plan.md`. Duy 30/11: hình bạn gật đầu / lắc đầu khó hiểu, đổi sang ngón cái chỉ lên (Đúng) / ngón cái chỉ xuống (Sai).)*

**1. Hình.** Hai SVG giấy cắt style E, mỗi hình sáu mảnh (đĩa, cổ tay áo, lòng bàn tay, bốn đốt ngón gập, ngón cái, móng), không nét viền, không chữ.

| | Đúng · `ArtExplorerThumbUp` | Sai · `ArtExplorerThumbDown` |
| --- | --- | --- |
| Hình | ngón cái chỉ lên | cùng bàn tay **lật dọc** quanh y 61, ngón cái chỉ xuống (không xoay 180°, để ngón cái vẫn ở nửa trái) |
| Đĩa (r 54, tâm 60,61) | `gi_dong` `#3B6E6A` | `do_son` `#A93A27` |
| Cổ tay áo | `giay` `#FBF6EA` | `giay` `#FBF6EA` |
| Da (màu minh hoạ, không token) | mặt `#D9A577`, đốt ngón `#BC8656`, móng `#EBC9A2` | như Đúng |
| Bóng giữa các mảnh (bản xcassets) | mảnh phẳng `muc_bong` `#5B3B17` α 0,22, lệch y 1,5 | như Đúng |

- Hai ô khác nhau **bằng hình** (hướng ngón cái) **và màu** (đĩa gỉ đồng mát / đỏ son ấm). Nền ô giữ `surface_paper` như cũ. Không dùng `la_tre` trên ô chọn (lá tre chỉ để báo đúng, theo luật của artboard `Explorer-QuizTF-Icons`). Đỏ son ở đây là màu của lựa chọn, không phải báo sai (báo sai vẫn là ô giấy lõm gấp góc, hình xám mờ 0,42).
- Bàn tay lệch trái (x 30–83 trong hộp 120): **góc phải dưới (x ≥ 84, y ≥ 64) chỉ có đĩa**, để bàn tay gợi ý không che ngón cái.
- Khung, định dạng, cách đặt **giống hệt asset cũ**: SVG vector 120 × 120, `Contents.json` universal, `preserves-vector-representation: true`, không filter (app tự thêm `.paperDropShadow(Tokens.Shadow.paper1)` như trước). SVG chỉ có `circle`/`rect`, không `transform`.

**File.**
- Nguồn (có `paperE`): `design/play-ui/export/tf-thumbs/thumb-up.svg`, `thumb-down.svg`.
- Asset cho ios-dev chép nguyên thư mục vào `apps/ios/ScienceKids/Resources/Assets.xcassets/Art/`: `design/play-ui/export/tf-thumbs/ArtExplorerThumbUp.imageset/`, `design/play-ui/export/tf-thumbs/ArtExplorerThumbDown.imageset/`.
- Sinh lại sau khi sửa nguồn: `node design/play-ui/export/tf-thumbs/build.mjs`.

**2. Canvas.** `Explorer-QuizTF.dc.html`: hai symbol `ic-up`, `ic-down` thay bằng hình mới; tweak "icons" mặc định "2 · ngón cái (Duy 30/11)" (gật/lắc giữ làm "1 · … (cũ)" để so); câu hướng dẫn trên canvas chép theo bảng content-editor 30/11. `Explorer-QuizTF-Icons.dc.html`: hình mới ở mục 2, ghi "Duy chọn 30/11", mục 1 ghi "cũ, bỏ 30/11". `Explorer-Quiz-Hint*.dc.html` không có ô Đúng/Sai nên không sửa.

**3. Bàn tay gợi ý (Giảm chuyển động, bậc 2).** Giữ `ChoiceHintHand.fitted` mà ios-dev đã đổi ở E4, **không dời**. Đã đo trên ô 168 (iPhone), 136 (ô co nhỏ nhất) và 223 (iPad, × 1,33): bàn tay cao 44 % cạnh ô, mép trái của nó luôn rơi vào x ≈ 84 trong hộp 120 của biểu tượng, đầu ngón trỏ ở (≈ 99, ≈ 67). Ngón cái và các đốt ngón nằm ở x ≤ 83, nên bàn tay chỉ phủ mép đĩa. Bàn tay gợi ý khác ngón cái ở ba chỗ: ngón trỏ chỉ lên và có cổ tay áo gỉ đồng, nó nằm trên mép ô chứ không trong đĩa, và nó chỉ hiện trên một ô. Ảnh kiểm (hàng trên: ô thường; hàng dưới: bậc 2 + bàn tay, cả hai ô để so): `design/play-ui/export/tf-thumbs/preview-hint.png`. Đề xuất ios-dev sửa comment ở `ChoiceHint.swift`: `.bottomTrailing` không còn ô nào dùng, gỡ case hoặc ghi "chưa dùng".

**4. Chỗ khác đang dùng hình gật/lắc (ios-dev đổi luôn).**
- `DiscovererQuestionStep.swift:627` (ô Đúng/Sai Discoverer, có chữ dưới hình): đổi sang `ArtExplorerThumbUp` / `ArtExplorerThumbDown`. Cùng hộp 120, không cần đổi cỡ.
- `RecapStep.swift:507` (`explorerMythCard`, dấu "Sai" ở góc ảnh Tổng kết Explorer): đề xuất đổi sang `ArtExplorerThumbDown`, vì cùng nghĩa "chưa đúng" như ô Sai của Quiz.
- `RecapStep.swift:757` (`SpeakerBadge` khi không có người nói): đề xuất đổi sang ngón cái lên / xuống. Khi có người nói (mặt Na + mũi tên `HeadMoveArrows`): giữ, vì đây là mặt Na gật/lắc chứ không phải ô bé chạm. *Chờ Duy* nếu muốn đổi cả phần này.
- Sau khi không còn chỗ nào dùng, gỡ `ArtExplorerNod.imageset`, `ArtExplorerShake.imageset`. Comment Swift còn nhắc "nod / shake" (`ExplorerQuestionStep.swift:14, 78, 337`, `ChoiceHint.swift:5, 24`, `LessonSpeech.swift:241, 353`, `ExplorerTrueFalseLayout.swift:5`) thì sửa theo.

**Còn chưa chắc.** Chưa xem trên máy. Màu đỏ son của ô Sai: Duy xem có thấy "cấm" hay "sai" không (nếu có, phương án thay là đĩa `cham` `#2E4A6E`; vẫn khác Đúng nhờ hình, nhưng hai màu mát gần nhau hơn).

## dev 30/11 · clip tf_intro

- Thêm `lesson.explorer.tf_intro` (ticket SK-084) vào `content/ui-voice/strings.json`, chép đúng câu EN/VI ở bảng content-editor 30/11; test ghim danh sách khoá trong `tools/content-cli/test/ui-voice.test.ts` thêm khoá này. `npm test` content-cli: 583 pass, 0 fail.
- `ui-voice build`: 10 khoá × en, vi = 20 clip, sinh mới 1 EN (Kokoro af_heart, 3,75 s) + 1 VI (VieNeu Kim Thanh, 5,62 s), dùng lại 18; tự kiểm VI Whisper 2 lượt không có cờ. Đầu ra `content/.build/ui-voice/lesson.explorer.tf_intro.{en,vi}.m4a` + `manifest.json`.
- Cho ios-dev: `Localizable.xcstrings` còn câu cũ nod/shake; app chỉ phát clip khi chữ trùng từng ký tự, nên phải chép câu mới vào xcstrings (và sửa comment "No voice clip yet") rồi chép lại thư mục ui-voice vào app.

## ios-dev 30/11 · icon ngón cái

*(Chế độ auto, PM điều phối; bước E4b rồi thử lại E5 của `docs/explorer-device-plan.md`. Chỉ sửa `apps/ios/`, không commit. Một máy: simulator iPhone 16 (3E0435D8), đã `shutdown`.)*

**Asset.** Chép nguyên `ArtExplorerThumbUp.imageset`, `ArtExplorerThumbDown.imageset` (designer 30/11) vào `apps/ios/ScienceKids/Resources/Assets.xcassets/Art/`. Đổi ở: `ExplorerQuestionStep` (ô Đúng/Sai Explorer), `DiscovererQuestionStep` (ô Đúng/Sai Discoverer, có chữ dưới hình), `RecapStep` `explorerMythCard` (dấu Sai trên ảnh Tổng kết Explorer → ThumbDown), `RecapStep` `SpeakerBadge` khi không có người nói (ThumbUp/ThumbDown; có người nói giữ mặt Na + mũi tên gật/lắc, PM chốt). Không còn chỗ dùng `ArtExplorerNod`/`ArtExplorerShake` → đã gỡ hai imageset (`Assets.car` chỉ còn `ArtExplorerThumbUp`, `ArtExplorerThumbDown`, `ArtExplorerUnsure`). Nhãn VoiceOver Đúng/Sai giữ nguyên; gợi ý `.fitted` giữ nguyên vị trí.

**ChoiceHint.** Gỡ case `ChoiceHintHand.bottomTrailing` và hằng `handAboveBottom` (không ô nào dùng); `.fitted` ghi thêm ô Đúng/Sai. Sửa chú thích "nod/shake" ở `ExplorerQuestionStep`, `ChoiceHint`, `LessonSpeech`, `ExplorerTrueFalseLayout`, `RecapStep`, `DiscovererQuestionStep`, `AudioUITests`.

**Câu `lesson.explorer.tf_intro`.** `Localizable.xcstrings` EN/VI chép đúng từng ký tự `content/ui-voice/strings.json`; comment năm khoá (tf_intro, true, false, true_false, recap.not_true_a11y) đổi sang thumbs-up/thumbs-down. Clip: script "Embed content pack" chép `content/.build/ui-voice` lúc build (đã kiểm trong `.app`: hai file `lesson.explorer.tf_intro.{en,vi}.m4a`, `text` của manifest trùng chữ catalog).
- *Quyết định ios-dev:* trước đây câu này chỉ in, không đọc. Nay `questionUtterance` của câu Đúng/Sai đầu tiên bài Explorer nối thêm câu này (sau câu hỏi, khi tự phát và khi bấm loa), qua `SortAppLine.spoken` (chỉ có clip khi chữ trùng; thiếu clip thì chỉ in). Khoá ở `LessonSession.trueFalseIntroKey`.
- `UIVoiceStringsTests` thêm khoá này vào danh sách màn đọc. `SK084ExplorerHintUITests.testSingleChoiceAndTrueFalseLadder` thêm bước: mở câu 2 (TF đầu tiên) → probe nghe câu EN của `strings.json`.

**Ba test đỏ lượt E4.**
- `assertAboveTheBar`: khung XCUI của ô đúng gồm cả mốc cuộn ẩn 28 pt dưới ô (`RightAnswerMark`, `barGap`), nên cao 198 thay vì 168. Nay đáy ô = đỉnh ô đúng (đã nâng 6 ở bậc 2) + chiều cao ô kia (không có mốc, cùng cỡ). Ngưỡng giữ nguyên (28 trên mép thanh; dư 9 khi có chuyển động).
- `SK071RealLessonUITests.warmupAndLearn`: thêm nhánh `fill_blank_bank` (chạm `lesson.bank.<key>`).

**Một lượt trên iPhone 16** (`test-without-building`, chỉ test liên quan): **120 test · 120 pass · 0 fail · 0 skip** (`Passed`).
- Unit: `LessonPlayerTests` `UIVoiceStringsTests` 2, `LessonSpeechTests` 10, `ExplorerHintTests` 14, `ExplorerTrueFalseLayoutTests` 5, `ExplorerTests` 19, `PackVoiceTests` 2; `DesignSystemTests` (cả target) 59.
- UI: `SK084ExplorerHintUITests` 2/2, `SK047FlowUITests` `testDiscovererGoldenFlowWithHintAndRecap`, `testClosingAtRecapKeepsTheLesson`, `testExplorerRecapWithAndWithoutMythCard` 3/3, `SK071RealLessonUITests.testLessonsWithoutPlayGoFromLearnToQuiz` 1/1, `AudioUITests.testEveryListenButtonAndWordSpeaksEnglish` 1/1.

**Ảnh** (thư mục tạm của phiên, `scratchpad/e4b-shots/`): `sk084-05-tf-open.png` (ô Đúng/Sai Explorer thường, phụ đề ngón cái), `sk084-04-tf-strong.png` (bậc 2, có chuyển động), `sk084-13-rm-tf-strong.png` (bậc 2 Giảm chuyển động, tay gợi ý `.fitted` ở góc phải dưới ô Sai, chỉ che mép đĩa, không che ngón cái; ô trên thanh), `tf-discoverer-ho-hap-01-q1.png` (ô Đúng/Sai Discoverer có chữ TRUE/FALSE). Chưa có ảnh dấu Sai ngón cái trên ảnh Tổng kết Explorer (test chạy qua nhưng ảnh chụp không rơi vào thẻ đó) và `SpeakerBadge` không người nói.

**E5.** `xcrun devicectl list devices`: "iPhone Luu" `BDC8A870-4C2F-5BF5-8F29-A4F9FC8199B1` **available (paired)**, iPhone 13 Pro Max. `DEVELOPMENT_TEAM` trống ở `Config/Base.xcconfig`, `Config/Local.xcconfig` không đặt → **không cài**, không tự đặt team. Thử `xcodebuild build -configuration Release` cho máy, lỗi nguyên văn:
`ScienceKids.xcodeproj: error: Signing for "ScienceKids" requires a development team. Select a development team in the Signing & Capabilities editor. (in target 'ScienceKids' from project 'ScienceKids')`
Duy cần: thêm `DEVELOPMENT_TEAM = <Team ID>` vào `apps/ios/Config/Local.xcconfig` (hoặc chọn team trong Xcode, Signing & Capabilities), rồi báo để ios-dev build Release (`MARKETING_VERSION` 0.3.0, build 2, gói `68a72d33ba4c`) và `devicectl device install app` + `process launch`.

**Tester kiểm:** nghe câu tf_intro EN + VI ở câu Đúng/Sai đầu tiên của một bài Explorer (chế độ cả hai: EN rồi VI); dấu Sai ngón cái trên ảnh Tổng kết Explorer; Discoverer Tổng kết thẻ Na khi không có người nói; iPad (chưa chạy) ô 223 với tay `.fitted`.
