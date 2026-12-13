# SK-172 · Bảng cặp máy hay nghe nhầm (known-asr-misses) cho self-check VI

Trạng thái: done (13/12, commit `f1c1196`) · Ngày: 2026-12-13 · Phụ trách: dev · Tester: tester
Nguồn: `docs/autopilot.md` dòng A5 (cuối đoạn "Đề xuất ticket `known-asr-misses`") và dòng 27b; `docs/cho-duy.md` mục 8 (dòng 13/12 SK-170); báo cáo `content/.build/tts/vi-asr-flags-sk170.md` (ngoài git); `docs/backlog/SK-170-small-debt-after-sk169.md` (bước 1 dev, quy tắc phân nhóm); `tools/content-cli/src/tts/self-check.ts`, `src/tts/command.ts` (mục 7 Report)

## Mục tiêu
Máy kiểm giọng đọc tiếng Việt (`tts` self-check, Whisper) tự tách các cờ "nhầm quen" (máy nghe sai dấu ở cặp đã biết, người đọc thật đúng) khỏi danh sách cần nghe, để Duy và team chỉ phải nghe clip đáng ngờ thật thay vì vài trăm dòng thô mỗi lô.

## Bối cảnh
SK-170 phân loại tay bằng script tạm (ngoài repo) 764 dòng cờ VI của lô SK-169 (gom theo chữ còn 747 clip): (k) kỹ thuật 3 · (q) cờ quen 566 · (m) cần người nghe 178. Quy tắc SK-170: (q) khi mọi chỗ lệch là cặp lặp ≥ 3 lần, biến thể chính tả (li/ly, hoá/hóa, oxy, tên riêng viết liền) hoặc cặp đã ghi ở `cho-duy.md` mục 8. Ticket này đưa quy tắc đó vào `content-cli` thành bảng cố định trong git, để lô TTS sau không phải phân loại tay.

## Phạm vi
1. **Bảng** `tools/content-cli/tts-vi/known-asr-misses.txt` (trong git, UTF-8, NFC):
   - Mỗi dòng một cặp `chữ gốc → máy nghe`, cho phép nhiều tiếng (`thợ lặn → thở lặng`, `me ri → mary`); dòng `#` là chú thích; có thể ghi nguồn sau `#` cuối dòng (vd. `# SK-170 64 clip`).
   - Một chiều: `trong → trông` không kéo theo `trông → trong` (muốn cả hai thì ghi hai dòng).
   - Khởi đầu bằng **toàn bộ bảng (q) của báo cáo SK-170** (`vi-asr-flags-sk170.md` mục "(q) Cờ quen, gom theo từ"), tối thiểu: ong/ông, vồng/vòng, li/ly, cuội/cụi, me ri/mary, vảy/vẫy, đọng/động, trong/trông, trong/trồng, muỗi/mũi, sóng/sống, hươu/hưu, hươu/hư, nhím/nhiếm, nhím/nhiễm, diều/dìu, hoá/hóa, ễnh/ảnh, rệp/rẹp, vì/vị, long/lông, dung/dùng, giun/dung, giun/dùng, pô líp/polyp, mác ma/magma, ruồi/rùi, thằn/thằng, thìa/thịa, nòng/nồng, dơi/giời, sưởi/sửa, sưởi/sửi, nguội/ngụi, nguội/ngụy, chũi/chuỗi, sương/xương, xốp/sốt, ô xi/oxy, ti vi/tv và các cặp tên riêng phiên âm (ca na đa/canada, xa ha ra/sahara, grin len/greenland…). Cặp nào bị loại khỏi bảng SK-170 thì ghi lý do ở "Quyết định đã ghi".
   - **Không** thêm ở ticket này các cặp mới gặp 2 lần mà SK-170 để ở (m): họng/hồng, loé/lé, trầm/chầm, trơ/chơ, ghềnh/gền, sưởi/sử, sét/xét, cuội/cùi, thằn lằn/thằng làng, chong chóng/trong trống (chờ Duy nghe, `cho-duy.md` mục 8).
2. **Biến thể chính tả cài sẵn** (không cần dòng trong bảng): vị trí dấu kiểu cũ/mới (`oà/òa`, `oé/óe`, `uỷ/ủy`… như hoá/hóa, khoẻ/khỏe, loé/lóe, nhoè/nhòe), so sánh không phân biệt hoa thường, bỏ dấu câu và gạch nối. Không mở rộng sang bỏ thanh điệu nói chung.
3. **Parser** đọc bảng: chuẩn hoá NFC + chữ thường, bỏ khoảng trắng thừa, báo lỗi có số dòng khi dòng sai cú pháp (thiếu `→`, vế rỗng bên trái), báo cảnh báo cặp trùng.
4. **Phân loại** một clip đã có kết quả self-check (`CheckResult`: `flags`, `hyp` hai lượt, các số đo):
   - **(k) kỹ thuật**: có bất kỳ cờ khác `asr` (`cut_end`, `no_lead`, `long_pause`, `engine_retry`, `too_short`, `silent`), hoặc một lượt ASR rỗng, hoặc độ dài chữ máy nghe < ½ hay > 2 lần chữ gốc. (k) luôn vào danh sách cần nghe/sinh lại, **không bao giờ** bị hạ thành (q) dù có cặp quen.
   - **(q) nhầm quen**: chỉ có cờ `asr` và **mọi** chỗ lệch ở **cả hai** lượt ASR đều khớp một cặp trong bảng hoặc biến thể chính tả mục 2.
   - **(m) cần nghe**: còn lại (có ít nhất một chỗ lệch không thuộc bảng).
   - Mỗi clip (q) ghi kèm các cặp đã khớp; clip (m) ghi các chỗ lệch chưa biết.
5. **Gắn vào `tts`** (chỉ phần báo cáo, `lang === "vi"`): mỗi clip còn cờ có thêm `asr_class` (`k`/`q`/`m`) và `known_pairs`/`unknown_pairs`; `totals` thêm `flagged_known`, `flagged_listen` (= k + m); giữ nguyên `still_flagged` và cách chọn biến thể/seed hiện có. Log cuối lượt in ba số k/q/m.
6. **Lệnh phân loại lại từ báo cáo có sẵn** (không sinh audio, không gọi Python/Whisper, không mạng): đọc một hay nhiều `content/.audio/report-*-vi.json` (hoặc file đầu vào đã ghi của SK-170), gom theo chuỗi chữ như SK-170, in số k/q/m và ghi danh sách cần nghe dạng markdown (theo chủ đề, giống mục (m) của `vi-asr-flags-sk170.md`). Tên lệnh dev chọn (gợi ý `content-cli asr-flags`), ghi vào README.
7. Unit test npm trong `tools/content-cli/test/` (gợi ý `known-asr-misses.test.ts`) cho parser và phân loại.
8. Cập nhật `tools/content-cli/tts-vi/README.md`: bảng để làm gì, cú pháp, ai được thêm cặp (dev thêm khi một cặp lặp ≥ 3 lần ở báo cáo hay đã có người nghe xác nhận đọc đúng; ghi nguồn sau `#`).

## Ngoài phạm vi
- Chạy `content-cli tts` hay `build` thật, sinh lại clip, đụng simulator.
- Đổi cách chọn biến thể/seed khi có cờ (clip (q) vẫn được thử seed khác như cũ; muốn bỏ thử lại cho (q) để tiết kiệm giờ chạy thì mở ticket sau, cần một lượt TTS thật để đo).
- Đổi chữ bài học vì cờ (content-editor, khi Duy nghe thấy sai thật).
- Thêm cặp mới gặp 2 lần (xem Phạm vi 1).
- Áp bảng cho tiếng Anh.

## Tiêu chí nghiệm thu
- [x] **Bước 0 (dev, ghi vào Thảo luận trước khi code):** (a) xác định đầu vào lô SK-170: log `S169/vi` gốc nếu còn; nếu không còn (script và log SK-170 ở scratchpad phiên cũ), dựng lại tập 747 clip từ các `content/.audio/report-*-vi.json` của 15 chủ đề Discoverer ở trạng thái commit `8756e6c` và ghi số clip có cờ đếm được; (b) chạy `npm test` trong `tools/content-cli` trên HEAD, ghi số pass/fail làm mốc (`npm test` đã tách `audio-opus` sang `npm run test:audio`; 3 ca "so với mẫu Duy đã nghe" ở `test/audio-opus.test.ts` chập chờn: ghi kết quả phần `node --test` và phần `test:audio` riêng).
- [x] `tools/content-cli/tts-vi/known-asr-misses.txt` có trong git, chứa tối thiểu các cặp liệt kê ở Phạm vi 1, mỗi cặp không trùng; không chứa cặp nào trong danh sách "không thêm" ở Phạm vi 1. Kiểm: `grep -c '→'` và soát tay 10 cặp đầu bảng SK-170.
- [x] Chạy lệnh phân loại lại (Phạm vi 6) trên đầu vào bước 0, **không sinh audio, không gọi dịch vụ ngoài, không chạy Python** (kiểm: chạy khi tắt mạng hoặc xem lệnh không spawn tiến trình; thời gian chạy < 30 s), ra:
  - (q) **≥ 566**, (m) **≤ 178**;
  - (k) **không bị bỏ**: mọi clip có cờ kỹ thuật hay ASR rỗng ở đầu vào đều nằm trong (k) (với log gốc SK-170: đủ 3 clip "mây", "Họ theo dõi sườn đồi…", "Đá rất nóng thì tan chảy…"); tổng k + q + m bằng số clip có cờ ở đầu vào (747 nếu dùng log gốc).
  - Nếu đầu vào là bản dựng lại từ report (số clip khác 747): dev chạy thêm quy tắc SK-170 (≥ 3 lần) trên cùng đầu vào làm mốc, tiêu chí thành (q) ≥ mốc q, (m) ≤ mốc m, k đủ như trên; ghi cả hai bộ số vào ticket.
- [x] Danh sách cần nghe markdown sinh ra chỉ gồm (k) và (m), xếp theo chủ đề; (q) ở mục riêng gom theo cặp kèm số clip (như báo cáo SK-170), không mất clip nào.
- [x] Unit test npm mới (chạy được riêng bằng `node --test test/known-asr-misses.test.ts`, và nằm trong `npm test`) phủ tối thiểu:
  - parser: chú thích `#` đầu dòng và cuối dòng; cặp nhiều tiếng; NFC (chuỗi tổ hợp dấu rời ra cùng kết quả với dựng sẵn); chữ hoa; dòng thiếu `→` hay vế trái rỗng → lỗi có số dòng; cặp trùng → cảnh báo;
  - phân loại: clip chỉ lệch cặp quen ở cả hai lượt → q; một lượt có thêm chỗ lệch lạ → m; cặp ngược chiều không có trong bảng → m; biến thể dấu kiểu cũ/mới (hoá/hóa, loé/lóe) → q không cần dòng bảng; có `long_pause` kèm cặp quen → k; ASR rỗng một lượt → k; độ dài lệch quá nửa/gấp đôi → k; cặp nhiều tiếng (`thợ lặn → thở lặng`) khớp đúng; clip không cờ → không phân loại.
- [x] `tts` (lang vi) ghi `asr_class`, `known_pairs`/`unknown_pairs`, `flagged_known`, `flagged_listen` vào report và giữ `still_flagged`: kiểm bằng unit test hàm dựng report hoặc hàm gắn nhãn với `CheckResult` giả, **không chạy `tts` thật**.
- [x] `npm test` trong `tools/content-cli`: số fail không tăng so với mốc bước 0 (ngoài 3 ca `audio-opus` chạy riêng); test mới đều xanh. Ghi số pass/fail trước/sau vào ticket.
- [x] `tts-vi/README.md` có mục bảng cặp quen (cú pháp, quy tắc thêm cặp, lệnh phân loại lại).
- [x] Tester review diff: không có đường nào hạ (k) thành (q); bảng không thêm cặp "không thêm"; không file bí mật, không `content/.build`/`content/.audio` vào commit.

## Phụ thuộc
- SK-170 done (`8756e6c`): báo cáo và quy tắc phân nhóm.
- Không cần simulator. Dev được code và chạy `npm test` song song việc của ios-dev/tester; không chạy `content-cli build`/`tts` (ticket này không cần).

## Quyết định đã ghi
- (pm 13/12) Bảng chỉ dùng để **tách** cờ, không xoá: clip (q) vẫn có trong report và mục riêng của danh sách, Duy lấy mẫu nghe được. Lý do: cặp quen có thể trùng đúng chỗ phát âm sai thật (ghi chú ở báo cáo SK-170).
- (pm 13/12) Bảng khởi đầu = nhóm (q) của SK-170, không thêm cặp 2 lần; giữ nguyên phán đoán đã báo Duy ở `cho-duy.md` mục 8.
- (pm 13/12) Không đổi cách chọn seed/biến thể trong `tts`: thay đổi đó cần một lượt TTS thật để đo, ngoài ràng buộc ticket.
- (dev 13/12) Bảng khởi đầu lấy **mọi** hàng của mục "(q) Cờ quen, gom theo từ" của `vi-asr-flags-sk170.md` (105 hàng, trừ `me ri → ""`: vế rỗng không nhận, xem Thảo luận) = 162 cặp, không hàng nào bị loại vì lý do khác; không có cặp nào trong danh sách "không thêm". Thêm 14 cặp tên riêng/thuật ngữ nước ngoài viết liền (ca na đa → canada, ca ri bê → caribe, himalaya, uyuni, tivi…): chúng thoả quy tắc SK-170 (hyp toàn chữ Latin) và Phạm vi 1 liệt kê "ca na đa/canada, xa ha ra/sahara, grin len/greenland…", nhưng nằm ở clip (m) của SK-170 nên không có trong bảng (q) của báo cáo. Cố ý không thêm các cặp phiên âm méo (`uy u ni → ui uli`, `a lát xca… → alak exia…`).
- (dev 13/12) Phân loại bằng hàm thuần `classifyClip` trong `src/tts/known-asr-misses.ts` (không I/O); `src/tts/asr-flags.ts` là lệnh `content-cli asr-flags` (đọc log hoặc báo cáo json, gom theo chữ, ghi markdown). `tts` nạp bảng lúc bắt đầu (lỗi cú pháp dừng sớm), chỉ ghi nhãn vào report và log, không đổi chọn seed/biến thể. Dòng ⚑ của log giữ nguyên định dạng cũ, chỉ thêm đuôi ` · nhóm k|q|m` cuối dòng và một dòng "Cờ còn lại: (k) · (q) · (m)".
- (dev 13/12) Gom clip theo chữ: mọi chuỗi máy nghe của mọi file là một lượt; một lượt có chỗ lệch lạ làm cả clip thành (m) (theo "cả hai lượt" của ticket). Nhãn cờ trong log được đổi ngược về mã cờ bằng `FLAG_LABELS`.
- (dev 13/12) Lệnh tên `asr-flags`, `npm run asr-flags`; mặc định chỉ in số k/q/m, `--out` mới ghi markdown (đề xuất `content/.build/tts/vi-asr-flags.md`); `--table` để thử bảng khác.

## Thảo luận
- → dev: cặp có vế "máy nghe" rỗng (`me ri → ""`, 2 clip ở SK-170 xếp (q)) có giữ không? Đề xuất của pm: không cho vế phải rỗng (máy bỏ mất chữ là dấu hiệu nên nghe); nếu vì thế (q) xuống dưới 566 thì ghi số và lý do ở đây, pm chốt.
  - **dev 13/12 → pm:** theo đề xuất, không nhận vế rỗng (parser báo lỗi có số dòng, cả vế trái lẫn vế phải). Hai clip "Ai cũng có thể thành người săn hoá thạch, như Me ri." và "Bò sát biển của Me ri" nay vào (m). Không ảnh hưởng ngưỡng: (q) vẫn 577 ≥ 566.
- → dev: cách so khớp từng tiếng (căn chỉnh chuỗi) dev chọn; ghi ngắn vào đây để tester viết ca biên.
  - **dev 13/12 → tester:** (1) Tách từ: NFC, chữ thường, gạch nối = khoảng trắng, bỏ mọi ký tự không phải chữ/số. (2) Hai tiếng "bằng nhau" khi cùng chữ cái và cùng thanh điệu, bất kể vị trí dấu (hoá = hóa, loé = lóe, khoẻ = khỏe); khác thanh thì khác (hoá ≠ hòa). (3) Căn chỉnh bằng dãy con chung dài nhất (LCS) trên tiếng; phần không khớp liên tục là một "hunk" (x tiếng gốc ↔ y tiếng nghe). (4) Hunk là biết khi cắt được thành các đoạn liền nhau (cả hai phía), mỗi đoạn là đúng một dòng của bảng; ghi đoạn nào dùng (cặp nhiều tiếng khớp cả cụm, `thợ lặn → thở lặng`; `thở lặn` thì không). (5) Hunk có một phía rỗng (nghe thiếu hoặc thừa chữ) không bao giờ biết. (6) Hunk không cắt được: nếu hai phía cùng số tiếng thì xét từng tiếng một (tiếng quen vào `known_pairs`, tiếng lạ vào `unknown_pairs`); khác số tiếng thì cả hunk là một cặp lạ. (7) (q) cần mọi hunk của mọi lượt biết; một lượt nghe đúng hoàn toàn không cản. (8) Cờ `asr` mà không có hunk nào ở mọi lượt (lệch do bộ chấm Python, không phải chữ) → (m) với `reasons = ["no_text_diff"]`, không phải (q). (9) (k): cờ khác `asr` trước hết; rồi lượt rỗng hoặc chỉ có dấu câu hay không có lượt nào; rồi số tiếng nghe < ½ hay > 2 lần số tiếng gốc (đúng ½ và đúng gấp đôi chưa phải k; khác SK-170 ở chỗ không cộng thêm 1 tiếng đệm). Mọi nhánh (k) trả về trước khi đụng tới bảng.

## Bước 0 (dev 13/12)
- (a) **Đầu vào: log gốc còn.** Log `tts` của lô SK-169 còn ở scratchpad phiên trước: `S169/vi`, `S169b/vi`, `S169c/vi` (S169 và S169b mỗi thư mục 15 file `tts-vi-discoverer-<chủ đề>.log`, S169c 1 file dai-duong; `/private/tmp/claude-501/s/235946646309/scratchpad/`). Cộng 1.602 dòng ⚑, gom theo chữ đúng **747** clip, khớp SK-170. Lệnh dùng log làm đầu vào thẳng (parser đọc dòng ⚑ của log). Scratchpad có thể bị dọn: nếu mất, dựng lại từ `content/.audio/report-*-vi.json` cũng chạy được (lệnh đọc cả hai dạng), nhưng số clip sẽ khác 747 (báo cáo hiện tại gồm cả lô sau SK-169, nhiều file trùng; vd. `report-dai-duong-01_02_03_04_05_06_07_08-vi.json` 73 clip có cờ: k 0 · q 51 · m 22).
- (b) **Mốc `npm test` trên HEAD (3f6e779, trước khi sửa):** phần `node --test` (không gồm audio-opus) 790 test, **787 pass, 3 fail**. 3 fail có sẵn, không liên quan: `test/markdown.test.ts` (content/ bài 1 ≠ fixture packages/content-schema; fixture `test/fixtures/markdown/valid` ≠ content/; CLI import spawn); vì chúng đỏ nên `&&` trong script `test` chặn không cho `test:audio` chạy: chạy riêng `npm run test:audio`: 20 test, 20 pass, 0 fail (lần này không chập chờn).

## Kết quả (dev 13/12)
Chạy `node src/cli.ts asr-flags <31 log S169 + S169b + S169c> --out …`: 0,12 s, không spawn, không mạng.

| Bộ số | (k) | (q) | (m) | Tổng |
| --- | --- | --- | --- | --- |
| SK-170 (quy tắc ≥ 3 lần, script tay) | 3 | 566 | 178 | 747 |
| SK-172, bảng khởi đầu = nhóm (q) SK-170 (162 cặp) | 3 | 570 | 174 | 747 |
| SK-172, bảng cuối (176 cặp, thêm 14 tên riêng phiên âm) | 3 | **577** | **167** | 747 |

(k) đúng 3 clip: "mây" (ASR rỗng ở một lượt), "Họ theo dõi sườn đồi, núi lửa để báo trước." (ASR rỗng), "Đá rất nóng thì tan chảy. Dung nham nguội đi thành đá rắn." (`long_pause`). Số (q) cao hơn SK-170 vì cắt hunk thành nhiều cặp liền nhau, và vì bảng gồm cả cặp tên riêng ở (m) của SK-170.
`npm test` sau khi sửa: 821 test, **818 pass, 3 fail** (đúng 3 fail có sẵn ở mốc); 31 test mới của `test/known-asr-misses.test.ts` xanh, chạy riêng `node --test test/known-asr-misses.test.ts` 31/31. `npx tsc -p tsconfig.json` sạch. `test:audio` không đổi (không động tới audio, 20/20 lúc lấy mốc).

## Câu hỏi còn mở
- Không có câu nào cần Duy. Sau khi done, pm cập nhật `cho-duy.md` mục 8 (dòng SK-170: lô sau máy tự tách cờ quen) và `autopilot.md` dòng 27b.

## Kết quả tester (13/12)
**Kết luận: ĐẠT.** Không lỗi chặn, không lỗi; 2 góp ý nhỏ cuối mục.

- Review diff: `classifyClip` trả (k) ngay khi có cờ khác `asr`, lượt rỗng/chỉ dấu câu/không có lượt, hoặc độ dài lệch quá nửa/gấp đôi, trước khi đụng bảng; `labelClips`/`classifyRecords` chỉ gọi hàm này nên không có đường hạ k thành q. Gộp theo chữ hợp cờ của mọi log nên cờ kỹ thuật ở bất kỳ lô nào giữ clip ở k; nhãn cờ lạ trong log thành k (thận trọng). `command.ts`: chỉ thêm nhãn và hai số tổng, `still_flagged` giữ nguyên; `loadMissTable` chạy trước TTS.
- Bảng `known-asr-misses.txt`: 176 dòng `→`, 0 trùng, 0 vế rỗng (parser báo lỗi), không có cặp nào trong danh sách "không thêm" (soát 10 cặp bằng grep và bằng test). Không file bí mật; diff không chứa `content/.build`/`content/.audio`.
- 14 cặp tên riêng (canada, caribe, namibia, bolivia, patagonia, victoria, colorado, mekong, venezuela, peru, himalaya, uyuni, tivi, krill/creel): đều chữ Latin viết liền, hợp quy tắc SK-170 và Phạm vi 1. Chấp nhận.
- `asr-flags` trên log gốc SK-169 (31 file, scratchpad còn): 1602 dòng cờ, 747 clip, **k/q/m = 3/577/167**, 0,13 s, không spawn, không mạng. (k) đúng 3 clip SK-170: "mây" (asr_empty), "Họ theo dõi sườn đồi…" (asr_empty), "Đá rất nóng thì tan chảy…" (long_pause); markdown có đủ k, m, q, 747 clip. Chạy thêm trên 131 `content/.audio/report-*-vi.json` hiện tại: 3051 dòng, 2105 clip, k 38 · q 1058 · m 1009 (tham khảo).
- Test thêm 4 ca biên ở cuối `test/known-asr-misses.test.ts`: gộp hai log (một log có long_pause) thành k; nhãn cờ lạ thành k; bảng thật không lỗi/trùng và cờ kỹ thuật/ASR rỗng vẫn k dù có cặp quen; chiều ngược và 8 cặp "không thêm" thành m. `node --test test/known-asr-misses.test.ts`: 35/35.
- `npm test`: 825 test, 822 pass, **3 fail**, đều ở `test/markdown.test.ts` (CLI import spawn; bản chép fixture trùng content/; content/ bài 1 khớp fixture schema), đúng 3 fail dev ghi ở mốc HEAD; không đỏ mới. Không stash. `npm run test:audio` (chạy riêng 1 lần): 20/20.
- Chưa kiểm: không chạy `tts` thật nên chưa thấy dòng "Cờ còn lại" và `asr_class` trong report thật (chỉ kiểm qua unit test).
- Góp ý: (1) 3 fail markdown.test.ts đang chặn `&&` nên `test:audio` không tự chạy trong `npm test`; nên có ticket riêng. (2) Bảng có cặp rất chung (`con → còn`, `sau → sao`, `tai → ai`, `ma → mà`, `ngày → ngay`) từ nhóm (q) SK-170: có thể che lỗi đọc thật ở clip ngắn; đã có ghi chú lấy mẫu nghe q ở quyết định pm.
