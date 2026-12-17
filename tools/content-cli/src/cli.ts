#!/usr/bin/env node
// content-cli: Science Kids content pipeline (MVP). Commands: validate, import, ids (markdown),
// tts, build, images (search, fetch: SK-033), ui-voice build (SK-059), quiz audit (SK-082), terms (SK-128), asr-flags (SK-172), fetch-model. Exit 0 = ok, 1 = content or runtime error, 2 = wrong usage.
// validate, import and ids never load a module of src/tts (no model, no Python, no network).

// .ts runs through Node's type stripping (no build step): needs ^22.18 or >= 23.6.
const [major = 0, minor = 0] = process.versions.node.split(".").map(Number);
if (major < 22 || (major === 22 && minor < 18) || (major === 23 && minor < 6)) {
  console.error(`Cần Node ^22.18.0 hoặc >= 23.6.0 (chạy thẳng file .ts); máy đang có ${process.version}.`);
  process.exit(2);
}

const { parseArgs } = await import("node:util");
const path = await import("node:path");
const { DEFAULT_AUDIO_DIR, DEFAULT_PACK_DIR, DEFAULT_REVIEW_DIR, DEFAULT_SPLIT_PACK_DIR, CLI_ROOT, DEFAULT_RULES_FILE, display } = await import("./paths.ts");
const { parseAppVersion } = await import("./app-version.ts");

/** tts defaults shown in the usage text; loaded only for tts, fetch-model and help. */
async function ttsDefaults() {
  const { DEFAULT_DTYPE } = await import("./tts/kokoro-model.ts");
  const { DEFAULT_VOICE } = await import("./tts/kokoro-en.ts");
  const { DEFAULT_VI_VOICE } = await import("./tts/vieneu-vi.ts");
  return { DEFAULT_DTYPE, DEFAULT_VOICE, DEFAULT_VI_VOICE };
}

/** build, validate: lowest app version for every topic = MARKETING_VERSION of the first iOS test build (SK-005). */
const DEFAULT_MIN_APP_VERSION = "0.1.0";

const MD_USAGE = `Cách dùng (markdown, SK-027):
  node src/cli.ts validate <thư mục hoặc file .md>... [--content-root <thư mục>] [--rules <file>] [--min-app-version <x.y.z>] [--key-points]
                           [--topic-rules=on|off] [--topic-summary]
  node src/cli.ts import <thư mục hoặc file .md>... [--out <thư mục>] [--content-root <thư mục>] [--rules <file>] [--min-app-version <x.y.z>]
  node src/cli.ts ids <thư mục hoặc file .md>... [--content-root <thư mục>]
  Từ gốc repo: npm --prefix tools/content-cli run validate -- content/discoverer/an-uong-lanh-manh

validate: đọc bài markdown (thư mục: mọi thư mục chủ đề có _topic.md bên trong; bài lẻ: tự lấy _topic.md cùng thư mục),
     kiểm cú pháp, content-schema rồi luật theo nhóm tuổi. Mỗi dòng: <file .md>:<dòng> <JSON pointer> [<mã>] <thông báo>.
     Thư mục có syllabus.json ngay bên trong (content/) thì kiểm luôn danh mục đó (SK-030), id đối chiếu với
     markdown trong thư mục ấy; dòng: <syllabus.json> <JSON pointer> [<mã>] <thông báo>.
     Không ghi gì. Không trộn .md với .json trong một lần gọi (exit 2); file .json thì kiểm như cũ.
     Cảnh báo rubric K1–K16 (SK-128, chỉ markdown; SK-166: sentence_length, axis_question, key_point_name, basis_missing là lỗi, các mã khác là cảnh báo): rubric_sentence_length (Scientist, câu 13–15 từ không có dòng > lý do),
     rubric_term_ceiling (K14 máy vượt trần 2 · 3 · 4, theo thứ tự học; xem lệnh terms), rubric_lead_sentence (câu đầu đoạn có từ in đậm,
     thuật ngữ mới, dạng định nghĩa), rubric_axis_question (thiếu "> Câu hỏi trục:"), rubric_number_density (hơn một con số mỗi đoạn),
     rubric_key_point_name (ý chính chủ yếu đặt tên), rubric_basis_missing (SK-161, chỉ Explorer: câu Khởi động/Quiz thiếu "> dựa trên ô" / "> ôn bài").
     Explorer (SK-161) chạy cả K1, K5, K8, K16 như Discoverer; terms Explorer không tính tên thấy được (data/explorer-picture-names-en.txt).
import: như validate; không có lỗi thì ghi JSON schema v1 vào --out (mặc định content/.build/json),
     <age_group>/<topic_slug>/topic.json và <nn>-<slug>.json; thư mục của mỗi chủ đề bị thay cả. Có lỗi thì không ghi gì.
  --key-points          (SK-069) in thêm bảng ghép ý chính → ô Học của mỗi bài, như app ghép ảnh thẻ Tổng kết
  --topic-rules=off     (SK-081) tắt luật cấp chủ đề (## Lộ trình của _topic.md, mã topic_* và warmup_same_format)
  --topic-summary       (SK-081) in thêm tóm tắt lộ trình mỗi chủ đề: dạng Chơi, đường bậc, dãy Quiz trùng, số cảnh báo
                        (luật cấp chủ đề chỉ chạy khi lần gọi có đủ mọi bài của chủ đề)
ids: điền UUID vào các dòng "id:" còn trống (frontmatter và ngay dưới ###); không đụng id đã có.
  --content-root <dir>  gốc nội dung để kiểm id trùng và tìm prerequisites, recall_from.lesson; mặc định content/
                        (bản chép ngoài content/: thư mục trên <age_group>/ của chủ đề)`;

const TERMS_USAGE = `Cách dùng (báo cáo thuật ngữ K14, SK-128):
  node src/cli.ts terms [<thư mục chủ đề, thư mục nhóm hoặc file bài .md>...] [--group explorer|discoverer|scientist]
                        [--below] [--unbold off|topic|group|all] [--json] [--unknown-limit <n>] [--out <file>] [--content-root <thư mục>]
  Từ gốc repo: npm --prefix tools/content-cli run terms -- content/scientist/cac-vi-sao-va-vu-tru

terms: với mỗi bài (không có đối số: cả kho), theo THỨ TỰ HỌC trong cùng nhóm tuổi (mọi nhóm: theo order của chủ đề,
     order là vị trí học; trong chủ đề theo số bài; bài và chủ đề lưu kho bỏ qua), in:
       - thuật ngữ mới (K14 máy): từ in đậm, từ ở ## Từ vựng (core, extra), nhãn thẻ Chơi và nhãn ô Học, chưa có ở bài trước
         trong nhóm, cùng gốc tính một (supernova, supernovas), không tính cụm chỉ gồm từ thường (data/common-words-en.txt,
         data/non-concept-words-en.txt); mỗi từ kèm file:dòng lần đầu trong bài và nguồn (bold, vocab, label);
       - cùng nguồn (SK-150): thuật ngữ in đậm / ## Từ vựng ở bài khác (xem --unbold) mà bài này dùng KHÔNG in đậm, chưa gặp
         ở bài trước: tính vào K14 máy, nguồn ghi "không in đậm"; gốc khác hậu tố (migrate, migration) tính một theo
         data/same-root-en.txt;
       - từ lạ khác: từ EN ở mọi chữ bé đọc hay nghe, không thường, không phải tên riêng, chưa gặp ở bài trước.
     Luôn đọc cả nhóm để biết "đã học", chỉ in các bài được hỏi. Bảng markdown ở cuối; không ghi gì trừ khi có --out.
  --group <nhóm>       chỉ nhóm này (không có đối số: thư mục nhóm đó)
  --below              tính cả bài của nhóm nhỏ hơn là đã học (tham khảo; mặc định chỉ tính trong nhóm)
  --unbold <phạm vi>   thuật ngữ dùng KHÔNG in đậm (SK-150) lấy từ đâu: topic (mặc định: từ in đậm / ## Từ vựng ở bài khác của
                       CÙNG chủ đề), group (cùng nhóm tuổi), all (cả kho), off (không tìm, như SK-149)
  --json               in JSON thay cho text
  --unknown-limit <n>  số từ lạ khác in ở mỗi bài (mặc định 40)
  --out <file>         ghi thêm ra file (vd content/.build/terms.md; content/.build không commit)
  --content-root <dir> gốc nội dung, mặc định content/`;

const ASR_FLAGS_USAGE = `Cách dùng (phân loại cờ tự kiểm VI, SK-172):
  node src/cli.ts asr-flags <report-*-vi.json | log tts>... [--out <file.md>] [--table <file>]
  Từ gốc repo: npm --prefix tools/content-cli run asr-flags -- content/.audio/report-dai-duong-01_02-vi.json

asr-flags: đọc báo cáo tts đã có (clips[].check) hoặc log tts (dòng ⚑), gom theo chữ, rồi phân loại từng clip còn cờ:
     (k) kỹ thuật  = có cờ khác asr, máy nghe rỗng, hoặc độ dài chữ nghe < ½ hay > 2 lần chữ gốc (không bao giờ hạ xuống q);
     (q) nhầm quen = chỉ cờ asr, mọi chỗ lệch ở mọi lượt đều là cặp trong tts-vi/known-asr-misses.txt (hoặc biến thể dấu hoá/hóa);
     (m) cần nghe  = còn lại.
     Không sinh audio, không gọi Python/Whisper, không mạng. In số k/q/m; --out ghi danh sách markdown
     (k và m theo chủ đề; q gom theo cặp kèm số clip và từng clip).
  --out <file>   ghi danh sách markdown (vd content/.build/tts/vi-asr-flags.md; content/.build không commit)
  --table <file> bảng cặp khác thay cho tts-vi/known-asr-misses.txt`;

const IMAGES_USAGE = `Cách dùng (ảnh, SK-033):
  node src/cli.ts images search <file bài .md hoặc thư mục chủ đề>... [--key <khoá hình>]... [--per-image <n>] [--refresh]
                                [--sources commons,openverse] [--out <thư mục>] [--images <thư mục>] [--content-root <thư mục>]
  node src/cli.ts images fetch <file chọn ảnh .json hoặc thư mục>... [--force] [--larger] [--cache <thư mục>] [--rules <file>]
  node src/cli.ts images check <file chọn ảnh .json hoặc thư mục>... [--cache <thư mục>] [--rules <file>] [--strict]
  Từ gốc repo: npm --prefix tools/content-cli run images -- search content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md

search: với mỗi Image của bài, tìm ảnh trên Wikimedia Commons và Openverse theo "Từ khoá tìm ảnh (EN): …" trong brief
     (thiếu thì theo alt.en); chỉ giữ CC0, public domain, PDM, CC BY. Ghi <out>/<topic_slug>/<lesson_slug>/candidates.json
     + candidates.html (mặc định out = content/.build/images). Không tải file ảnh. Kết quả tìm được cache trong <out>/.cache/.
     Brief ghép ([sơ đồ ghép ảnh]): tìm riêng từng ảnh cần tìm, liệt kê hình dùng lại, trang ra mục "composed".
     Brief hình tự vẽ ([hình vẽ]): không tìm, trang đề xuất mục "own" (file content/images/own/<chủ đề>/…jpg).
  --key <khoá>         chỉ tìm hình này (lặp lại cờ cho nhiều hình), vd q3.q3_river
  --per-image <n>      số ứng viên mỗi hình, mặc định 6 (1–12)
  --refresh            hỏi lại nguồn, bỏ qua cache tìm kiếm
  --cache-only         chỉ dùng kết quả đã có trong cache, không gọi mạng (dựng lại trang ứng viên)
  --sources <danh sách> commons, openverse hoặc cả hai (mặc định)
  --images <thư mục>   gốc các file chọn ảnh, mặc định content/images (để trang ứng viên hiện lựa chọn cũ)
fetch: tải mọi ảnh trong file chọn ảnh (content/images/<age_group>/<topic_slug>/<lesson_slug>.json), kiểm lại giấy phép
     ở nguồn (lệch hoặc không hợp quy tắc thì lỗi, không dùng), xoay theo EXIF, cắt, thu về cạnh dài ≤ 1024 px, sRGB,
     JPEG q82, bỏ metadata; ghi content/.images/<sha256>.jpg + index.json. Exit 1 nếu có ảnh lỗi.
     Hình ghép ("composed"): kiểm và tải từng ảnh thành phần trước; chưa có file ghép thì in "chờ ghép" và đường dẫn
     các ảnh thành phần để designer ghép (không lỗi); có file thì xử lý như ảnh tải về, credit ghi từng phần.
     Hình tự vẽ ("own", content/images/own/…): không gọi mạng; file phải có (thiếu là lỗi), xử lý như ảnh tải về,
     credit "Science Kids".
     Cuối lượt: cảnh báo ảnh lệch tỉ lệ khung của chỗ dùng (image-slots.json, SK-043), đọc bài markdown bên cạnh;
     ảnh cạnh dài dưới 600 px (image_small) và ảnh dùng lại (image_reused: quá 3 chỗ một bài, hoặc hiện hai lần
     trong một lượt Khởi động + Quiz), SK-069. Crop làm cạnh dài dưới 1000 px mà ảnh Commons gốc lớn hơn bản đang
     tải thì tải bản Commons lớn hơn (1920, 3840 px hoặc bản gốc) rồi mới cắt (SK-069 mục 5).
check: như phần cảnh báo cuối lượt của fetch, trên ảnh đã có trong cache; không gọi mạng, không ghi gì (SK-069).
     SK-178: so khoá của file chọn ảnh với bài markdown cùng tên: image_key_missing (hình có alt mà manifest không có khoá;
     LỖI, exit 1, nếu là lựa chọn/mục xếp/ô kho của câu hỏi; cảnh báo ở chỗ khác), image_key_orphan (khoá manifest không
     ứng với hình nào; bỏ qua tray.*), same_as_cross_lesson_question (--strict).
  --force              tải và kiểm lại cả ảnh đã có trong cache
  --larger             (SK-069) tải lại bản Commons lớn hơn cho ảnh đã có trong cache mà crop làm cạnh dài dưới 1000 px
                       (ảnh tải mới thì luôn theo luật này); chạy từng chủ đề để tránh HTTP 429
  --cache <thư mục>    cache ảnh, mặc định content/.images
  --strict             (check, SK-178) liệt kê cả same_as_cross_lesson_question (mặc định chỉ đếm)
  --rules <file>       (fetch, check) luật đọc markdown và authoring.image_max_per_run, mặc định content/rules.json`;

const UI_VOICE_USAGE = `Cách dùng (chữ giao diện có giọng, SK-059):
  node src/cli.ts ui-voice build [--source <file>] [--out <thư mục>] [--lang en,vi] [--force] [--no-review]
                                 [--review-dir <thư mục>] [--cache <thư mục>] [--no-self-check]
  Từ gốc repo: npm --prefix tools/content-cli run ui-voice -- build

build: đọc content/ui-voice/strings.json (key = key của Localizable.xcstrings, đủ en và vi), sinh mỗi key × thứ tiếng
     một clip y như tts (cùng chuẩn hoá, giọng, chuẩn âm lượng, m4a, cache content/.audio; vi có tự kiểm và đổi seed),
     rồi ghi --out (mặc định content/.build/ui-voice): <key>.<en|vi>.m4a + manifest.json (key → file, sha256, bytes,
     duration_ms, text, read). Thay cả --out (chỉ khi trống hoặc là ui-voice build trước đó). App iOS nhúng thư mục này
     thành ui-voice/ trong bundle.
  --source <file>      file nguồn, mặc định content/ui-voice/strings.json
  --out <thư mục>      nơi ghi, mặc định content/.build/ui-voice
  --lang en,vi         thứ tiếng, mặc định cả hai
  --force              sinh lại mọi clip, bỏ qua cache
  --no-review          không tạo file nghe thử
  --review-dir <dir>   nơi ghi review-ui-voice-<en|vi>.m4a + .txt, mặc định content/.build/tts/ui-voice
  --cache <thư mục>    cache clip, mặc định content/.audio
  --no-self-check      vi: không chạy bước tự kiểm (evaluate.py) trên clip mới`;

const QUIZ_USAGE = `Cách dùng (rà quiz, SK-082):
  node src/cli.ts quiz audit <thư mục chủ đề>... [--content-root <thư mục>] [--rules <file>] [--out <thư mục>] [--force]
  node src/cli.ts quiz audit --all [--content-root <thư mục>] [--rules <file>] [--out <thư mục>] [--force]
  Từ gốc repo: npm --prefix tools/content-cli run quiz -- audit content/explorer/goi-ten-va-nhom-dong-vat

audit: đọc markdown các chủ đề (không gọi mạng, không cần ảnh, không ghi gì vào content/), ghép mỗi câu Khởi động,
     Chơi, Quiz với ý chính (bộ tách từ của SK-069, ngưỡng 2 từ chung; dưới ngưỡng hoặc hoà điểm là [?]), chấm từ core
     (được kiểm, được ôn), dãy format, dạng Chơi, Khởi động một dạng, bậc. Ghi <out>/quiz-<slug>.md (bảng (a)–(e) và mục
     trống "## Kết luận (content-editor)") và quiz-<slug>.json; --all thêm quiz-summary.md (một dòng mỗi chủ đề,
     chủ đề lưu kho ở bảng riêng). File .md đã có chữ trong mục Kết luận (summary: "## Thứ tự sửa (PM)") không bị ghi đè.
  --all                quét mọi thư mục có _topic.md dưới --content-root
  --content-root <dir> gốc nội dung cho --all, mặc định content/
  --rules <file>       đọc <nhóm>.authoring.quiz_formats, mặc định content/rules.json (chỉ đọc)
  --out <thư mục>      nơi ghi, mặc định docs/audit/
  --force              ghi đè cả file .md đã có kết luận`;

const REFRESH_USAGE = `refresh: SK-176, cập nhật JSON đã có tiếng của chủ đề sau khi sửa markdown, đúng thứ tự, một lệnh
  node src/cli.ts refresh <thư mục chủ đề hoặc .md>... [--synth] [tuỳ chọn]
  Với mỗi đối số (làm lần lượt): import (vào content/.build/json) → tts --lang en (input là JSON import) → tts --lang vi (input là
  ĐẦU RA của bước en, nên audio.en không mất) → chép vào content/.build/tts/<nhóm>/<slug>. Chỉ chép khi cả hai bước xong:
  chủ đề lỗi giữ nguyên file cũ trong content/.build/tts, lệnh làm tiếp chủ đề khác và thoát 1. audio.<tiếng kia> của file cũ được
  giữ khi chữ không đổi (như tts). refresh KHÔNG tự build: cuối lệnh in sẵn lệnh build (phẳng và --split).
  --synth              cho phép sinh clip mới (như tts thường, vi có tự kiểm). Mặc định là --cache-only: không bao giờ nạp model,
                       thiếu clip thì chủ đề đó lỗi, liệt kê pointer + chữ
  --no-self-check      với --synth: không tự kiểm clip VI mới
  --max-variants <n>, --check-passes <n>, --dtype <bản>   với --synth, như tts
  --cache <thư mục>    cache clip, mặc định content/.audio
  --json-dir <thư mục> nơi import ghi, mặc định content/.build/json
  --tts-dir <thư mục>  nơi ghi bản cuối, mặc định content/.build/tts
  --rules <file>, --content-root <thư mục>, --min-app-version <x.y.z>   như import
  Exit 0 = mọi chủ đề xong, 1 = có chủ đề lỗi, 2 = sai cách gọi.`;

function usage(defaults: { DEFAULT_DTYPE: string; DEFAULT_VOICE: string; DEFAULT_VI_VOICE: string }) {
  const { DEFAULT_DTYPE, DEFAULT_VOICE, DEFAULT_VI_VOICE } = defaults;
  return `Cách dùng:
  node src/cli.ts validate <thư mục hoặc file .md>... [tuỳ chọn]       (markdown, xem dưới)
  node src/cli.ts import <thư mục hoặc file .md>... [--out <thư mục>]
  node src/cli.ts ids <thư mục hoặc file .md>...
  node src/cli.ts tts <file.json>... --out <thư mục> [tuỳ chọn]
  node src/cli.ts refresh <thư mục chủ đề hoặc .md>... [--synth]      (import → tts en → tts vi một bước, SK-176, xem dưới)
  node src/cli.ts build <topic.json> <lesson.json>... [--out <thư mục>] [tuỳ chọn]
  node src/cli.ts publish [--dry-run] [--out-dir <thư mục>] [--confirm]                  (SK-123, đẩy gói lên R2)
  node src/cli.ts validate <topic.json> <lesson.json>... [--rules <file>] [--min-app-version <x.y.z>]
  node src/cli.ts images search|fetch …                             (ảnh, xem dưới)
  node src/cli.ts ui-voice build [tuỳ chọn]                        (chữ giao diện có giọng, xem dưới)
  node src/cli.ts quiz audit <thư mục chủ đề>... | --all           (rà quiz, xem dưới)
  node src/cli.ts terms [<thư mục hoặc file .md>...] [--group <nhóm>]    (thuật ngữ K14 theo thứ tự học, SK-128, xem dưới)
  node src/cli.ts asr-flags <report-*-vi.json | log tts>... [--out <file.md>]   (phân loại cờ tự kiểm VI k/q/m, SK-172, xem dưới)
  node src/cli.ts fetch-model [--dtype fp32|fp16|q8]

${MD_USAGE}

${IMAGES_USAGE}

${UI_VOICE_USAGE}

${QUIZ_USAGE}

${TERMS_USAGE}

${ASR_FLAGS_USAGE}

${REFRESH_USAGE}

tts: sinh clip cho mọi chuỗi Spoken (en hoặc vi) của các file topic/lesson, ghi bản sao có
     audio.<lang> (sha256 của file m4a) vào --out. Bài lẻ thì đưa kèm topic.json của chủ đề.
     --out được trùng thư mục input khi input là bản sao trong content/.build/ (chạy en rồi vi).
     SK-176: ghi đè file --out đã có thì giữ audio.<tiếng kia> của file cũ (chỉ khi chữ <tiếng kia> của Spoken đó không đổi);
     chữ đã đổi thì không chép, in pointer "cần tts --lang <tiếng kia>"; cuối lệnh in giữ bao nhiêu, bỏ bao nhiêu.
  --out <thư mục>      nơi ghi bản sao JSON (bắt buộc)
  --lang en|vi         thứ tiếng: en = Kokoro, vi = VieNeu-TTS (mặc định en)
  --force              sinh lại mọi clip, bỏ qua cache
  --no-review          không tạo file nghe thử (en: review-<nn>, vi: review-<nn>-vi)
  --cache <thư mục>    cache clip, mặc định content/.audio
  --review-dir <dir>   nơi ghi file nghe thử, mặc định content/.build/tts
  --voice <giọng>      en: giọng Kokoro, mặc định ${DEFAULT_VOICE}; vi: giọng VieNeu, mặc định ${DEFAULT_VI_VOICE}
  --dtype <bản>        en: bản model Kokoro fp32 (mặc định), fp16, q8
  --no-self-check      vi: không chạy bước tự kiểm (evaluate.py) trên clip mới
  --max-variants <n>   vi: số seed khác thử thêm cho clip bị đánh dấu, mặc định 4
  --vi-numbers sgk|nam vi: đọc số kiểu sách giáo khoa (linh, nghìn; mặc định) hay giọng Nam (lẻ, ngàn)
  --check-passes <n>   vi: số lượt máy nghe mỗi clip khi tự kiểm, mặc định 2
  --recheck <chữ>      vi: tìm lại seed cho chuỗi này dù đã có trong cache (lặp lại cờ cho nhiều chuỗi);
                       kết quả ghi vào tts-vi/variants.json, kể cả khi seed gốc vẫn tốt nhất
  --pin-variant <chữ=n[:lý do]>  vi: chọn tay biến thể seed n cho chuỗi này (sau khi nghe), ghi vào variants.json
  --check-all          vi: tự kiểm mọi clip của lần chạy, kể cả clip đã có trong cache (kết quả lưu vào index.json)
  --cache-only         SK-176: không nạp model, không gọi Whisper; chỉ gắn audio.<lang> cho Spoken đã có clip trong cache (đúng khoá hiện hành,
                       vi coi như đã tự kiểm lúc sinh). Thiếu clip nào: in pointer + chữ, không ghi gì (không file JSON, index.json, báo cáo,
                       file nghe thử), exit 1. Không đi cùng --force, --check-all, --recheck, --pin-variant (exit 2)

build: gói topic + bài (JSON đầu ra của tts, có audio.en, audio.vi) + clip trong cache + ảnh đã fetch thành thư mục
     catalog/v1/manifest.json, topics/<topic_id>/<version>/pack.json, assets/<sha256>.caf (SK-119: Opus 16 kbps, cắt lặng), assets/<sha256>.webp (SK-120).
     Thay toàn bộ --out (chỉ khi --out trống hoặc là gói build trước đó).
  --out <thư mục>      nơi ghi gói, mặc định content/.build/pack (build tách gói: content/.build/pack-split)
  --split              SK-123: tách gói thành <out>/bundle/ (đóng sẵn trong app) và <out>/remote/ (cây đầy đủ + files.json mỗi chủ đề,
                       để publish lên R2); danh sách chủ đề đóng sẵn đọc từ tools/content-cli/bundle-topics.json
  --bundle-config <file>  như --split, danh sách slug từ file này ({ "topics": ["<slug>", ...] })
  --bundle-topics <slug,slug>  như --split, danh sách slug ngay trên dòng lệnh
  --cache <thư mục>    cache clip, mặc định content/.audio (chỉ đọc)
  --rules <file>       luật chấm, mặc định content/rules.json
  --min-app-version <x.y.z>  bản app thấp nhất cho mọi chủ đề, mặc định ${DEFAULT_MIN_APP_VERSION}
  --require-lang <en,vi>     thứ tiếng mọi chuỗi Spoken bắt buộc có clip, mặc định en
                             (audio.vi có mặt thì luôn được kiểm và chép vào gói)
  --audio-format <caf|m4a>   caf (mặc định, SK-119): m4a nguồn -> cắt lặng -> Opus 16 kbps -> assets/<sha256>.caf, cache
                             dẫn xuất content/.audio-opus; m4a: chép clip AAC của cache như cũ
  --opus-cache <thư mục>     cache Opus, mặc định content/.audio-opus (cạnh --cache)
  --opus-jobs <n>            số ffmpeg chạy song song, mặc định 6
  --image-format <webp|jpeg> webp (mặc định, SK-120): JPEG 1024 của images fetch -> WebP cạnh dài 800/640/512 theo vai trò,
                             q80/q75 ảnh thật, q85 hình vẽ -> assets/<sha256>.webp; jpeg: giữ JPEG như SK-033
  --webp-cache <thư mục>     cache WebP, mặc định content/.images-webp (cạnh --image-cache)
  --webp-jobs <n>            số ảnh mã hoá song song, mặc định 3
  --min-free-swap-gb <n>     tạm dừng chuyển mã WebP khi swap trống < n GB, mặc định 0.5 (hạ khi swap "đã dùng" là trang cũ, bộ nhớ hệ thống còn trống)
  --images <thư mục>   file chọn ảnh, mặc định content/images (SK-033)
  --image-cache <dir>  ảnh đã fetch, mặc định content/.images (chỉ đọc)
  --require-assets     mọi Image bắt buộc có ảnh (thiếu thì lỗi)
     build cũng chạy luật soạn theo nhóm tuổi như validate; có lỗi thì exit 1, không ghi gói.
     Ảnh lệch tỉ lệ khung của chỗ dùng (tools/content-cli/image-slots.json, SK-043): chỉ cảnh báo, gợi ý crop.

publish: SK-123, đẩy <pack>/remote của build --split lên Cloudflare R2 (API S3). Không có --confirm thì không bao giờ upload.
  node src/cli.ts publish [--pack <thư mục>] [--dry-run] [--out-dir <thư mục>] [--confirm] [--list] [--env <file>] [--concurrency <n>]
  --pack <thư mục>     gốc build tách gói (có remote/), mặc định content/.build/pack-split
  --dry-run            liệt kê file sẽ đẩy, file bỏ qua, tổng byte. Không có tools/content-cli/.env: không gọi mạng, coi như bucket trống.
                       Có .env: HEAD từng file để biết cái nào đã có trên bucket (chỉ đọc)
  --out-dir <thư mục>  chép remote/ thành cây y hệt bucket (phục vụ bằng python3 -m http.server); không cần .env, không gọi mạng
  --confirm            upload thật (cần .env). Thứ tự asset -> pack.json + files.json -> manifest cuối cùng; bỏ qua file đã có (HEAD theo tên)
  --list               in từng file, không chỉ tổng theo nhóm
  --env <file>         mặc định tools/content-cli/.env (R2_ACCOUNT_ID, R2_ACCESS_KEY_ID, R2_SECRET_ACCESS_KEY, R2_BUCKET, R2_PUBLIC_BASE_URL)
  --concurrency <n>    số request song song, mặc định 8

validate: kiểm file topic/lesson JSON bằng content-schema, rồi luật soạn theo nhóm tuổi
     (rules.<age_group>.authoring của --rules, SK-026). Mỗi dòng: <file> <JSON pointer> [<mã>] <thông báo>.
     Cảnh báo (age_dok_order, quiz_hard_run, quiz_last_item_hardest, age_words_en, choice_alt_missing, choice_alt_duplicate, choice_alt_reveals_prompt, format_not_rendered) không làm exit 1. Không ghi gì.
  --rules <file>       luật, mặc định content/rules.json
  --min-app-version <x.y.z>  bản app thấp nhất, mặc định ${DEFAULT_MIN_APP_VERSION} (format_not_rendered)

fetch-model: chỉ tải model Kokoro vào tools/content-cli/.models (tts cũng tự tải khi thiếu).

Exit 0 = xong, 1 = lỗi nội dung hoặc lỗi chạy, 2 = sai cách gọi.`;
}
const fullUsage = async () => usage(await ttsDefaults());

// `npm run tts -- <file>` runs in tools/content-cli; resolve relative paths against the
// directory the user typed the command in.
const userCwd = process.env.INIT_CWD ?? process.cwd();
const fromUser = (target: string) => path.resolve(userCwd, target);
const shown = (target: string) => {
  const relative = path.relative(userCwd, target);
  return relative && !relative.startsWith("..") && !path.isAbsolute(relative) ? relative : display(target);
};

const [command, ...rest] = process.argv.slice(2);

async function main(): Promise<number> {
  if (!command || command === "-h" || command === "--help" || command === "help") {
    console.log(await fullUsage());
    return command ? 0 : 2;
  }
  if (command === "tts") {
    const { DEFAULT_DTYPE, DEFAULT_VOICE, DEFAULT_VI_VOICE } = await ttsDefaults();
    const { isDtype } = await import("./tts/kokoro-model.ts");
    const { DEFAULT_VI_NUMBER_STYLE } = await import("./normalize/numbers-vi.ts");
    /** --vi-numbers: "sgk" = linh, nghìn, bốn (textbook, default); "nam" = lẻ, ngàn, tư (Southern). */
    const VI_NUMBER_STYLES = {
      sgk: DEFAULT_VI_NUMBER_STYLE,
      nam: { zeroTens: "lẻ", thousand: "ngàn", fourAfterTens: "tư" },
    } as const;
    let parsed;
    try {
      parsed = parseArgs({
        args: rest,
        allowPositionals: true,
        allowNegative: true,
        options: {
          out: { type: "string" },
          force: { type: "boolean", default: false },
          review: { type: "boolean", default: true },
          lang: { type: "string", default: "en" },
          cache: { type: "string" },
          "review-dir": { type: "string" },
          dtype: { type: "string", default: DEFAULT_DTYPE },
          voice: { type: "string" },
          "self-check": { type: "boolean", default: true },
          "max-variants": { type: "string", default: "4" },
          "vi-numbers": { type: "string", default: "sgk" },
          "check-passes": { type: "string", default: "2" },
          recheck: { type: "string", multiple: true, default: [] },
          "pin-variant": { type: "string", multiple: true, default: [] },
          "check-all": { type: "boolean", default: false },
          "cache-only": { type: "boolean", default: false },
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${await fullUsage()}`);
      return 2;
    }
    const { values, positionals } = parsed;
    if (values.help) {
      console.log(await fullUsage());
      return 0;
    }
    const maxVariants = Number(values["max-variants"]);
    if (!Number.isInteger(maxVariants) || maxVariants < 0 || maxVariants > 20) {
      console.error(`--max-variants ${values["max-variants"]} không hợp lệ (0–20).`);
      return 2;
    }
    const checkPasses = Number(values["check-passes"]);
    if (!Number.isInteger(checkPasses) || checkPasses < 1 || checkPasses > 8) {
      console.error(`--check-passes ${values["check-passes"]} không hợp lệ (1–8).`);
      return 2;
    }
    if (!Object.hasOwn(VI_NUMBER_STYLES, values["vi-numbers"])) {
      console.error(`--vi-numbers ${values["vi-numbers"]} không hợp lệ (sgk hoặc nam).`);
      return 2;
    }
    if (!values.out || positionals.length === 0) {
      console.error(`${!values.out ? "Thiếu --out." : "Thiếu file JSON."}\n\n${await fullUsage()}`);
      return 2;
    }
    if (values.lang !== "en" && values.lang !== "vi") {
      console.error(`--lang ${values.lang} không hợp lệ (en hoặc vi).`);
      return 2;
    }
    if (!isDtype(values.dtype)) {
      console.error(`--dtype ${values.dtype} không hợp lệ (fp32, fp16, q8).`);
      return 2;
    }
    const { runTts } = await import("./tts/command.ts");
    return runTts({
      files: positionals.map(fromUser),
      out: fromUser(values.out),
      lang: values.lang,
      force: values.force,
      review: values.review,
      cacheDir: values.cache ? fromUser(values.cache) : DEFAULT_AUDIO_DIR,
      reviewDir: values["review-dir"] ? fromUser(values["review-dir"]) : DEFAULT_REVIEW_DIR,
      dtype: values.dtype,
      voice: values.voice ?? (values.lang === "vi" ? DEFAULT_VI_VOICE : DEFAULT_VOICE),
      selfCheck: values["self-check"],
      maxVariants,
      checkPasses,
      recheck: values.recheck,
      pinVariants: values["pin-variant"],
      checkAll: values["check-all"],
      viNumbers: VI_NUMBER_STYLES[values["vi-numbers"] as keyof typeof VI_NUMBER_STYLES],
      cacheOnly: values["cache-only"],
      display: shown,
    });
  }
  if (command === "refresh") {
    const { DEFAULT_DTYPE } = await ttsDefaults();
    const { isDtype } = await import("./tts/kokoro-model.ts");
    const { DEFAULT_VI_NUMBER_STYLE } = await import("./normalize/numbers-vi.ts");
    let parsed;
    try {
      parsed = parseArgs({
        args: rest,
        allowPositionals: true,
        allowNegative: true,
        options: {
          synth: { type: "boolean", default: false },
          "self-check": { type: "boolean", default: true },
          "max-variants": { type: "string", default: "4" },
          "check-passes": { type: "string", default: "2" },
          dtype: { type: "string", default: DEFAULT_DTYPE },
          cache: { type: "string" },
          "json-dir": { type: "string" },
          "tts-dir": { type: "string" },
          rules: { type: "string" },
          "content-root": { type: "string" },
          "min-app-version": { type: "string", default: DEFAULT_MIN_APP_VERSION },
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${REFRESH_USAGE}`);
      return 2;
    }
    const { values, positionals } = parsed;
    if (values.help) {
      console.log(REFRESH_USAGE);
      return 0;
    }
    if (positionals.length === 0) {
      console.error(`Thiếu thư mục chủ đề hoặc file .md.\n\n${REFRESH_USAGE}`);
      return 2;
    }
    const maxVariants = Number(values["max-variants"]);
    const checkPasses = Number(values["check-passes"]);
    if (!Number.isInteger(maxVariants) || maxVariants < 0 || maxVariants > 20 || !Number.isInteger(checkPasses) || checkPasses < 1 || checkPasses > 8) {
      console.error("--max-variants (0–20) hoặc --check-passes (1–8) không hợp lệ.");
      return 2;
    }
    if (!isDtype(values.dtype)) {
      console.error(`--dtype ${values.dtype} không hợp lệ (fp32, fp16, q8).`);
      return 2;
    }
    if (!parseAppVersion(values["min-app-version"])) {
      console.error(`--min-app-version ${values["min-app-version"]} không hợp lệ (MAJOR.MINOR.PATCH, vd 0.1.0).`);
      return 2;
    }
    const { runRefresh } = await import("./tts/refresh.ts");
    const { DEFAULT_JSON_DIR } = await import("./markdown/command.ts");
    return runRefresh({
      inputs: positionals.map(fromUser),
      contentRoot: values["content-root"] ? fromUser(values["content-root"]) : undefined,
      rulesFile: values.rules ? fromUser(values.rules) : DEFAULT_RULES_FILE,
      minAppVersion: values["min-app-version"],
      jsonDir: values["json-dir"] ? fromUser(values["json-dir"]) : DEFAULT_JSON_DIR,
      ttsDir: values["tts-dir"] ? fromUser(values["tts-dir"]) : DEFAULT_REVIEW_DIR,
      cacheDir: values.cache ? fromUser(values.cache) : DEFAULT_AUDIO_DIR,
      synth: values.synth,
      selfCheck: values["self-check"],
      maxVariants,
      checkPasses,
      dtype: values.dtype,
      viNumbers: DEFAULT_VI_NUMBER_STYLE,
      cwd: userCwd,
      display: shown,
    });
  }
  if (command === "build") {
    let parsed;
    try {
      parsed = parseArgs({
        args: rest,
        allowPositionals: true,
        options: {
          out: { type: "string" },
          cache: { type: "string" },
          rules: { type: "string" },
          "min-app-version": { type: "string", default: DEFAULT_MIN_APP_VERSION },
          "require-lang": { type: "string", default: "en" },
          "audio-format": { type: "string", default: "caf" },
          "opus-cache": { type: "string" },
          "opus-jobs": { type: "string", default: "6" },
          "image-format": { type: "string", default: "webp" },
          "webp-cache": { type: "string" },
          "webp-jobs": { type: "string", default: "3" },
          "min-free-swap-gb": { type: "string", default: "0.5" },
          images: { type: "string" },
          "image-cache": { type: "string" },
          "require-assets": { type: "boolean", default: false },
          split: { type: "boolean", default: false },
          "bundle-topics": { type: "string" },
          "bundle-config": { type: "string" },
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${await fullUsage()}`);
      return 2;
    }
    const { values, positionals } = parsed;
    if (values.help) {
      console.log(await fullUsage());
      return 0;
    }
    if (positionals.length === 0) {
      console.error(`Thiếu file JSON (topic.json và các bài).\n\n${await fullUsage()}`);
      return 2;
    }
    const { runBuild } = await import("./build/command.ts");
    if (!parseAppVersion(values["min-app-version"])) {
      console.error(`--min-app-version ${values["min-app-version"]} không hợp lệ (MAJOR.MINOR.PATCH, vd 0.1.0).`);
      return 2;
    }
    const requireLangs = values["require-lang"].split(",").map((lang) => lang.trim()).filter(Boolean);
    if (requireLangs.length === 0 || requireLangs.some((lang) => lang !== "en" && lang !== "vi")) {
      console.error(`--require-lang ${values["require-lang"]} không hợp lệ (en, vi hoặc en,vi).`);
      return 2;
    }
    const audioFormat = values["audio-format"];
    if (audioFormat !== "caf" && audioFormat !== "m4a") {
      console.error(`--audio-format ${audioFormat} không hợp lệ (caf hoặc m4a).`);
      return 2;
    }
    const imageFormat = values["image-format"];
    if (imageFormat !== "webp" && imageFormat !== "jpeg") {
      console.error(`--image-format ${imageFormat} không hợp lệ (webp hoặc jpeg).`);
      return 2;
    }
    const webpJobs = Number(values["webp-jobs"]);
    if (!Number.isInteger(webpJobs) || webpJobs < 1 || webpJobs > 16) {
      console.error(`--webp-jobs ${values["webp-jobs"]} không hợp lệ (1–16).`);
      return 2;
    }
    const minFreeSwapGb = Number(values["min-free-swap-gb"]);
    if (!Number.isFinite(minFreeSwapGb) || minFreeSwapGb < 0) {
      console.error(`--min-free-swap-gb ${values["min-free-swap-gb"]} không hợp lệ (số >= 0).`);
      return 2;
    }
    const opusJobs = Number(values["opus-jobs"]);
    if (!Number.isInteger(opusJobs) || opusJobs < 1 || opusJobs > 32) {
      console.error(`--opus-jobs ${values["opus-jobs"]} không hợp lệ (1–32).`);
      return 2;
    }
    // SK-123: split build when any of --split / --bundle-topics / --bundle-config is given.
    let bundleTopics: string[] | undefined;
    if (values.split || values["bundle-topics"] !== undefined || values["bundle-config"] !== undefined) {
      if (values["bundle-topics"] !== undefined && values["bundle-config"] !== undefined) {
        console.error("--bundle-topics và --bundle-config không dùng cùng lúc.");
        return 2;
      }
      if (values["bundle-topics"] !== undefined) {
        bundleTopics = values["bundle-topics"].split(",").map((slug) => slug.trim()).filter(Boolean);
        if (bundleTopics.length === 0 || new Set(bundleTopics).size !== bundleTopics.length) {
          console.error(`--bundle-topics ${values["bundle-topics"]} không hợp lệ (danh sách slug, không trùng).`);
          return 2;
        }
      } else {
        const { loadBundleConfig, BUNDLE_CONFIG_FILE } = await import("./build/split.ts");
        try {
          bundleTopics = loadBundleConfig(values["bundle-config"] ? fromUser(values["bundle-config"]) : path.join(CLI_ROOT, BUNDLE_CONFIG_FILE));
        } catch (error) {
          console.error((error as Error).message);
          return 2;
        }
      }
    }
    return runBuild({
      bundleTopics,
      audioFormat,
      opusDir: values["opus-cache"] ? fromUser(values["opus-cache"]) : undefined,
      opusConcurrency: opusJobs,
      imageFormat,
      webpDir: values["webp-cache"] ? fromUser(values["webp-cache"]) : undefined,
      webpConcurrency: webpJobs,
      minFreeSwapGb,
      requireLangs: requireLangs as ("en" | "vi")[],
      files: positionals.map(fromUser),
      out: values.out ? fromUser(values.out) : bundleTopics ? DEFAULT_SPLIT_PACK_DIR : DEFAULT_PACK_DIR,
      cacheDir: values.cache ? fromUser(values.cache) : DEFAULT_AUDIO_DIR,
      rulesFile: values.rules ? fromUser(values.rules) : DEFAULT_RULES_FILE,
      minAppVersion: values["min-app-version"],
      selectionDir: values.images ? fromUser(values.images) : undefined,
      imageCacheDir: values["image-cache"] ? fromUser(values["image-cache"]) : undefined,
      requireAssets: values["require-assets"],
      display: shown,
    });
  }
  if (command === "publish") {
    let parsed;
    try {
      parsed = parseArgs({
        args: rest,
        allowPositionals: false,
        options: {
          pack: { type: "string" },
          "dry-run": { type: "boolean", default: false },
          "out-dir": { type: "string" },
          confirm: { type: "boolean", default: false },
          env: { type: "string" },
          list: { type: "boolean", default: false },
          concurrency: { type: "string", default: "8" },
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${await fullUsage()}`);
      return 2;
    }
    const { values } = parsed;
    if (values.help) {
      console.log(await fullUsage());
      return 0;
    }
    const concurrency = Number(values.concurrency);
    if (!Number.isInteger(concurrency) || concurrency < 1 || concurrency > 32) {
      console.error(`--concurrency ${values.concurrency} không hợp lệ (1–32).`);
      return 2;
    }
    const { runPublish } = await import("./publish/command.ts");
    return runPublish({
      pack: values.pack ? fromUser(values.pack) : DEFAULT_SPLIT_PACK_DIR,
      dryRun: values["dry-run"],
      confirm: values.confirm,
      outDir: values["out-dir"] ? fromUser(values["out-dir"]) : undefined,
      envFile: values.env ? fromUser(values.env) : path.join(CLI_ROOT, ".env"),
      list: values.list,
      concurrency,
      display: shown,
    });
  }
  if (command === "images") {
    const [sub, ...args] = rest;
    if (!sub || sub === "-h" || sub === "--help" || sub === "help") {
      console.log(IMAGES_USAGE);
      return sub ? 0 : 2;
    }
    if (sub !== "search" && sub !== "fetch" && sub !== "check") {
      console.error(`images ${sub}: lệnh lạ (search, fetch hoặc check).\n\n${IMAGES_USAGE}`);
      return 2;
    }
    let parsed;
    try {
      parsed = parseArgs({
        args,
        allowPositionals: true,
        options:
          sub === "search"
            ? {
                key: { type: "string", multiple: true, default: [] },
                "per-image": { type: "string", default: "6" },
                refresh: { type: "boolean", default: false },
                "cache-only": { type: "boolean", default: false },
                sources: { type: "string", default: "commons,openverse" },
                out: { type: "string" },
                images: { type: "string" },
                "content-root": { type: "string" },
                rules: { type: "string" },
                help: { type: "boolean", short: "h", default: false },
              }
            : {
                force: { type: "boolean", default: false },
                larger: { type: "boolean", default: false },
                strict: { type: "boolean", default: false },
                cache: { type: "string" },
                rules: { type: "string" },
                help: { type: "boolean", short: "h", default: false },
              },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${IMAGES_USAGE}`);
      return 2;
    }
    const { values, positionals } = parsed as { values: Record<string, string | string[] | boolean | undefined>; positionals: string[] };
    if (values.help) {
      console.log(IMAGES_USAGE);
      return 0;
    }
    if (positionals.length === 0) {
      console.error(`Thiếu ${sub === "search" ? "file bài .md hoặc thư mục chủ đề" : "file chọn ảnh .json hoặc thư mục"}.\n\n${IMAGES_USAGE}`);
      return 2;
    }
    const { nodeHttp, DEFAULT_SEARCH_DIR, searchCacheDir } = await import("./images/net.ts");
    const quotaFile = path.join(searchCacheDir(DEFAULT_SEARCH_DIR), "openverse-usage.json");
    if (sub === "check") {
      const { runImagesCheck } = await import("./images/check.ts");
      const { DEFAULT_IMAGE_CACHE_DIR } = await import("./images/cache.ts");
      return runImagesCheck({
        inputs: positionals.map(fromUser),
        cacheDir: typeof values.cache === "string" ? fromUser(values.cache) : DEFAULT_IMAGE_CACHE_DIR,
        display: shown,
        rulesFile: typeof values.rules === "string" ? fromUser(values.rules) : DEFAULT_RULES_FILE,
        strict: values.strict === true,
      });
    }
    if (sub === "fetch") {
      const { runImagesFetch } = await import("./images/fetch.ts");
      const { DEFAULT_IMAGE_CACHE_DIR } = await import("./images/cache.ts");
      return runImagesFetch({
        inputs: positionals.map(fromUser),
        cacheDir: typeof values.cache === "string" ? fromUser(values.cache) : DEFAULT_IMAGE_CACHE_DIR,
        force: values.force === true,
        larger: values.larger === true,
        http: nodeHttp,
        quotaFile,
        display: shown,
        rulesFile: typeof values.rules === "string" ? fromUser(values.rules) : DEFAULT_RULES_FILE,
      });
    }
    const perImage = Number(values["per-image"]);
    if (!Number.isInteger(perImage) || perImage < 1 || perImage > 12) {
      console.error(`--per-image ${values["per-image"]} không hợp lệ (1–12).`);
      return 2;
    }
    const sources = String(values.sources).split(",").map((name) => name.trim()).filter(Boolean);
    if (sources.length === 0 || sources.some((name) => name !== "commons" && name !== "openverse")) {
      console.error(`--sources ${values.sources} không hợp lệ (commons, openverse hoặc commons,openverse).`);
      return 2;
    }
    if (values.refresh === true && values["cache-only"] === true) {
      console.error("--refresh và --cache-only không đi cùng nhau.");
      return 2;
    }
    if (positionals.some((target) => target.toLowerCase().endsWith(".json"))) {
      console.error("images search đọc bài markdown (.md) hoặc thư mục chủ đề, không đọc .json.");
      return 2;
    }
    const { runImagesSearch } = await import("./images/search.ts");
    const { DEFAULT_SELECTION_DIR } = await import("./images/selection.ts");
    const out = typeof values.out === "string" ? fromUser(values.out) : DEFAULT_SEARCH_DIR;
    return runImagesSearch({
      inputs: positionals.map(fromUser),
      contentRoot: typeof values["content-root"] === "string" ? fromUser(values["content-root"]) : undefined,
      rulesFile: typeof values.rules === "string" ? fromUser(values.rules) : DEFAULT_RULES_FILE,
      minAppVersion: DEFAULT_MIN_APP_VERSION,
      out,
      selectionDir: typeof values.images === "string" ? fromUser(values.images) : DEFAULT_SELECTION_DIR,
      perImage,
      keys: values.key as string[],
      refresh: values.refresh === true,
      cacheOnly: values["cache-only"] === true,
      sources: { commons: sources.includes("commons"), openverse: sources.includes("openverse") },
      http: nodeHttp,
      quotaFile: path.join(searchCacheDir(out), "openverse-usage.json"),
      display: shown,
    });
  }
  if (command === "validate" || command === "import" || command === "ids") {
    let parsed;
    try {
      parsed = parseArgs({
        args: rest,
        allowPositionals: true,
        options: {
          rules: { type: "string" },
          "min-app-version": { type: "string", default: DEFAULT_MIN_APP_VERSION },
          "content-root": { type: "string" },
          ...(command === "import" ? { out: { type: "string" as const } } : {}),
          ...(command === "validate"
            ? { "key-points": { type: "boolean" as const, default: false }, "topic-rules": { type: "string" as const, default: "on" }, "topic-summary": { type: "boolean" as const, default: false } }
            : {}),
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${MD_USAGE}`);
      return 2;
    }
    const { values, positionals } = parsed;
    if (values.help) {
      console.log(MD_USAGE);
      return 0;
    }
    if (positionals.length === 0) {
      console.error(`Thiếu thư mục hoặc file .md${command === "validate" ? " (hoặc các file .json: topic.json và các bài)" : ""}.\n\n${MD_USAGE}`);
      return 2;
    }
    if (!parseAppVersion(values["min-app-version"])) {
      console.error(`--min-app-version ${values["min-app-version"]} không hợp lệ (MAJOR.MINOR.PATCH, vd 0.1.0).`);
      return 2;
    }
    // .json = the JSON validate of SK-026 (unchanged); .md or a folder = markdown (SK-027).
    const json = positionals.filter((target) => target.toLowerCase().endsWith(".json"));
    const markdown = positionals.filter((target) => !target.toLowerCase().endsWith(".json"));
    if (json.length > 0 && markdown.length > 0) {
      console.error(`Không trộn file .json với file .md hay thư mục trong một lần gọi: ${json.join(", ")} và ${markdown.join(", ")}. Gọi riêng từng loại.`);
      return 2;
    }
    const other = markdown.filter((target) => /\.[A-Za-z0-9]+$/.test(path.basename(target)) && !target.toLowerCase().endsWith(".md"));
    if (other.length > 0) {
      console.error(`${command} chỉ đọc file .md hoặc thư mục${command === "validate" ? " (hoặc .json)" : ""}: ${other.join(", ")}`);
      return 2;
    }
    if (json.length > 0) {
      if (command !== "validate") {
        console.error(`${command} chỉ đọc markdown (.md hoặc thư mục chủ đề), không đọc ${json.join(", ")}.\n\n${MD_USAGE}`);
        return 2;
      }
      if (values["content-root"]) {
        console.error("--content-root chỉ dùng với markdown.");
        return 2;
      }
      // SK-185: report-index.json of a pack (catalog/v1/): structure only; build checks it against the lessons it read.
      const reportIndexes = json.filter((target) => path.basename(target) === "report-index.json");
      if (reportIndexes.length > 0) {
        if (reportIndexes.length !== json.length) {
          console.error(`report-index.json kiểm riêng, không trộn với file json khác: ${json.join(", ")}.`);
          return 2;
        }
        const { checkReportIndex, issueLine } = await import("./build/report-index.ts");
        const { readFileSync } = await import("node:fs");
        let failed = 0;
        for (const target of reportIndexes.map(fromUser)) {
          let parsed: unknown;
          try {
            parsed = JSON.parse(readFileSync(target, "utf8"));
          } catch (error) {
            console.error(`${shown(target)} / không đọc được: ${(error as Error).message}`);
            failed++;
            continue;
          }
          const issues = checkReportIndex(parsed);
          for (const issue of issues) console.error(issueLine(shown(target), issue));
          const lessonCount = Object.keys((parsed as { lessons?: object } | null)?.lessons ?? {}).length;
          console.log(`${shown(target)}: ${issues.length === 0 ? `hợp lệ · ${lessonCount} bài` : `${issues.length} lỗi`}`);
          if (issues.length > 0) failed++;
        }
        return failed > 0 ? 1 : 0;
      }
      const syllabus = json.filter((target) => path.basename(target) === "syllabus.json");
      if (syllabus.length > 0) {
        console.error(`${syllabus.join(", ")}: syllabus.json được kiểm khi validate thư mục chứa nó, để đối chiếu id với markdown (vd: validate content).`);
        return 2;
      }
      const { runValidate } = await import("./validate/command.ts");
      return runValidate({
        files: positionals.map(fromUser),
        rulesFile: values.rules ? fromUser(values.rules) : DEFAULT_RULES_FILE,
        minAppVersion: values["min-app-version"],
        display: shown,
      });
    }
    const markdownCommand = await import("./markdown/command.ts");
    const options = {
      inputs: positionals.map(fromUser),
      contentRoot: values["content-root"] ? fromUser(values["content-root"]) : undefined,
      rulesFile: values.rules ? fromUser(values.rules) : DEFAULT_RULES_FILE,
      minAppVersion: values["min-app-version"],
      cwd: userCwd,
      display: shown,
    };
    if (command === "validate") {
      const flags = values as { "key-points"?: boolean; "topic-rules"?: string; "topic-summary"?: boolean };
      if (flags["topic-rules"] !== "on" && flags["topic-rules"] !== "off") {
        console.error(`--topic-rules ${flags["topic-rules"]} không hợp lệ: on hoặc off (vd --topic-rules=off).`);
        return 2;
      }
      return markdownCommand.runMarkdownValidate({ ...options, keyPoints: flags["key-points"] === true, topicRules: flags["topic-rules"] === "on", topicSummary: flags["topic-summary"] === true });
    }
    if (command === "ids") return markdownCommand.runIds(options);
    const out = (values as { out?: string }).out;
    return markdownCommand.runImport({ ...options, out: out ? fromUser(out) : markdownCommand.DEFAULT_JSON_DIR });
  }
  if (command === "ui-voice") {
    const [sub, ...args] = rest;
    if (!sub || sub === "-h" || sub === "--help" || sub === "help") {
      console.log(UI_VOICE_USAGE);
      return sub ? 0 : 2;
    }
    if (sub !== "build") {
      console.error(`Lệnh ui-voice lạ: ${sub}\n\n${UI_VOICE_USAGE}`);
      return 2;
    }
    let parsed;
    try {
      parsed = parseArgs({
        args,
        allowPositionals: false,
        allowNegative: true,
        options: {
          source: { type: "string" },
          out: { type: "string" },
          cache: { type: "string" },
          lang: { type: "string", default: "en,vi" },
          force: { type: "boolean", default: false },
          review: { type: "boolean", default: true },
          "review-dir": { type: "string" },
          "self-check": { type: "boolean", default: true },
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${UI_VOICE_USAGE}`);
      return 2;
    }
    const { values } = parsed;
    if (values.help) {
      console.log(UI_VOICE_USAGE);
      return 0;
    }
    const langs = [...new Set(values.lang.split(",").map((lang) => lang.trim()).filter(Boolean))];
    if (langs.length === 0 || langs.some((lang) => lang !== "en" && lang !== "vi")) {
      console.error(`--lang ${values.lang} không hợp lệ (en, vi hoặc en,vi).`);
      return 2;
    }
    const uiVoice = await import("./ui-voice/command.ts");
    return uiVoice.runUiVoiceBuild({
      source: values.source ? fromUser(values.source) : uiVoice.DEFAULT_UI_VOICE_SOURCE,
      out: values.out ? fromUser(values.out) : uiVoice.DEFAULT_UI_VOICE_OUT,
      cacheDir: values.cache ? fromUser(values.cache) : DEFAULT_AUDIO_DIR,
      langs: langs as ("en" | "vi")[],
      force: values.force,
      review: values.review,
      reviewDir: values["review-dir"] ? fromUser(values["review-dir"]) : uiVoice.DEFAULT_UI_VOICE_REVIEW_DIR,
      selfCheck: values["self-check"],
      display: shown,
    });
  }
  if (command === "quiz") {
    const [sub, ...args] = rest;
    if (!sub || sub === "-h" || sub === "--help" || sub === "help") {
      console.log(QUIZ_USAGE);
      return sub ? 0 : 2;
    }
    if (sub !== "audit") {
      console.error(`quiz ${sub}: lệnh lạ (audit; plan, check, report thuộc SK-083).\n\n${QUIZ_USAGE}`);
      return 2;
    }
    let parsed;
    try {
      parsed = parseArgs({
        args,
        allowPositionals: true,
        options: {
          all: { type: "boolean", default: false },
          "content-root": { type: "string" },
          rules: { type: "string" },
          out: { type: "string" },
          force: { type: "boolean", default: false },
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${QUIZ_USAGE}`);
      return 2;
    }
    const { values, positionals } = parsed;
    if (values.help) {
      console.log(QUIZ_USAGE);
      return 0;
    }
    if (values.all === (positionals.length > 0)) {
      console.error(`${values.all ? "--all không đi cùng thư mục chủ đề." : "Thiếu thư mục chủ đề (hoặc --all)."}\n\n${QUIZ_USAGE}`);
      return 2;
    }
    if (positionals.some((target) => /\.[A-Za-z0-9]+$/.test(path.basename(target)))) {
      console.error(`quiz audit đọc thư mục chủ đề, không đọc file: ${positionals.join(", ")}`);
      return 2;
    }
    const { runQuizAudit, DEFAULT_AUDIT_DIR, DEFAULT_AUDIT_CONTENT_ROOT } = await import("./quiz/command.ts");
    return runQuizAudit({
      inputs: positionals.map(fromUser),
      all: values.all,
      contentRoot: values["content-root"] ? fromUser(values["content-root"]) : DEFAULT_AUDIT_CONTENT_ROOT,
      rulesFile: values.rules ? fromUser(values.rules) : DEFAULT_RULES_FILE,
      out: values.out ? fromUser(values.out) : DEFAULT_AUDIT_DIR,
      force: values.force,
      display: shown,
      command: ["quiz audit", ...(values.all ? ["--all"] : positionals), ...(values.force ? ["--force"] : [])].join(" "),
    });
  }
  if (command === "terms") {
    let parsed;
    try {
      parsed = parseArgs({
        args: rest,
        allowPositionals: true,
        options: {
          group: { type: "string" },
          below: { type: "boolean", default: false },
          unbold: { type: "string" },
          json: { type: "boolean", default: false },
          "unknown-limit": { type: "string", default: "40" },
          out: { type: "string" },
          "content-root": { type: "string" },
          help: { type: "boolean", short: "h", default: false },
        },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${TERMS_USAGE}`);
      return 2;
    }
    const { values, positionals } = parsed;
    if (values.help) {
      console.log(TERMS_USAGE);
      return 0;
    }
    const limit = Number(values["unknown-limit"]);
    if (!Number.isInteger(limit) || limit < 0) {
      console.error(`--unknown-limit ${values["unknown-limit"]} không hợp lệ (số nguyên từ 0).`);
      return 2;
    }
    const { UNBOLD_SCOPES } = await import("./terms/lexicon.ts");
    if (values.unbold !== undefined && !(UNBOLD_SCOPES as readonly string[]).includes(values.unbold)) {
      console.error(`--unbold ${values.unbold} không hợp lệ: ${UNBOLD_SCOPES.join(", ")}.`);
      return 2;
    }
    const other = positionals.filter((target) => /\.[A-Za-z0-9]+$/.test(path.basename(target)) && !target.toLowerCase().endsWith(".md"));
    if (other.length > 0) {
      console.error(`terms chỉ đọc file .md hoặc thư mục: ${other.join(", ")}`);
      return 2;
    }
    const { runTerms } = await import("./terms/command.ts");
    return runTerms({
      inputs: positionals.map(fromUser),
      contentRoot: values["content-root"] ? fromUser(values["content-root"]) : undefined,
      group: values.group,
      below: values.below,
      unbold: values.unbold as import("./terms/lexicon.ts").UnboldScope | undefined,
      json: values.json,
      out: values.out ? fromUser(values.out) : undefined,
      unknownLimit: limit,
      display: shown,
    });
  }
  if (command === "asr-flags") {
    let parsed;
    try {
      parsed = parseArgs({
        args: rest,
        allowPositionals: true,
        options: { out: { type: "string" }, table: { type: "string" }, help: { type: "boolean", short: "h", default: false } },
      });
    } catch (error) {
      console.error(`${(error as Error).message}\n\n${ASR_FLAGS_USAGE}`);
      return 2;
    }
    const { values, positionals } = parsed;
    if (values.help) {
      console.log(ASR_FLAGS_USAGE);
      return 0;
    }
    if (positionals.length === 0) {
      console.error(`Thiếu file báo cáo hoặc log.\n\n${ASR_FLAGS_USAGE}`);
      return 2;
    }
    const { runAsrFlags } = await import("./tts/asr-flags.ts");
    return runAsrFlags({
      inputs: positionals.map(fromUser),
      out: values.out ? fromUser(values.out) : undefined,
      table: values.table ? fromUser(values.table) : undefined,
      display: shown,
    });
  }
  if (command === "fetch-model") {
    const { DEFAULT_DTYPE, ensureModel, isDtype } = await import("./tts/kokoro-model.ts");
    const { values } = parseArgs({ args: rest, options: { dtype: { type: "string", default: DEFAULT_DTYPE } } });
    if (!isDtype(values.dtype)) {
      console.error(`--dtype ${values.dtype} không hợp lệ (fp32, fp16, q8).`);
      return 2;
    }
    const { downloaded } = await ensureModel(values.dtype, (line) => console.log(line));
    console.log(downloaded ? `Đã tải ${downloaded} file.` : `Model ${values.dtype} đã có đủ, không tải gì.`);
    return 0;
  }
  console.error(`Lệnh lạ: ${command}\n\n${await fullUsage()}`);
  return 2;
}

try {
  process.exitCode = await main();
} catch (error) {
  console.error(`Lỗi: ${(error as Error).stack ?? error}`);
  process.exitCode = 1;
}
