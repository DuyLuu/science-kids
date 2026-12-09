# SK-149 · Máy đếm K14: nhãn có dấu phẩy, từ lẻ cạnh cụm, "đã gặp" của luật cụm quá rộng

Trạng thái: done (09/12, commit `e3537cd`) · Ngày: 2026-12-09 · Phụ trách: dev · Tester: tester
Nguồn: SK-145 Quyết định đã ghi (hai lỗi đếm cũ, "đã gặp" rộng); SK-144 dev pha A (`he-mat-troi/01` "Sunrise, sunset" máy 5 / thật 4; `07` `shooting` cạnh "Shooting star" máy 4 / thật 3); `docs/progress-2026-12-09.md` mục "Nợ mới" (máy đếm); SK-128, SK-141, SK-145 (bản `terms` hiện hành).

## Mục tiêu
Pm không phải nhận tay ở mức bài những chỗ máy đếm sai cùng một kiểu: `content-cli terms` đếm K14 đúng với nhãn có dấu phẩy và với cụm nhiều từ, và luật "cụm toàn từ đã gặp" (SK-145) không bỏ cụm nhờ một từ chỉ gặp lướt; số "trước" và "sau" của lô 6 (SK-147, SK-148) đo bằng bản máy này.

## Phạm vi
1. **Nhãn có dấu phẩy** (`tools/content-cli/src/terms/`): nhãn ô/thẻ như "Sunrise, sunset" tách theo dấu phẩy (và dấu "·", ";" nếu cùng kiểu) thành từng phần trước khi gom ứng viên; không còn ứng viên chứa dấu phẩy; không đếm một từ hai lần (cụm có dấu phẩy + từ lẻ). Kỳ vọng tối thiểu trên bản HEAD: `discoverer/he-mat-troi/01` không còn mục `sunrise, sunset`.
2. **Từ lẻ cạnh cụm:** khi một cụm nhiều từ của bài đã là ứng viên (hay đã gặp, hay bị luật SK-145 bỏ), từ lẻ chỉ sinh ra từ chính cụm đó ("shooting" trong "Shooting star") không đếm thêm. Từ đó vẫn đếm nếu nó đứng riêng ở chỗ khác của bài (in đậm, từ vựng, câu khác). Kỳ vọng tối thiểu: `discoverer/he-mat-troi/07` không còn `shooting` riêng.
3. **"Đã gặp" của luật cụm (SK-145 điều (a)) thu hẹp:** một từ trong cụm chỉ được coi là đã gặp khi nó xuất hiện ở phần **dạy** của bài trước trong nhóm (đoạn đọc / ô Học: câu chính, ví dụ; khối từ vựng; in đậm; tên ô), không phải chỉ ở lựa chọn sai, `feedback`, gợi ý, giải thích, `alt`, ghi chú. Dev đề xuất định nghĩa cụ thể theo cấu trúc dữ liệu hiện có, ghi ở Thảo luận. **Chỉ áp cho luật cụm** (SK-145); luật "đã gặp" của từ lẻ giữ nguyên (đổi nó là đổi thước đo mọi bài, ngoài phạm vi). Ca thật để kiểm: `clay pot`, `spot kitten` (SK-145 Thảo luận) — đo xem còn bị bỏ không và vì sao.
4. **Đo toàn kho trước → sau** (ba nhóm, trên bản chép `git archive HEAD` để không đụng `content/` đang sửa): liệt kê **mọi bài đổi K14**, mỗi dòng: bài, từ/cụm, thay đổi nào gây ra (1, 2 hay 3). Bài vượt trần theo nhóm trước → sau.
5. Test đơn vị cho cả ba điểm: nhãn "A, B" ra hai ứng viên; "Shooting star" không sinh `shooting` riêng nhưng `shooting` in đậm ở chỗ khác vẫn đếm; cụm có một từ chỉ gặp ở `feedback` bài trước vẫn tính, cụm có mọi từ gặp ở ô Học bài trước vẫn bỏ. `npm test` content-cli trọn một lần (thiếu swap thì theo nhóm, ghi rõ); `tsc` sạch. README/ghi chú luật `terms` cập nhật.
6. Sau khi xong: đo **số "trước" của SK-147 (Scientist #8 `da-dang-su-song`) và SK-148 (Discoverer #8 `dai-duong`) trên bản chép HEAD bằng bản máy mới** và ghi vào Thảo luận của hai ticket đó (mục `### dev số trước (HEAD 1445b00)`, như SK-143/SK-144).

## Ngoài phạm vi
- Sửa `content/`, `non-concept-words-en.txt` (trừ khi pm nhận từ cụ thể). K14 tiếng Việt. `LEARNING_ORDER` vào `syllabus.json`, chuyển `rubric_*` sang error (nợ SK-128 khác). Đổi luật "đã gặp" của từ lẻ.
- Không chạy `tts`, `build`.

## Tiêu chí nghiệm thu
- [x] Ba điểm 1–3 có test đơn vị và ca thật (bản HEAD): `he-mat-troi/01` không còn `sunrise, sunset`; `he-mat-troi/07` không còn `shooting`; `clay pot`/`spot kitten` xử theo luật mới, lý do ghi ở Thảo luận.
- [x] Không làm yếu đếm cũ: từ lẻ in đậm/từ vựng vẫn đếm; cụm được dạy (`rain shadow`) vẫn đếm; `da-va-dat/14` `earthquake waves` vẫn bỏ (mọi từ gặp ở phần dạy) hoặc nêu lý do nếu đổi.
- [x] Bảng mọi bài đổi K14 (ba nhóm, trước → sau, nguyên nhân) ở Thảo luận; pm đọc và nhận từng dòng trước khi đóng. (pm nhận 09/12, Quyết định đã ghi.)
- [x] `npm test` pass (số test trước → sau), `tsc` sạch; `validate` toàn kho 0 lỗi (số `rubric_term_ceiling` trước → sau).
- [x] Số "trước" của SK-147, SK-148 đo bằng bản mới, ghi vào hai ticket. (Mục `### dev số trước (HEAD 1445b00)` ở SK-147, SK-148.)
- [x] Tester review diff, chạy lại `npm test` một lần, commit một lần bằng `git commit -- <đường dẫn>` (không simulator).

## Phụ thuộc
- Chạy trước pha A của SK-147, SK-148 (số "trước" và "sau" đo cùng một bản máy). Content-editor soạn song song (không cần số này để soạn).

## Quyết định đã ghi
- (pm 09/12) Điểm 3 chỉ thu hẹp "đã gặp" **trong luật cụm**. Lý do: SK-145 (pm 08/12) giữ "đã gặp" rộng vì thu hẹp cho mọi từ là đổi thước đo mọi bài; trong luật cụm, gặp lướt ở một lựa chọn sai hay `feedback` không làm bé quen từ, nên cụm không nên được bỏ nhờ đó. Phạm vi thay đổi nhỏ, đo được bằng bảng điểm 4.

- (pm 09/12, sau dev) **Nhận định nghĩa "phần dạy"** dev chọn (chữ EN ở `## Học`/`## Đọc` trường `text`, `sentence`, `fact`, `label`, `examples.N`; mọi chữ EN ở `## Từ vựng`; chữ in đậm ở mọi mục; không tính Ý chính, Mục tiêu, tiêu đề, thẻ Chơi, lựa chọn Quiz, `feedback`, hint, explanation, `prompt`, `stop.question`, `alt`). Lý do: hẹp nhất đo được, đúng ý "bé đã được dạy từ đó"; nới thì thêm trường ở `TAUGHT_LEARN_FIELD`.
- (pm 09/12, sau dev) **Nhận bảng 15 bài đổi K14.** 3 bài giảm là sửa đếm đôi đúng ý (Explorer *Gọi tên* 01 5 → 3, *Nơi sống* 01 5 → 4, Scientist `da-dang-su-song/02` 5 → 4); 11 bài chỉ đổi tên ứng viên, số giữ. `scientist/di-truyen-va-thich-nghi/01` 4 → 5 (`tail kitten`, `tail` chỉ gặp ở `feedback`): đúng luật mới; **nhận ở mức bài thật 4** (nhãn thẻ, không khái niệm) và ghi cho lô viết lại Scientist #6 xem lại nhãn hoặc dev xét `tail` có thuộc Starters/Movers mà `common-words-en.txt` thiếu không.
- (pm 09/12, sau dev) **`shooting star` vào `tools/content-cli/data/non-concept-words-en.txt`** (một dòng, dev thêm, đi cùng commit SK-149). Lý do: tên đời thường bé nghe ở nhà, SK-144 đã bỏ khối từ vựng, bài không dạy tên mới mà sửa ý sai; dev đã thử: chỉ `he-mat-troi/07` đổi 4 → 3. Từ nay pm không phải nhận tay ở mức bài cho chỗ này.

## Câu hỏi còn mở

## Thảo luận

### dev 09/12
(dev, đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk147-149/head/`; "trước" = bản `tools/content-cli` ở HEAD `1445b00` (chép riêng ở `.../sk147-149/old/`), "sau" = bản đã sửa (chưa commit), cùng `--content-root` vào bản chép. Kết quả: `.../sk147-149/before/` và `.../sk147-149/after/` (`terms-<nhóm>.txt|.json`, `validate-all.txt`), bảng so: `.../sk147-149/diff-table.txt` (script `.../sk147-149/diff149.mjs`), lý do từng từ "đã dạy": `.../sk147-149/why.txt` (script `.../sk147-149/why149.ts`). Mọi đường dẫn đầy đủ bắt đầu `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/`. Lệnh chạy lại: từ `tools/content-cli`, `node src/cli.ts terms <bản chép>/content/<nhóm> --content-root <bản chép>/content [--json]`.)

**Làm gì (file: `tools/content-cli/src/terms/collect.ts`, `analyze.ts`, `test/terms.test.ts`, `README.md`; `report.ts` không đổi).**
1. **Nhãn có dấu phẩy:** `termMentions` tách nhãn ô/thẻ theo `,` `;` `·` thành từng phần, mỗi phần một mention; vẫn chỉ nhãn tối đa **hai từ cả nhãn** mới là thẻ từ (nhãn "A, B, C" ba từ vẫn là thẻ câu, không tách; giữ hẹp, không thêm ứng viên mới). Không còn ứng viên chứa dấu phẩy; "sunrise" từ nhãn và từ khối từ vựng gộp một (cùng gốc).
2. **Từ lẻ cạnh cụm:** gốc lỗi: `trimCommon` bỏ từ thường ở **cuối** nhãn ("Shooting star" → "Shooting", "Farm animals" → "Farm"), nên cụm bị đếm thành từ lẻ, và đứng cạnh cụm in đậm/từ vựng ("wild animal") thì đếm hai lần. Nay: nếu nhãn bị cắt từ thường ở cuối, từ còn lại **không đứng riêng ở chỗ khác** (không in đậm, không `## Từ vựng`, không nhãn một từ) và **chưa gặp ở bài trước**, thì ứng viên là **cả nhãn** ("shooting star"), gộp (cùng gốc) với cụm in đậm/từ vựng cùng chữ; nếu từ đó đứng riêng ở chỗ khác thì vẫn đếm riêng đúng một lần; nếu từ đó đã gặp ở bài trước thì vẫn là "đã gặp" như cũ (không đổi). Cắt từ thường ở **đầu** ("More continents" → "continents") không đổi.
3. **"Đã gặp" của luật cụm thu hẹp** (`SeenText.hasTaughtWord` thay `hasWord`, chỉ `isSeenCompound` dùng; `SeenText.has` và `seen.has([key])` của từ lẻ, `alreadySeen`, từ lạ khác giữ nguyên). **Định nghĩa "phần dạy" (chọn cách hẹp nhất đo được từ cấu trúc dữ liệu):** `TextItem.taught` = chữ EN ở mục `## Học`/`## Đọc` thuộc các trường `text.en`, `sentence.en`, `fact.en`, `label.en` (tên ô), `examples.N.en`; **mọi** chữ EN ở `## Từ vựng` (`term.en`, `example.en`); cộng **chữ in đậm `**…**` ở bất kỳ mục nào**. **Không tính:** lựa chọn (`label.en` của Quiz/Chơi/Khởi động), `feedback*`, `hint`, `explanation*`, `prompt`/`stop.question` (câu hỏi), `title.en` của khối Học, `alt`/`brief`, `>` ghi chú, `## Tiêu đề`, `## Mục tiêu`, `## Ý chính`, `## Thưởng`, Chơi (`label.en` thẻ Chơi, `messages.*`), Thí nghiệm, Câu hỏi mở. Lý do hẹp: ticket liệt kê "đoạn đọc / ô Học: câu chính, ví dụ; khối từ vựng; in đậm; tên ô"; Ý chính/Mục tiêu/tiêu đề là câu tóm tắt chứ không phải chỗ bé được dạy từ, nên ngoài; thẻ Chơi là hoạt động, không phải chỗ dạy. Nếu pm muốn rộng hơn (Ý chính, Chơi) thì thêm trường vào `TAUGHT_LEARN_FIELD` / mục kind ở `collect.ts`: một dòng, đo lại được.

**Ca thật (bản HEAD).**
- `discoverer/he-mat-troi/01`: không còn `sunrise, sunset`; còn `sunrise`, `sunset`, `sphere`, `halves`, `midday` = **5 (không đổi so máy trước)**: máy trước đếm 5 gồm cụm "sunrise, sunset" + `sunrise` (thiếu `sunset` riêng); nay đủ năm từ lẻ thật, lỗi cụm-cộng-từ-lẻ mất nhưng số không đổi.
- `discoverer/he-mat-troi/07`: **không còn `shooting` riêng, nhưng K14 vẫn 4**: ứng viên đổi tên thành `shooting star` (nhãn Học "Shooting star", không in đậm, không từ vựng; `shooting` chưa gặp ở bài trước trong Discoverer nên không có cớ để bỏ). Máy không phân biệt được "tên đời thường" với khái niệm; muốn 07 ra 3 thì **pm nhận ở mức bài, hoặc pm cho ghi một dòng `shooting star` vào `tools/content-cli/data/non-concept-words-en.txt`** (cụm nguyên nhãn, cơ chế `nonConceptPhrases` có sẵn; trước SK-149 dòng đó không khớp vì máy chỉ còn `shooting`). Đã thử trên bản chép (`.../sk147-149/lever/`): thêm dòng đó chỉ đổi đúng `he-mat-troi/07` 4 → 3, không bài nào khác. Tôi **không** sửa file đó (ngoài phạm vi, chờ pm nhận từ cụ thể).
- `clay pot`, `spot kitten`: **vẫn bị bỏ.** `clay` dạy ở `scientist/trai-dat-chuyen-dong/07:218` (Đọc `text.en`), `pot` ở `trai-dat-chuyen-dong/01:158` (Đọc `text.en`); `spot` ở `cac-vi-sao-va-vu-tru/07:150` (Đọc `text.en`), `kitten` ở `lich-su-trai-dat-va-su-song/07:662` (từ vựng `example.en`). Luật mới không đổi hai cụm này vì mọi từ đã được dạy thật (chỉ khác lần đầu "thấy" là ở feedback/Thí nghiệm/Quiz). Nếu pm cho rằng "gặp lướt ở chủ đề khác" cũng không đủ thì phải thu hẹp theo **khoảng cách chủ đề** (ngoài phạm vi: đổi thước đo).
- `tail kitten` (`scientist/di-truyen-va-thich-nghi/01`): **bỏ → tính lại** (cause 3): `tail` chỉ gặp ở `cac-vi-sao-va-vu-tru/01:360` (feedback Quiz), chưa bao giờ được dạy (không Đọc, không từ vựng, không in đậm) → K14 4 → **5, bài này từ không vượt thành vượt trần (4)**. Các cụm khác trong 14 cụm SK-145 (kể cả `earthquake waves`) không đổi: mọi từ đều có chỗ dạy.

**Bảng mọi bài đổi K14 (HEAD, 3 nhóm): 15 bài (Explorer 5, Discoverer 6, Scientist 4).** Nguyên nhân: **1** = nhãn có dấu phẩy · **2** = từ lẻ cạnh/từ nhãn bị cắt đuôi · **3** = "đã gặp" của luật cụm thu hẹp. "đổi tên" = số không đổi, chỉ ứng viên thành cả nhãn.
| Bài | K14 trước → sau | Bớt | Thêm | Nguyên nhân | Vượt trần |
| --- | --- | --- | --- | --- | --- |
| `explorer/goi-ten-va-nhom-dong-vat/01` | 5 → **3** | `wild`, `farm` | - | 2 (đã có `wild animal`, `farm animal` ở từ vựng: đếm hai lần) | vẫn vượt (trần 2) |
| `explorer/goi-ten-va-nhom-dong-vat/08` | 6 → 6 | `spiny` | `spiny skin` | 2 (đổi tên) | vẫn vượt |
| `explorer/noi-song-tren-trai-dat/01` | 5 → **4** | `polar` | - | 2 (đã có `polar bear` ở từ vựng: đếm hai lần) | vẫn vượt |
| `explorer/bau-troi-ngay-va-dem/03` | 4 → 4 | `streetlights` | `streetlights on` | 2 (đổi tên) | vẫn vượt |
| `explorer/bau-troi-ngay-va-dem/05` | 3 → 3 | `starry` | `starry night` | 2 (đổi tên) | vẫn vượt |
| `discoverer/nao-bo-va-giac-quan/02` | 5 → 5 | `mosquito` | `mosquito lands` | 2 (đổi tên) | vẫn vượt |
| `discoverer/thoi-tiet-va-thien-tai/05` | 4 → 4 | `steep` | `steep places` | 2 (đổi tên) | vẫn vượt |
| `discoverer/he-mat-troi/01` | 5 → 5 | `sunrise, sunset` | `sunset` | 1 | vẫn vượt |
| `discoverer/he-mat-troi/07` | 4 → 4 | `shooting` | `shooting star` | 2 (đổi tên) | vẫn vượt (pm quyết, xem trên) |
| `discoverer/cay-song-the-nao/06` | 4 → 4 | `fewer` | `fewer bees` | 2 (đổi tên) | vẫn vượt |
| `discoverer/anh-sang-bong-va-cau-vong/01` | 3 → 3 | `moonlit` | `moonlit night` | 2 (đổi tên) | không vượt |
| `scientist/di-truyen-va-thich-nghi/01` | 4 → **5** | - | `tail kitten` | 3 | **không vượt → vượt** |
| `scientist/vong-doi-va-sinh-san/02` | 4 → 4 | `brush-turkey` | `brush-turkey: alone` | 2 (đổi tên; nhãn "Brush-turkey: alone") | không vượt |
| `scientist/da-dang-su-song/02` | 5 → **4** | `whales, dolphins` | - | 1 (nhãn Học "Whales, dolphins" nay tách: `whales` đã gặp ở bài trước, `dolphins` gộp vào `bottlenose dolphin` cùng gốc đứng cuối) | **vượt → không vượt** |
| `scientist/da-dang-su-song/08` | 3 → 3 | `cattle` | `cattle family` | 2 (đổi tên) | không vượt |

**Bài vượt trần theo nhóm (K14 máy > trần), trước → sau:** Explorer 20 → 20 · Discoverer 18 → 18 · Scientist 12 → 12 (tổng 50 → 50). Đổi: Scientist `di-truyen-va-thich-nghi/01` mới vượt; Scientist `da-dang-su-song/02` hết vượt; còn lại cùng tập bài.

→ pm: đọc từng dòng, nhận hay không. Điểm cần chú ý: (i) 8 dòng "đổi tên" là cosmetic (số không đổi) nhưng tên mới có từ thường ở đuôi ("streetlights on", "mosquito lands", "steep places", "fewer bees"): đó là nhãn gốc của bài, máy không còn tách nửa nhãn; (ii) `explorer/goi-ten-va-nhom-dong-vat/01` giảm 2 và `explorer/noi-song-tren-trai-dat/01` giảm 1 là lỗi đếm hai lần thật; (iii) `tail kitten` là chỗ duy nhất tăng; (iv) `shooting star` ở 07 và `sunset` ở `he-mat-troi/01` (máy 5, thật tay pm tính 1 `sphere` + nhãn đời thường): số máy không giảm, xem quyết định ở trên.

**Kiểm.**
- `npm test` (content-cli) **trọn một lần** (không tách nhóm), swap free ~1.24 GB lúc chạy, 61 s: trước **739 pass** → sau **751 pass, 0 fail** (+12 test, tất cả ở `test/terms.test.ts`: 18 → 30 test; nhóm "analyze: nhãn có dấu phẩy, từ lẻ cạnh cụm, 'đã gặp' của luật cụm (SK-149)": nhãn "A, B" ra hai ứng viên; một từ không đếm hai lần; nhãn ba từ không tách; "Shooting star" không sinh `shooting` riêng; `shooting` in đậm hoặc nhãn một từ vẫn đếm; nhãn cùng cụm in đậm/từ vựng gộp một; cụm nguyên nhãn trong `nonConceptPhrases` bị bỏ; "More continents" vẫn → continents; cụm có một từ chỉ gặp ở `feedback` vẫn tính; cụm mọi từ gặp ở Đọc vẫn bỏ; từ in đậm ở Quiz bài trước là đã dạy; từ lẻ chỉ gặp ở feedback vẫn "đã gặp"). `npx tsc --noEmit` sạch.
- `validate --min-app-version 0.4.0 --key-points` toàn bản chép HEAD: trước **0 lỗi · 823 cảnh báo** → sau **0 lỗi · 823 cảnh báo**; `rubric_term_ceiling` 50 → 50; số theo từng mã không đổi (diff đếm mã trống); miễn `>`: 0 chỗ in ra cả hai bản.
- README `tools/content-cli/README.md` mục `terms`: thêm luật nhãn có dấu phẩy, nhãn bị cắt đuôi, "đã dạy" của luật cụm, và cách ghi cụm vào `non-concept-words-en.txt`.
- Chưa commit (tester review + commit). Không chạy `tts`, `build`, `ids`; không ghi vào `content/`.

### dev 09/12 (shooting star)
Dòng `shooting star` đã thêm vào `tools/content-cli/data/non-concept-words-en.txt` (cuối file, một dòng). `terms content/discoverer/he-mat-troi`: bài 07 **4 → 3** (comet, meteorite, crater; `shooting` xuống "từ lạ khác"); `terms` ba nhóm (Explorer, Discoverer, Scientist, đo cùng cây làm việc có SK-147/SK-148 đã sửa) **không bài nào khác đổi** do dòng này (Discoverer vượt trần 17 → 16 trong lượt đo này, chỉ vì bài 07). Chưa commit (tester commit SK-149). Kết quả: `.../scratchpad/sk147-149/post/terms-group-*.before-sstar.txt` / `.after-sstar.txt`.

### tester 09/12
**Chưa đạt, chưa commit.** `npm test` (content-cli, một lần): 751 test, **749 pass, 2 fail**; `tsc --noEmit` sạch. Hai test fail, cả hai trong `test/terms.test.ts` nhóm "(SK-149)":
- `'Shooting star' không sinh 'shooting' riêng: đếm một lần, dưới tên cả nhãn` (dòng ~178): mong `["shooting star"]`, thực tế `[]`.
- `nhãn cùng cụm in đậm thì gộp một ứng viên...` (dòng ~189): cùng nguyên nhân.
Nguyên nhân: dòng `shooting star` thêm vào `data/non-concept-words-en.txt` sau lượt đo 751 pass; test dùng `loadWordLists()` thật (dòng 16) nên cụm giờ bị bỏ, hai test dùng "Shooting star" làm ví dụ không còn ứng viên. → dev: đổi ví dụ trong hai test sang cụm khác không nằm trong non-concept (hoặc dùng `lists` tự dựng không có `shooting star`); ca `nonConceptPhrases` (test kế) giữ. Chạy lại `npm test`, báo tester.
Review diff: logic ba điểm đọc ổn (tách `,;·` chỉ khi nhãn <= 2 từ; `hasTaughtWord` chỉ dùng ở `isSeenCompound`; từ lẻ giữ `seen.has`). Chưa chạy lại ca thật HEAD vì test chưa xanh.

### dev 09/12 (sửa test sau tester)
Sửa `tools/content-cli/test/terms.test.ts` (chỉ file này, không đổi `src/`): nhóm "(SK-149)" dùng `isolated = { ...lists, nonConceptPhrases: new Set() }` cho `one()` nên hai test "Shooting star" không còn phụ thuộc mục cụm trong `data/non-concept-words-en.txt`; test `nonConceptPhrases` giữ nguyên (tự dựng set riêng). `npm test` trọn một lần: 751 test, **751 pass, 0 fail**; `tsc --noEmit` sạch. Chưa commit (tester commit).

### tester 09/12 (vòng 2)
**Đạt.** Diff `test/terms.test.ts`: nhóm "(SK-149)" dùng `isolated = {...lists, nonConceptPhrases: new Set()}`, vẫn giữ ý (từ lẻ cạnh cụm không đếm thêm; gộp với cụm in đậm; ca `nonConceptPhrases` giữ); `src/` không đổi so vòng 1. `npm test` content-cli một lần: **751 pass, 0 fail** (trước SK-149: 739); `tsc --noEmit` sạch. Ca thật trên bản chép HEAD bằng code hiện tại: `he-mat-troi/01` ứng viên `sunrise`, `sunset`, `sphere`, `halves`, `midday` (không còn `sunrise, sunset`); `he-mat-troi/07` K14 = 3 (comet, meteorite, crater; `shooting` xuống từ lạ khác); `da-va-dat/14` vẫn "cụm từ đã gặp, không tính: earthquake waves". `git status --short tools/content-cli`: đúng 5 file SK-149. Số `validate` (0 lỗi, rubric_term_ceiling 50 -> 50) lấy từ đo của dev, không chạy lại. Tiêu chí còn để pm: bảng bài đổi K14 (nhận từng dòng), số "trước" của SK-147/SK-148. Commit một lần, 6 đường dẫn.
