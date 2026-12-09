# SK-150 · Máy đếm K14: thuật ngữ dùng không in đậm, gốc từ khác hậu tố, `tail`

Trạng thái: done (09/12, commit `87e3a7b`; pm nghiệm thu) · Ngày: 2026-12-09 · Phụ trách: dev · Tester: tester
Nguồn: SK-147 Quyết định đã ghi (đính chính 09/12: `amphibian`, `reptile` bài 02 máy không đếm vì không in đậm); SK-148 Quyết định (pm sau dev pha A: `migration` cạnh `migrate`, `drifters` cạnh `drift` cùng gốc mà máy tách); SK-149 Quyết định (`tail kitten`; `tail` có thể thiếu ở `common-words-en.txt`); `docs/progress-2026-12-09.md` mục "Nợ mới" lô 6; `docs/learning-philosophy.md` mục 6 (định nghĩa "thuật ngữ mới", luật đếm 1.1); SK-128, SK-141, SK-145, SK-149 (bản `terms` hiện hành).

## Mục tiêu
pm và tester không phải đếm tay K14 nữa: `content-cli terms` thấy thuật ngữ mới dùng không in đậm, gộp từ cùng gốc khác hậu tố, không đếm từ Starters/Movers như `tail`; số "trước" của lô 7 (SK-151, SK-152) đo bằng bản máy này.

## Phạm vi
1. **(a) Thuật ngữ dùng không in đậm** (`tools/content-cli/src/terms/`). Rubric tính thuật ngữ mới ở **mọi chữ bé đọc hay nghe**, in đậm hay không; máy hiện chỉ gom từ in đậm, khối từ vựng, nhãn ô/thẻ. Định nghĩa đề xuất (hẹp, ít nhiễu; dev được đề xuất khác, ghi Thảo luận trước khi làm nếu khác nhiều): một từ/cụm trong chữ EN bé đọc hay nghe của bài là ứng viên K14 khi đủ cả ba:
   - (i) nó là **thuật ngữ ở chỗ khác trong kho**: in đậm hoặc là `term` của khối từ vựng ở bất kỳ bài nào, ba nhóm (bài lưu kho có tính không: dev đề xuất);
   - (ii) không thuộc Starters/Movers, `common-words-en.txt`, `non-concept-words-en.txt`;
   - (iii) chưa gặp ở bài trước trong nhóm theo thứ tự học (luật "đã gặp" của từ lẻ hiện hành, không đổi).
   Trường tính: dev liệt kê theo cấu trúc dữ liệu (đoạn/ô Học, ví dụ, Chơi, Khởi động, Quiz kể cả lựa chọn sai, gợi ý, giải thích, `feedback`, Câu hỏi mở, Thí nghiệm, thẻ thưởng…); không tính dòng `>`, `alt`, `brief`, ghi chú. Báo cáo đánh dấu nguồn `(không in đậm)`. Một từ vừa in đậm vừa không in đậm trong bài đếm một lần.
2. **(b) Gốc từ khác hậu tố:** `migration`/`migrate`, `drifters`/`drift` gộp một (luật 1.1 "cùng gốc tính một"). Dev chọn cách (luật hậu tố -ation/-ion/-er/-ers…, hoặc bảng gộp nhỏ có lý do), **không gộp nhầm**: nêu ≥ 3 ca âm có test (ví dụ `plant`/`planet`, `observe`/`observatory` nếu có, `cell`/`cellar`).
3. **(c) `tail` và từ Starters/Movers thiếu:** kiểm `tail` có trong nguồn Starters/Movers mà `common-words-en.txt` lấy không; có thì thêm. Soát nhanh từ bộ phận cơ thể con vật cùng kiểu (wing, fur, beak…) có trong nguồn mà file thiếu: liệt kê ở Thảo luận, chỉ thêm những từ có trong nguồn. Kỳ vọng: `scientist/di-truyen-va-thich-nghi/01` 5 → 4.
4. **Đo toàn kho trước → sau** trên bản chép `git archive HEAD content tools/content-cli/data` (content-editor đang sửa `content/` cho SK-147, SK-151, SK-152): mọi bài đổi K14, mỗi dòng bài, từ thêm/bớt, nguyên nhân (a/b/c); số bài vượt trần theo nhóm trước → sau. (a) có thể làm nhiều bài đã viết lại tăng K14: liệt kê đủ, không sửa `content/`, pm quyết.
5. Test đơn vị (a), (b), (c) có ca âm; `npm test` content-cli trọn một lần (thiếu swap thì theo nhóm, ghi rõ); `tsc --noEmit` sạch; README mục `terms`.
6. **Số "trước" của lô 7** đo trên bản chép HEAD bằng bản máy mới, ghi vào Thảo luận SK-151 và SK-152 mục `### dev số trước (HEAD e23590c)` (như SK-147, SK-148): `validate --min-app-version 0.4.0 --key-points` của chủ đề (theo mã, theo bài, chỗ miễn), `terms` từng bài, ký tự từng đoạn (script `para.ts` của SK-147 ở scratchpad nếu còn, không thì viết lại), bảng ghép ý chính; bản lưu `terms` ba nhóm để pha A so "bài ngoài lô đổi K14".

## Ngoài phạm vi
- Sửa `content/`. K14 tiếng Việt. `LEARNING_ORDER` vào `syllabus.json`; chuyển `rubric_*` sang error (nợ SK-128). Đổi luật "đã gặp" của từ lẻ.
- `tts`, `build`, `ids`. Không đụng `apps/ios/build/device` (phiên chính đang build bản máy thật đầu lượt).

## Tiêu chí nghiệm thu
- [x] (a) Ca thật HEAD: `scientist/da-dang-su-song/02` liệt kê `reptile` (không in đậm), hoặc nêu lý do máy coi là đã gặp. Test: từ là từ vựng ở bài khác dùng không in đậm → đếm; từ thường → không; từ đã gặp → không; in đậm + không in đậm cùng bài → một.
- [x] (b) Ca thật HEAD: `discoverer/dai-duong/06` không còn `migration` riêng cạnh `migrate`; `dai-duong/08` không còn `drifters` riêng cạnh `drift`; ≥ 3 ca âm không gộp, có test.
- [x] (c) `tail` xử theo nguồn; `scientist/di-truyen-va-thich-nghi/01` 5 → 4 hoặc lý do.
- [x] Không làm yếu đếm cũ: ca thật của SK-145/SK-149 (`rain shadow` vẫn đếm, `earthquake waves` vẫn bỏ, `he-mat-troi/07` = 3) giữ.
- [x] Bảng mọi bài đổi K14 (ba nhóm) ở Thảo luận; pm nhận từng dòng hoặc theo nhóm nguyên nhân trước khi đóng. (pm nhận 09/12 theo nhóm nguyên nhân, Quyết định đã ghi.)
- [x] `npm test` pass (số test trước → sau), `tsc` sạch; `validate` toàn bản chép HEAD 0 lỗi, `rubric_term_ceiling` trước → sau.
- [x] Số "trước" SK-151, SK-152 ghi vào hai ticket.
- [x] Tester review diff, chạy lại `npm test` một lần, commit một lần bằng `git commit -- <đường dẫn>` (không simulator), message có `SK-150`, dòng cuối `Co-Authored-By: Claude Fable 5.2 <noreply@anthropic.com>`.

## Phụ thuộc
- Chạy trước pha A của SK-151, SK-152 (số trước và sau đo cùng một bản máy). Content-editor soạn song song (không cần số này để soạn).

## Quyết định đã ghi
- (pm 09/12) (a) đếm vào số K14 (không chỉ liệt kê riêng). Lý do: rubric định nghĩa thuật ngữ mới gồm cả chữ không in đậm; máy đếm thiếu làm pm và tester phải đếm tay (lô 6 sót `amphibian`, `reptile` tới vòng 4). Giới hạn ở "thuật ngữ ở chỗ khác trong kho" để không đếm mọi từ lạ.
- (pm 09/12, sau dev) **(a) nhận phạm vi mặc định `topic`** (thay "cả kho" của đề xuất). Lý do: dev đo `all` cho `rubric_term_ceiling` 43 → 139, `group` 20–39 bài vượt mỗi nhóm, phần lớn là từ thường in đậm ở đâu đó (`air`, `light`, `mud`, `shell`, `breathe`); dùng làm trần sẽ không ai đọc nổi. `topic` bắt đúng ca "từ chủ đề dạy mà bài dùng trước chỗ in đậm". **Bù cho ca nhóm dưới** (`reptile` kiểu lô 6): từ lô 7, dev pha A chạy thêm `terms --unbold group` cho chủ đề của lô và in **phần chênh** so với `topic`; pm/tester đọc danh sách đó thay cho đếm tay, quyết từng từ (khái niệm mới → tính và sửa; từ thường/tên vật cụ thể → nhận mức bài).
- (pm 09/12) Đính chính ghi chú lô 6: `reptile` ở `scientist/da-dang-su-song/02` là "đã gặp" theo luật từ lẻ hiện hành (chữ có ở `vong-doi-va-sinh-san/01`, `/03`), không phải máy sót; quyết định vòng 4 của SK-147 (dạy `amphibian`, bỏ `blowhole`) vẫn đúng vì K8 ý 1.
- (pm 09/12) **Nhận bảng 40 bài đổi K14 theo nhóm nguyên nhân:** (b) 5 bài và (c) 1 bài là sửa đếm đúng; (a) 34 bài là đo đúng luật mới. 10 bài mới vượt trần do (a) (`goi-ten/03`, `noi-song-tren-trai-dat/02`, `thoi-tiet/01`, `be-mat/01`, `khung-long/02`, `khung-long/03`, `da-va-dat/01`, `da-va-dat/02`, `bao-ve-thien-nhien/01`, `he-mat-troi-va-trong-luc/04`): **không sửa bài đã đóng trong lượt này**; ghi nợ ở `autopilot.md` A5 để xem lại khi rà sót cuối GĐ 2 (Explorer theo đợt soi Explorer). Tên vật cụ thể có ảnh (`sandstone`, `slate`, `chalk`, `kelp`) theo luật nhận mức bài; `skeleton`, `predator`, `inland` xem lại khi tới lượt.
- (pm 09/12) **(b) nhận bảng tay `same-root-en.txt` 21 dòng** (không luật hậu tố: 121 cặp, quá nửa sai). Giữ `pollinate/pollination/pollinator` và `evolve/evolution`: luật 1.1 "từ cùng gốc tính một"; bé đã học gốc thì đoán được dạng kia.
- (pm 09/12) **(c) chỉ thêm `tail`.** Không thêm từ khác khi repo không có danh sách nguồn Starters/Movers; `fur`, `wings`, `gills`… còn là từ khái niệm ở bài Explorer/Discoverer.

## Câu hỏi còn mở

## Thảo luận


### dev 09/12
(dev, `content-cli` sau SK-150; chưa commit, chờ tester. `content/` không đụng, không `build`/`tts`/`ids`. Mọi số đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/head/`; "trước" = `tools/content-cli` ở HEAD `e23590c` (chép ở `.../old/`), "sau" = cây làm việc. Kết quả: `.../before/`, `.../s1/` (chỉ c), `.../s2/` (c+b), `.../s3/` (c+b+a, bản cuối); bảng so `.../combo.txt` (script `.../combo.mjs`); số lẻ từng bước dùng để gán nguyên nhân. Mọi đường dẫn đầy đủ bắt đầu `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk150-152/`. Chạy lại từ `tools/content-cli`: `node src/cli.ts terms <bản chép>/content/<nhóm> --content-root <bản chép>/content [--unbold off|topic|group|all] [--json]`; `validate <bản chép>/content --content-root <bản chép>/content --rules <bản chép>/content/rules.json --min-app-version 0.4.0 --key-points`; script chạy cả hai: `.../run.sh <thư mục content-cli> <thư mục ra>`.)

**Làm gì, file nào.**
- (a) `src/terms/lexicon.ts` (mới): tập thuật ngữ "ở bài khác" (in đậm + `term.en` ở Từ vựng; bỏ cụm toàn từ thường; tối đa 4 từ; bài lưu kho không góp), phạm vi `--unbold off|topic|group|all`. `src/terms/analyze.ts`: `addUnboldTerms` quét mọi chữ EN bé đọc/nghe (`textItems`: Học/Đọc, ví dụ, Chơi, Khởi động, Quiz kể cả lựa chọn sai, gợi ý, giải thích, `feedback`, Câu hỏi mở, Thí nghiệm, Thưởng, Từ vựng; không `>`, `alt`, `brief`), cụm dài nhất thắng, thêm vào cùng bảng với in đậm nên in đậm + không in đậm cùng bài = một (nguồn bold). Ứng viên mới đi qua đúng luật cũ: đã gặp → `đã gặp`, cụm toàn từ đã dạy → `cụm từ đã gặp`, tên riêng viết hoa giữa câu → không tính. `collect.ts`: nguồn `plain`, `tier` của từ vựng. `report.ts`: in "(không in đậm)". `command.ts`, `context.ts` (validate), `cli.ts`: cờ `--unbold` (mặc định `topic`); `readGroups` đọc ba nhóm một lần (validate không parse đôi: toàn `content/` 3,1–3,3 s trước và sau).
- (b) `data/same-root-en.txt` (mới, 21 dòng) + `words.ts`: `stemOf/phraseKeys` nhận `alias`; `SeenText(alias)`, `trimCommon`, `isProperPhrase`, danh sách từ thường đều tra qua alias (`drifters` → khoá của `drift`, từ không phải tên khái niệm).
- (c) `data/common-words-en.txt`: thêm `tail` (cạnh `spider`).
- `README.md` mục `terms` (định nghĩa, cờ, bảng gốc, nguồn ba danh sách); `test/terms.test.ts` +20 ca (xem dưới).

**Định nghĩa (a) cuối cùng, khác đề xuất ở một điểm: phạm vi "bài khác" mặc định là CÙNG CHỦ ĐỀ, không phải cả kho.** Lý do (đo trên HEAD, K14 máy đổi so với bản SK-149 + b + c; "vượt trần" = số bài vượt, trước đó Explorer 20 · Discoverer 13 · Scientist 10 sau (b)(c)):
| `--unbold` | Explorer | Discoverer | Scientist | ghi chú |
| --- | --- | --- | --- | --- |
| off | 0 bài đổi, 20 | 3 đổi, 13 | 3 đổi, 10 | = SK-149 + (b)(c) |
| **topic (mặc định)** | 14 đổi, 20 → 23 | 16 đổi, 13 → 19 | 4 đổi, 10 → 11 | từ chính chủ đề dạy mà bài dùng trước chỗ in đậm |
| group | 25 đổi, 20 → 28 | 44 đổi, 13 → 39 | 20 đổi, 10 → 20 | |
| all (đề xuất gốc) | 47 đổi, 20 → 35 | 64 đổi, 13 → 54 | 62 đổi, 10 → 50 | `rubric_term_ceiling` 43 → 139 |
Với `all`, mọi từ in đậm ở đâu đó trong kho (`air`, `light`, `mud`, `shell`, `breathe`, `hatch`, `compare`, `stem`, `distance`, `journey`) thành ứng viên ở mọi bài dùng chúng không in đậm; 188 từ thêm ở `group`, phần lớn là từ thường mà `common-words-en.txt` cố ý để trống ("nghi ngờ thì đừng thêm"). Đã thử thêm hai bộ lọc (chỉ lấy `tier: core`; chỉ nhóm hiện tại và nhóm nhỏ hơn): không giảm đáng kể (core 54/45 bài vượt ở Discoverer/Scientist). Phạm vi `topic` giữ đúng ca của ticket (xem dưới) và ít nhiễu nhất; `group`, `all` vẫn chạy được bằng cờ để pm soi. Nhược điểm của `topic`: thuật ngữ in đậm ở Explorer rồi dùng không in đậm ở Scientist, mà Scientist không in đậm nó ở đâu, không bị bắt (vd `reptile` ở `scientist/da-dang-su-song/02`, xem dưới). **pm quyết:** giữ `topic` làm mặc định, hay `group`.

**Ca thật HEAD theo tiêu chí.**
- (a) `scientist/da-dang-su-song/02`: `amphibians` hôm nay in đậm (đếm, bold+vocab); `reptile` **không** là ứng viên vì (1) không in đậm/từ vựng ở chỗ nào của nhóm Scientist, chỉ ở Explorer, Discoverer (`topic`, `group` không lấy), và (2) kể cả `--unbold all` thì máy xếp vào `đã gặp ở bài trước` (chữ `reptile` đã có ở `vong-doi-va-sinh-san/01`, `/03`, học trước chủ đề #8), đúng luật "đã học". Ca thật của (a) ở `topic`: `khung-long/02` +`skeleton`, `da-va-dat/02` +`sandstone, slate, chalk`, `bao-ve-thien-nhien/01` +`kelp, predator`, `khi-hau/03` +`inland` (bảng dưới). Test cho từng nhánh: từ vựng ở bài khác dùng không in đậm → đếm; từ thường (`water`) → không; từ đã gặp → không; in đậm + không in đậm cùng bài → một; từ trong cụm in đậm (`giant` trong `red giant`) → không; `rain shadow` không tách thành `rain`; tên riêng → không; dòng `>` → không; không có tập `known` (mặc định của hàm, `--unbold off`) → không tìm; phạm vi `topic/group/all/off` đúng.
- (b) `discoverer/dai-duong/06`: 4 → 3 (`migrate` gộp vào `migration`, còn một thuật ngữ); `dai-duong/08`: 4 → 3 (`drifters` gộp vào `drift`, vốn là từ không phải khái niệm nên biến mất). Cách chọn: **bảng soạn tay `same-root-en.txt`, không phải luật hậu tố.** Lý do: đo trên 3 nhóm, luật -er/-ers/-or/-ion/-ation tạo 121 cặp, quá nửa là sai (layer/lay, flower/flow, mother/moth, corner/corn, tuber/tub, shower/show, ruler/rule, station/stat, sweater/sweat, pitcher/pitch, rubber/rub, finer/fin, …; liệt kê ở `.../tmp/pairs.txt`); sai âm thầm làm thuật ngữ biến mất, nên chỉ nhận cặp một khái niệm. Ca âm có test (15 cặp): plant/planet, cell/cellar, layer/lay, flower/flow, mother/moth, corner/corn, tuber/tub, shower/show, ruler/rule, station/state, sweater/sweat, pitcher/pitch, observatory/observe, meteor/meteorite, water/wat; thêm test file không có từ ở hai dòng, `layer` in đậm vẫn tính dù `lay` là từ thường. Dòng đã thêm (cả hai dạng đều có trong bài ở kho, đo bằng tần số): migrate/migration, drift/drifter, pollinate/pollination/pollinator, erupt/eruption, vibrate/vibration, survive/survivor, germinate/germination, extinct/extinction, reflect/reflection, protect/protection, discover/discoverer, hunt/hunter, farm/farmer, swim/swimmer, dig/digger, breed/breeder, burrow/burrower, adapt/adaptation, evolve/evolution, explode/explosion, vary/variation. **pm xem lại:** `pollination`/`pollinator` (bài ong bướm), `evolve`/`evolution` (Scientist 06) có thể bé thấy là hai ý; bỏ dòng nào thì xoá một dòng, không đổi code. Hậu quả phụ: ba bài ngoài `dai-duong` cũng đổi (bảng).
- (c) `tail`: repo **không có** bản danh sách Starters/Movers (header `common-words-en.txt` ghi rõ danh sách tự soạn A1–A2, không chép từ Cambridge; không có file nguồn nào khác, `syllabus-progression.md` chỉ nhắc tên cấp). Tôi không có cách kiểm nguồn, không gửi gì ra mạng, nên chỉ thêm `tail` (từ A1–A2 chắc chắn, cạnh `spider`). `scientist/di-truyen-va-thich-nghi/01`: **5 → 4** (`tail kitten` mất, còn inherit, litter, variation, chin kitten). Soát bộ phận cơ thể con vật: `wing, fur, beak, feather(s), claw, paw, fin, gill, shell, tusk, scale` **không** thêm (không kiểm được nguồn; `fur, wings, feathers, scales, fins, gills` còn là từ khái niệm của bài Explorer/Discoverer *Gọi tên và nhóm động vật*, *Khủng long*: thêm vào làm chúng biến mất khỏi đếm). Test: `wing, fur, beak, feather, claw, gill, fin` vẫn không là từ thường. Muốn thêm từ Starters/Movers thật: **pm đưa danh sách nguồn** (hoặc nhận danh sách tự soạn), dev thêm một lượt.
- Không làm yếu đếm cũ: `discoverer/he-mat-troi/07` = 3 (comet, meteorite, crater); `rain shadow` vẫn đếm ở `scientist/khi-hau-tren-trai-dat/05` (arid, rain shadow, polar desert); `earthquake waves` vẫn ở `cụm từ đã gặp` (`be-mat-trai-dat/05`); mọi test cũ của SK-128/141/145/149 xanh không sửa.

**Bài đổi K14 trên toàn kho (HEAD e23590c; [a] thêm từ không in đậm, [b] gộp gốc, [c] từ thường; `+` thêm, `-` bớt; phạm vi `topic`):** 40 bài (a 34, b 5, c 1); ba nhóm tính cả bài lô 7 (`nuoc-doi-dang/01` +`water vapour`).
### explorer: 14 bài đổi K14 (a 14, b 0, c 0); vượt trần 20 → 23
| Bài | K14 | Đổi (a thêm từ không in đậm · b gộp gốc · c từ thường) |
| --- | --- | --- |
| explorer goi-ten-va-nhom-dong-vat/01-con-vat-nuoi-trong-nha | 3→5 (trần 2) | [a] +wings +fins |
| explorer goi-ten-va-nhom-dong-vat/02-dong-vat-co-vu | 4→5 (trần 2) | [a] +scales |
| explorer goi-ten-va-nhom-dong-vat/03-chim-va-bo-sat | 2→3 (trần 2; mới vượt) | [a] +shell |
| explorer goi-ten-va-nhom-dong-vat/06-con-vat-an-gi | 4→5 (trần 2) | [a] +insects |
| explorer sinh-vat-song-o-dau/01-vat-song-hay-khong-song | 1→2 (trần 2) | [a] +plastic |
| explorer sinh-vat-song-o-dau/05-noi-song-cua-cay | 1→2 (trần 2) | [a] +moss |
| explorer noi-song-tren-trai-dat/01-bac-cuc | 4→5 (trần 2) | [a] +seals |
| explorer noi-song-tren-trai-dat/02-nam-cuc | 2→3 (trần 2; mới vượt) | [a] +whales |
| explorer noi-song-tren-trai-dat/03-rung-mua-nhiet-doi | 5→6 (trần 2) | [a] +ocean |
| explorer noi-song-tren-trai-dat/04-rung-ngap-man-va-dam-lay | 3→4 (trần 2) | [a] +desert |
| explorer thoi-tiet-va-cac-mua/01-thoi-tiet-hom-nay | 2→5 (trần 2; mới vượt) | [a] +clothes +puddles +scarf |
| explorer thoi-tiet-va-cac-mua/02-mua-xuan-va-mua-he | 3→4 (trần 2) | [a] +autumn |
| explorer co-the-cua-em/04-nam-giac-quan-cua-em | 1→2 (trần 2) | [a] +sour |
| explorer nui-song-va-bien/01-dat-lien-va-bien | 0→2 (trần 2) | [a] +plains +steep |

### discoverer: 19 bài đổi K14 (a 16, b 3, c 0); vượt trần 16 → 19
| Bài | K14 | Đổi (a thêm từ không in đậm · b gộp gốc · c từ thường) |
| --- | --- | --- |
| discoverer be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat | 3→5 (trần 3; mới vượt) | [a] +salty +rocks |
| discoverer be-mat-trai-dat/02-cac-chau-luc-va-dai-duong | 2→3 (trần 3) | [a] +waves |
| discoverer khung-long/02-khung-long-la-gi | 3→4 (trần 3; mới vượt) | [a] +skeleton |
| discoverer khung-long/03-hoa-thach-ke-chuyen-khung-long | 3→5 (trần 3; mới vượt) | [a] +nest +hatch |
| discoverer nao-bo-va-giac-quan/01-nao-dieu-khien-co-the | 2→3 (trần 3) | [a] +senses |
| discoverer da-va-dat/01-lam-quen-voi-da | 3→4 (trần 3; mới vượt) | [a] +marbles |
| discoverer da-va-dat/02-nhin-ky-cac-loai-da | 3→6 (trần 3; mới vượt) | [a] +sandstone +slate +chalk |
| discoverer da-va-dat/03-da-nao-cung-hon | 2→3 (trần 3) | [a] +metal |
| discoverer da-va-dat/04-da-sinh-ra-the-nao | 1→2 (trần 3) | [a] +clay |
| discoverer da-va-dat/05-da-nao-tham-nuoc | 2→3 (trần 3) | [a] +results |
| discoverer he-mat-troi/02-trai-dat-quay-quanh-mat-troi-mot-nam | 1→2 (trần 3) | [a] +planets |
| discoverer he-mat-troi/05-cac-hanh-tinh-da | 0→1 (trần 3) | [a] +jupiter |
| discoverer dai-duong/06-ca-voi-va-rua-bien-di-xa | 4→3 (trần 3; hết vượt) | [b] -migrate |
| discoverer dai-duong/08-sinh-vat-phu-du | 4→3 (trần 3; hết vượt) | [b] -drifters |
| discoverer nuoc-doi-dang/01-the-ran-long-va-khi | 0→1 (trần 3) | [a] +water vapour |
| discoverer cay-song-the-nao/01-re-hut-nuoc | 4→6 (trần 3) | [a] +stem +petals |
| discoverer cay-song-the-nao/06-ong-buom-giup-hoa | 4→3 (trần 3; hết vượt) | [b] -pollinator |
| discoverer am-thanh-quanh-ta/01-am-thanh-sinh-ra-tu-rung-dong | 4→6 (trần 3) | [a] +howls +clicking |
| discoverer bao-ve-thien-nhien/01-luoi-thuc-an | 3→5 (trần 3; mới vượt) | [a] +kelp +predator |

### scientist: 7 bài đổi K14 (a 4, b 2, c 1); vượt trần 11 → 11
| Bài | K14 | Đổi (a thêm từ không in đậm · b gộp gốc · c từ thường) |
| --- | --- | --- |
| scientist he-mat-troi-va-trong-luc/04-vi-sao-co-mua | 4→5 (trần 4; mới vượt) | [a] +distance |
| scientist cac-vi-sao-va-vu-tru/01-sao-sinh-ra-va-chet-di | 3→4 (trần 4) | [a] +lava |
| scientist cac-vi-sao-va-vu-tru/02-sao-co-nhieu-mau | 2→3 (trần 4) | [a] +dim |
| scientist khi-hau-tren-trai-dat/03-cac-doi-khi-hau | 5→6 (trần 4) | [a] +inland |
| scientist di-truyen-va-thich-nghi/01-con-giong-bo-me | 5→4 (trần 4; hết vượt) | [c] -tail kitten |
| scientist di-truyen-va-thich-nghi/06-thich-nghi-tot-thi-song-sot | 4→3 (trần 4) | [b] -evolution |
| scientist vong-doi-va-sinh-san/06-hat-ngu-cho-nay-mam | 4→3 (trần 4) | [b] -germinates |

**Bài vượt trần theo nhóm, trước → sau (HEAD):** Explorer 20 → 23 · Discoverer 16 → 19 · Scientist 11 → 11 (c −1: `di-truyen/01`; a +1: `he-mat-troi-va-trong-luc/04`). Mới vượt (a): `goi-ten/03`, `noi-song-tren-trai-dat/02`, `thoi-tiet/01`, `be-mat/01`, `khung-long/02`, `khung-long/03`, `da-va-dat/01`, `da-va-dat/02`, `bao-ve-thien-nhien/01` (Discoverer), `he-mat-troi-va-trong-luc/04`; hết vượt: `dai-duong/06`, `dai-duong/08`, `cay-song/06`, `di-truyen/01`. **Bài đã viết lại ở lô 1–6 bị (a) tăng K14:** `scientist/he-mat-troi-va-trong-luc/04` (+distance), `cac-vi-sao/01, 02` (+lava, +dim), `khi-hau/03` (+inland), `discoverer/khung-long/02, 03`, `da-va-dat/01–05`, `he-mat-troi/02, 05`, `be-mat/01, 02`, `nao-bo/01` (bài chưa qua pha K14 của lô 7 cũng vậy). Liệt kê đủ như ticket đòi; không sửa `content/`, pm quyết nhận từng dòng hoặc theo nhóm nguyên nhân. Chủ đề lô 6 (`da-dang-su-song`, `dai-duong`) chỉ đổi do (b) ở `dai-duong/06, 08`.

**`validate --min-app-version 0.4.0 --key-points` toàn bản chép HEAD:** 0 lỗi (exit 0), cả trước lẫn sau. `rubric_term_ceiling`: **47 → 53** (c −1, b −3, a +10; khớp 40 bài đổi: 14 + 19 + 7 trừ các bài đổi không đổi trạng thái vượt). Tổng cảnh báo 776 sau.

**Test.** `npm test` (một lần, bản chép HEAD `tools/content-cli` + `packages` + `content` + `docs`, không có `.git` nên 1 ca môi trường): trước 751 ca, 743 pass, 1 fail (`git bỏ qua .env…`: bản chép không phải kho git), 7 skipped; **sau (cây làm việc thật): 771 ca, 771 pass, 0 fail, 0 skipped**; +20 ca ở `test/terms.test.ts` (50 ca của file; 30 trước): 11 ca (a) (gồm 1 ca báo cáo "không in đậm"), 1 ca phạm vi lexicon, 6 ca (b) gồm ca âm, 2 ca (c); thêm trong ca CLI cũ: `--unbold nope` exit 2, bốn phạm vi chạy. Lần chạy đầu có `validate cả thư mục content/ … dưới 5 giây (D5)` 5,4 s khi chạy song song vì `validate` parse ba nhóm hai lần; đã sửa (`readGroups` dùng chung), chạy lại xanh; D5 đứng một mình 3,1–3,3 s. `npx tsc --noEmit`: sạch. Không có lint riêng cho content-cli.

**Chờ tester:** đọc diff (`analyze.ts` `addUnboldTerms`, `lexicon.ts`, `words.ts` alias), `npm test` một lần, commit `git commit -- tools/content-cli docs/backlog/SK-150-… docs/backlog/SK-151-… docs/backlog/SK-152-…` (file mới: `tools/content-cli/src/terms/lexicon.ts`, `tools/content-cli/data/same-root-en.txt`). Số "trước" lô 7 đã ghi ở SK-151, SK-152 mục `### dev số trước (HEAD e23590c)`.

### tester 09/12
Đạt. Review diff (`lexicon.ts`, `same-root-en.txt`, `words.ts` alias, `analyze.ts` addUnboldTerms, collect/report/context/cli): mặc định `topic` có test từng nhánh (off/topic/group/all, `--unbold nope` exit 2); bảng tay 21 dòng, 15 ca âm có test (plant/planet, cell/cellar, layer/lay, flower/flow...); (c) chỉ thêm `tail`; đếm cũ không bị yếu đi. `non-concept-words-en.txt` không đổi.
- `npx tsc --noEmit`: sạch. `npm test`: swap trống ~1,1 GB nên chạy theo hai nhóm, mỗi nhóm một lần: `terms.test.ts` 50/50 pass; 20 file còn lại 721/721 pass; tổng 771 pass, 0 fail, 0 skipped (khớp số dev).
- Ca thật trên bản chép HEAD, code hiện tại: `dai-duong/06` K14 = 3 (migration, humpback whales, air breathers; không còn `migrate` riêng); `dai-duong/08` = 3 (plankton, food chain, krill; không còn `drifters`); `di-truyen-va-thich-nghi/01` = 4 (không còn `tail kitten`); `he-mat-troi/07` = 3; `khi-hau/05` vẫn đếm `rain shadow`; `earthquake waves` (`da-va-dat/14`) vẫn "cụm từ đã gặp". `reptile` ở `da-dang-su-song/02`: không phải ứng viên theo `topic` (pm đã đính chính là "đã gặp").
- Không kiểm lại: bảng 40 bài đổi K14 và `validate` 0 lỗi toàn kho (nhận số dev; tester chỉ spot-check 6 ca trên). Số "trước" trong SK-151/SK-152 do dev ghi, không nằm trong commit này.
