# SK-145 · Máy đếm K14: cụm nhiều từ mà từ nào cũng đã gặp thì không tính thuật ngữ mới

Trạng thái: **done `7e917fc`** (08/12, tester đạt; npm test 735 → 739; 12 bài đổi K14, 14 cụm pm nhận; nợ: nhãn có dấu phẩy, `shooting` cạnh `shooting star`) · Ngày: 2026-12-08 · Phụ trách: dev · Tester: tester
Nguồn: SK-140 Quyết định đã ghi (`da-va-dat/14` `earthquake waves`, máy 4 / thật 3, pm nhận ở mức bài, ghi nợ dev); SK-125 mục "Nợ mới" lô 4; `docs/progress-2026-12-08.md` lô 4 "Nợ mới"; SK-128 (`content-cli terms`), SK-141 (bản máy đếm hiện hành).

## Mục tiêu
Pm khỏi phải nhận tay từng cụm như `earthquake waves`: `content-cli terms` không đếm một cụm nhiều từ là thuật ngữ mới khi mọi từ trong cụm bé đã gặp và cụm không phải là từ được dạy, để số K14 "trước" và "sau" của lô 5 (SK-143, SK-144) đo bằng bản máy đáng tin hơn.

## Phạm vi
1. Trong `tools/content-cli/src/terms/` (`words.ts` và chỗ gom ứng viên): một ứng viên **nhiều từ** (≥ 2 từ) **không tính K14** khi đủ cả hai điều:
   - (a) mỗi từ trong cụm (so theo gốc như luật hiện hành) là từ thường (`common-words-en.txt`, `non-concept-words-en.txt`) hoặc **đã gặp** ở bài trước trong nhóm theo thứ tự học (cùng nguồn "đã gặp" mà `terms` đang dùng);
   - (b) cụm **không** là khối `## Từ vựng` và **không** in đậm `**…**` ở bài đang xét. Cụm được dạy (ví dụ `rain shadow`, `climate zone`, `warm current` nếu là từ vựng/in đậm) vẫn tính dù từng từ đều quen.
2. Báo cáo `terms` ghi rõ cụm bị bỏ qua theo luật này (một dòng "cụm từ đã gặp, không tính: …") để người đọc thấy máy đã bỏ gì.
3. Đo toàn kho trước → sau (ba nhóm, trên bản chép `git archive HEAD` để không đụng `content/` đang sửa): liệt kê **mọi bài đổi K14**, mỗi dòng: bài, cụm, vì sao bỏ (từng từ gặp ở đâu). Kỳ vọng tối thiểu: `discoverer/da-va-dat/14` 4 → 3. Mọi chỗ khác đổi phải liệt kê để pm xét có bỏ nhầm khái niệm thật không.
4. Test đơn vị: bỏ qua `earthquake waves` khi `earthquake` đã gặp ở bài trước và `waves` là từ thường; **vẫn tính** cụm là khối từ vựng hoặc in đậm dù từng từ quen; **vẫn tính** cụm có một từ chưa gặp. `npm test` content-cli trọn một lần (thiếu swap thì theo nhóm, ghi rõ); `tsc` sạch.
5. Sau khi xong: đo **số "trước" của SK-143 (Scientist #7 `vong-doi-va-sinh-san`) và SK-144 (Discoverer #7 `he-mat-troi`) trên bản chép HEAD bằng bản máy mới** và ghi vào Thảo luận của hai ticket đó (xem mục "dev số trước" ở hai ticket).

## Ngoài phạm vi
- Sửa `content/`. K14 tiếng Việt. `LEARNING_ORDER` vào `syllabus.json`, chuyển `rubric_*` sang error (nợ SK-128 khác).
- Không chạy `tts`, `build`.

## Tiêu chí nghiệm thu
- [x] Ứng viên nhiều từ thoả (a) và (b) không tính K14; báo cáo `terms` có dòng liệt kê cụm bỏ qua. Kiểm: `node src/cli.ts terms ../../content/discoverer/da-va-dat` (bản HEAD) cho bài 14 ra 3 và dòng bỏ qua có `earthquake waves`.
- [x] Cụm là khối từ vựng hoặc in đậm vẫn tính (test đơn vị + một ca thật trong kho, ví dụ `khi-hau-tren-trai-dat/05` `rain shadow` vẫn tính).
- [x] Bảng mọi bài đổi K14 (ba nhóm, trước → sau) ở Thảo luận; pm đọc và nhận từng dòng trước khi đóng.
- [x] `npm test` pass (số test trước → sau), `tsc` sạch; `validate` toàn kho 0 lỗi (số cảnh báo `rubric_term_ceiling` trước → sau).
- [x] README/ghi chú luật `terms` thêm luật mới.
- [x] Tester review diff (không làm yếu đếm cũ: từ lẻ, cụm được dạy), chạy lại `npm test`, commit một lần (không simulator).

## Phụ thuộc
- Chạy trước pha A của SK-143, SK-144 (số "trước" và "sau" đo cùng một bản máy). Content-editor soạn song song (không cần số này để soạn).

## Quyết định đã ghi
- (pm 08/12) Luật có điều kiện (b) "không phải từ được dạy" để không bỏ nhầm khái niệm ghép thật (`rain shadow`, `climate zone`, `polar desert`): hai từ quen ghép lại vẫn có thể là một ý mới khi bài dạy nó.

- (pm 08/12, sau dev) **Nhận cả 14 cụm máy bỏ** (Discoverer 8: `earthquake waves`, `jar test`, `icy poles`, `icy peak`, `salty mud`, `bounced light`, `nature's sounds`, `bare ground`; Scientist 6: `dinosaur bones`, `bone needle`, `clay pot`, `spot kitten`, `tail kitten`, `arctic fox`). Lý do: cả 14 là nhãn thẻ/ô, không khối từ vựng, không in đậm, nghĩa ghép tự hiểu từ hai từ quen; không cụm nào là khái niệm bài dạy. `clay pot`, `spot kitten` bỏ nhờ một từ gặp lướt ở chủ đề trước: nhận, không thu hẹp "đã gặp" (thu hẹp là đổi luật đo mọi bài).
- (pm 08/12) **Hai lỗi đếm cũ dev nêu không gộp vào ticket này** (giữ phạm vi Duy giao): nhãn có dấu phẩy ("Sunrise, sunset") bị đếm thành cụm cộng từ lẻ; `shooting` đếm riêng cạnh `shooting star`. Ghi nợ máy đếm cho lượt sau; ở lô 5 pm nhận ở mức bài (`he-mat-troi/01`, `07`: máy hơn thật 1).

## Câu hỏi còn mở

## Thảo luận

### dev 08/12
(dev, đo trên bản chép `git archive HEAD content tools/content-cli/data` ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/head/`; "trước" = bản `tools/content-cli` ở HEAD (chép ở `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/old/`), "sau" = bản đã sửa, cùng `--content-root` vào bản chép, cùng `data/`. Kết quả: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/before/` và `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/after/` (`terms-<nhóm>.txt`, `.json`, `validate-all.txt`); lệnh chạy lại: `node src/cli.ts terms /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/head/content/<nhóm> --content-root /private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/head/content`. Bản so: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/diff.mjs`; lý do từng cụm: `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/why.ts` → `/private/tmp/claude-501/-Users-buiduyluu-Documents-personal-science-kids/9040e29a-ffe9-4600-9c06-323476410203/scratchpad/sk143-145/why.txt`.)

**Làm gì.** `src/terms/analyze.ts`: hàm `isSeenCompound(keys, sources, seen, lists)` + `SeenText.hasWord`; ứng viên >= 2 từ có nguồn chỉ là `label` (không `bold`, không `vocab`) mà mọi từ (cùng gốc) là từ thường, non-concept hay đã gặp ở bài trước trong nhóm thì vào `LessonTerms.compoundSeen`, không tính K14. `report.ts`: dòng `cụm từ đã gặp, không tính: …` và `compound_seen` ở `--json`. Quyết định: "được dạy" = có ở `## Từ vựng` hoặc in đậm ở chính bài đó (đúng điều (b) của pm); nhãn thẻ/ô Học KHÔNG cứu cụm (nhãn là nguồn duy nhất của cả 14 cụm bị bỏ bên dưới). Cụm đã gặp nguyên văn vẫn ở "đã gặp ở bài trước" như cũ (nhánh `seen.has` chạy trước).

**Đo toàn kho (HEAD, 3 nhóm).** Bài đổi K14: Explorer **0**, Discoverer **8**, Scientist **4** (12 bài, 14 cụm; mọi cụm là nhãn thẻ/ô, không cụm nào bold hay từ vựng). Bài vượt trần: Explorer 20 → 20, Discoverer 20 → 19, Scientist 15 → 13.
| Bài | K14 trước → sau | Cụm bỏ (nguồn) |
| --- | --- | --- |
| `discoverer/da-va-dat/14` | 4 → 3 | `earthquake waves` (nhãn) |
| `discoverer/da-va-dat/08` | 3 → 2 | `jar test` |
| `discoverer/nuoc-doi-dang/03` | 2 → 1 | `icy poles` |
| `discoverer/nuoc-doi-dang/07` | 3 → 2 | `icy peak` |
| `discoverer/cay-song-the-nao/09` | 3 → 2 | `salty mud` |
| `discoverer/anh-sang-bong-va-cau-vong/02` | 2 → 1 | `bounced light` |
| `discoverer/am-thanh-quanh-ta/01` | 5 → 4 (vẫn vượt 3) | `nature's sounds` |
| `discoverer/bao-ve-thien-nhien/04` | 5 → 4 (vẫn vượt 3) | `bare ground` |
| `scientist/lich-su-trai-dat-va-su-song/03` | 5 → 4 (hết vượt) | `dinosaur bones` |
| `scientist/lich-su-trai-dat-va-su-song/06` | 8 → 6 (vẫn vượt 4) | `bone needle`, `clay pot` |
| `scientist/di-truyen-va-thich-nghi/01` | 6 → 4 (hết vượt) | `spot kitten`, `tail kitten` |
| `scientist/di-truyen-va-thich-nghi/03` | 6 → 5 (vẫn vượt 4) | `arctic fox` |

Vì sao bỏ (từng từ gặp ở đâu; "gặp" = bất kỳ chữ EN của bài trước trong nhóm, luật cũ):
| Bài | Cụm | Từng từ |
| --- | --- | --- |
| `scientist lich-su-trai-dat-va-su-song/03-doc-lich-su-trong-lop-da.md` | dinosaur bones (label :222) | dinosaur: gặp ở 07 trai-dat-chuyen-dong/07-chu-trinh-da.md:188; bon: gặp ở 02 trai-dat-chuyen-dong/02-cac-mang-troi-cham.md:29 |
| `scientist lich-su-trai-dat-va-su-song/06-con-nguoi-xuat-hien.md` | bone needle (label :209) | bon: gặp ở 02 trai-dat-chuyen-dong/02-cac-mang-troi-cham.md:29; needl: gặp ở 07 khi-hau-tren-trai-dat/07-khi-hau-va-su-song.md:663 |
| `scientist lich-su-trai-dat-va-su-song/06-con-nguoi-xuat-hien.md` | clay pot (label :279) | clay: gặp ở 07 trai-dat-chuyen-dong/07-chu-trinh-da.md:218; pot: gặp ở 01 trai-dat-chuyen-dong/01-cac-lop-cua-trai-dat.md:158 |
| `scientist di-truyen-va-thich-nghi/01-con-giong-bo-me.md` | spot kitten (label :277) | spot: gặp ở 03 cac-vi-sao-va-vu-tru/03-chom-sao.md:327; kitten: gặp ở 07 lich-su-trai-dat-va-su-song/07-sinh-vat-thay-doi-qua-thoi-gian.md:407 |
| `scientist di-truyen-va-thich-nghi/01-con-giong-bo-me.md` | tail kitten (label :286) | tail: gặp ở 01 cac-vi-sao-va-vu-tru/01-sao-sinh-ra-va-chet-di.md:360; kitten: gặp ở 07 lich-su-trai-dat-va-su-song/07-sinh-vat-thay-doi-qua-thoi-gian.md:407 |
| `scientist di-truyen-va-thich-nghi/03-dong-vat-thich-nghi.md` | arctic fox (label :248) | arctic: gặp ở 02 khi-hau-tren-trai-dat/02-vi-sao-xich-dao-nong.md:637; fox: gặp ở 07 lich-su-trai-dat-va-su-song/07-sinh-vat-thay-doi-qua-thoi-gian.md:191 |
| `discoverer da-va-dat/08-dat-gom-nhung-gi.md` | jar test (label :139) | jar: gặp ở 01 thoi-tiet-va-thien-tai/01-nang-mua-gio-may.md:492; test: gặp ở 03 da-va-dat/03-da-nao-cung-hon.md:19 |
| `discoverer da-va-dat/14-xuong-toi-loi-trai-dat.md` | earthquake waves (label :32) | earthquak: gặp ở 05 be-mat-trai-dat/05-dong-dat-va-song-than.md:14; wav: gặp ở 02 be-mat-trai-dat/02-cac-chau-luc-va-dai-duong.md:310 |
| `discoverer nuoc-doi-dang/03-bang-tan-nuoc-dong-bang.md` | icy poles (label :181) | icy: gặp ở 03 thoi-tiet-va-thien-tai/03-mua-mua-bao.md:357; pol: gặp ở 02 thoi-tiet-va-thien-tai/02-giong-sam-va-set.md:233 |
| `discoverer nuoc-doi-dang/07-bang-o-hai-cuc-va-tren-nui-cao.md` | icy peak (label :250) | icy: gặp ở 03 thoi-tiet-va-thien-tai/03-mua-mua-bao.md:357; peak: gặp ở 02 thoi-tiet-va-thien-tai/02-giong-sam-va-set.md:501 |
| `discoverer cay-song-the-nao/09-cay-thich-nghi-voi-noi-kho.md` | salty mud (label :30) | salty: gặp ở 01 be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md:98; mud: gặp ở 03 khung-long/03-hoa-thach-ke-chuyen-khung-long.md:232 |
| `discoverer anh-sang-bong-va-cau-vong/02-nguon-sang-trong-tu-nhien.md` | bounced light (label :31) | bounc: gặp ở 01 anh-sang-bong-va-cau-vong/01-can-anh-sang-de-nhin-thay.md:32; light: gặp ở 03 khung-long/03-hoa-thach-ke-chuyen-khung-long.md:357 |
| `discoverer am-thanh-quanh-ta/01-am-thanh-sinh-ra-tu-rung-dong.md` | nature's sounds (label :192) | natur: gặp ở 01 da-va-dat/01-lam-quen-voi-da.md:30; sound: gặp ở 01 nao-bo-va-giac-quan/01-nao-dieu-khien-co-the.md:57 |
| `discoverer bao-ve-thien-nhien/04-con-nguoi-thay-doi-noi-song.md` | bare ground (label :265) | bar: gặp ở 03 ho-hap/03-tho-khi-chay-nhay.md:466; ground: gặp ở 03 be-mat-trai-dat/03-ben-trong-trai-dat.md:564 |

→ pm: các dòng cần xét "bỏ nhầm khái niệm thật không": `dinosaur bones`, `arctic fox`, `bone needle`, `clay pot` (tên vật/sinh vật cụ thể, chắc không phải khái niệm), `earthquake waves`, `jar test` (có thể là ý mới thật: `jar test` là một thí nghiệm, `earthquake waves` là cụm khoa học; ticket đã chốt nhận `earthquake waves`), `icy poles`/`icy peak`/`salty mud`/`bounced light`/`bare ground`/`nature's sounds` (tính từ + danh từ thường), `spot kitten`/`tail kitten` (nhãn mô tả). Giới hạn đã biết: "đã gặp" vẫn rất rộng (`pot` từ bài lớp Trái Đất, `kitten` từ bài tiến hoá) nên có cụm bỏ nhờ một từ gặp lướt ở chủ đề khác; chưa thu hẹp để khỏi đổi luật đo (giống SK-141 mục `plate`).

**Kiểm.** `validate` toàn kho (`--min-app-version 0.4.0 --key-points`): trước 0 lỗi · 884 cảnh báo → sau 0 lỗi · **881** cảnh báo; `rubric_term_ceiling` 52 sau (trước 55, đúng -3 = `da-va-dat/14`, `scientist/lich-su/03`, `scientist/di-truyen/01` hết vượt); miễn `>` 14 → 14. `npm test` (content-cli) **trọn một lần** (swap free ~715 MB lúc chạy, thấp hơn lần trước nhưng chạy xong không lỗi): trước 735 pass → sau **739 pass, 0 fail** (+4 test nhóm "cụm nhiều từ mà từ nào cũng đã gặp (SK-145)": bỏ `earthquake waves`; vẫn tính khi là từ vựng hoặc in đậm; vẫn tính khi có từ chưa gặp; từ lẻ không đổi). `npx tsc --noEmit` sạch. README mục `terms` thêm luật. File đổi: `tools/content-cli/src/terms/analyze.ts`, `src/terms/report.ts`, `test/terms.test.ts`, `README.md`. Chưa commit (tester review). Ca "rain shadow vẫn tính" (`khi-hau-tren-trai-dat/05`): nguồn `bold+vocab` (in đậm và từ vựng) → không bị bỏ; không có trong 12 bài đổi.

### tester 08/12
Đạt cả 6 tiêu chí. Review diff: luật chỉ chạy cho cụm >= 2 từ, loại khi có nguồn `bold`/`vocab`, `seen.has` (đã gặp nguyên cụm) chạy trước như cũ; từ lẻ không đổi. `npx tsc --noEmit` sạch. `npm test` trọn một lần (swap free ~800 MB): 739 pass, 0 fail (trước 735). Ca thật trên bản chép HEAD: `da-va-dat/14` K14 máy 3 và dòng "cụm từ đã gặp, không tính: earthquake waves"; `khi-hau-tren-trai-dat/05` `rain shadow` vẫn tính (bold+vocab). Số đo toàn kho, validate (0 lỗi) tin theo dev, không chạy lại. Chưa chắc: "đã gặp" còn rộng (nợ đã ghi). Hai lỗi đếm cũ (dấu phẩy, `shooting`) ngoài phạm vi.
