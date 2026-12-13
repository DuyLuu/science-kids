# SK-173 · Sửa 3 test đỏ có sẵn ở `markdown.test.ts` để `npm test` content-cli xanh trọn

Trạng thái: todo · Ngày: 2026-12-13 · Phụ trách: dev · Tester: tester
Nguồn: [SK-172](SK-172-known-asr-misses.md) mốc HEAD `3f6e779` và góp ý tester (1); `docs/autopilot.md` dòng 27b; `tools/content-cli/test/markdown.test.ts:132`, `:151`, `:185`; `tools/content-cli/package.json` script `test`.

## Mục tiêu
Dev và tester chạy `npm test` ở `tools/content-cli` ra xanh trọn, để `test:audio` (nối bằng `&&`) tự chạy lại và mọi ticket sau có mốc test sạch.

## Hiện trạng
- 3 test đỏ có từ trước SK-172, đều trong describe "bài 1: markdown -> JSON khớp fixture (A1, A2)", đều so **`content/discoverer/an-uong-lanh-manh`** (chủ đề `archived: true` từ SK-062) với fixture:
  1. `:132` "content/ bài 1 ra đúng từng byte hai fixture của packages/content-schema";
  2. `:151` "bản chép trong test/fixtures/markdown/valid trùng content/";
  3. `:185` "CLI import (spawn) … trùng fixture".
- Nghĩa là `_topic.md` hoặc `01-thuc-an-cho-ta-nhung-gi.md` của chủ đề lưu kho này đã đổi sau lần chép fixture cuối (có thể do một lô sửa hàng loạt như `ids`, đổi cú pháp, rubric). Fixture JSON ở `packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh/` còn được test khác dùng (schema, có thể Swift `ContentPackTests`).
- Vì `test` là `node --test … && npm run test:audio`, 3 đỏ này chặn `test:audio`.

## Phạm vi
1. **Tìm nguyên nhân trước:** `git log` hai file `content/discoverer/an-uong-lanh-manh/{_topic.md,01-thuc-an-cho-ta-nhung-gi.md}` từ lần cuối fixture được chép; ghi vào ticket commit nào đổi gì, và diff có làm đổi JSON hay không.
2. **Chọn một trong hai hướng, ghi lý do ở Quyết định:**
   - (a) Cắt dây với `content/`: ba test đọc bản chép `test/fixtures/markdown/valid/…` thay vì `content/`; test `:151` bỏ hoặc đổi thành kiểm khác có ý nghĩa. Fixture JSON của `packages/content-schema` không đổi. **pm nghiêng về (a):** chủ đề đã lưu kho, không ai sửa có chủ đích; test bám `content/` sẽ đỏ lại mỗi lô sửa hàng loạt.
   - (b) Sinh lại fixture markdown và JSON từ `content/` hiện tại. Chỉ chọn nếu diff là thay đổi có chủ đích phải giữ; khi đó chạy mọi test dùng fixture `an-uong-lanh-manh` (content-schema, và báo ios-dev nếu Swift test đọc fixture này).
3. Không sửa file trong `content/` (vùng content-editor). Nếu diff ở `content/` là lỗi (sửa nhầm chủ đề lưu kho) thì ghi vào Thảo luận `→ content-editor`, không tự hoàn.
4. Không đổi script `test` (giữ `audio-opus` chạy riêng sau, nợ SK-166).
5. README `tools/content-cli` mục Fixture: ghi cách làm mới (theo hướng đã chọn).

## Ngoài phạm vi
Nguyên nhân `audio-opus` lệch MD5 khi máy bận (nợ SK-166); test đo giờ "validate dưới 8 giây"; quiz engine (SK-083).

## Tiêu chí nghiệm thu
- [ ] Ticket có mục nguyên nhân: commit và dòng đổi ở hai file `content/` (hoặc fixture), kèm hướng (a)/(b) và lý do.
- [ ] `npm test` trong `tools/content-cli` exit 0, **gồm cả `test:audio`** chạy tự động sau `&&`; ghi tổng số test/pass. Tester chạy lại một lần độc lập, cùng kết quả.
- [ ] `npm test` trong `packages/content-schema` xanh, ghi số (fixture JSON không đổi nếu hướng (a); nếu (b) thì xanh sau khi sinh lại).
- [ ] `npm run typecheck` (content-cli) sạch.
- [ ] `git status`: không file nào trong `content/` đổi; chỉ `tools/content-cli/test/**`, `README.md` (và `packages/content-schema/fixtures/**` nếu hướng (b)).
- [ ] Nếu hướng (b) và có Swift test đọc fixture `an-uong-lanh-manh`: ios-dev chạy test đó một lượt trên iPhone 16 tắt tiếng (SK-113), xanh. Hướng (a): không cần simulator.

## Phụ thuộc · Quyết định đã ghi · Câu hỏi còn mở
**Phụ thuộc:** không. Chạy song song được với việc ios-dev trên simulator (không cần `build`/`tts`).

**Ràng buộc:** không chạy `content-cli build`/`tts`; một tiến trình `npm test` mỗi lần (máy hay bận làm test đo giờ chập chờn).

**Quyết định đã ghi**
1. (pm 13/12) Thành ticket riêng, không gộp vào A5: chặn `test:audio`, và SK-083, SK-174 cần mốc `npm test` sạch.

**Câu hỏi còn mở:** không.

## Thảo luận
