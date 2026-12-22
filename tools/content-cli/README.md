# content-cli

CLI cho pipeline nội dung của Science Kids ở MVP (technical-plan.md B8.0). Hiện có ba lệnh: `tts` sinh clip giọng đọc cho mọi chuỗi `Spoken` của file topic/lesson, chạy trên máy, rồi ghi bản sao JSON có `audio.en` / `audio.vi`: tiếng Anh bằng **Kokoro-82M v1.0** ([SK-014](../../docs/backlog/SK-014-content-cli-tts-en.md)), tiếng Việt bằng **VieNeu-TTS v3 Turbo**, giọng Kim Thanh ([SK-024](../../docs/backlog/SK-024-content-cli-tts-vi.md), mục "Tiếng Việt" bên dưới); `build` gói topic, bài và clip thành thư mục gói nội dung có manifest và sha256 cho app nhúng ([SK-015](../../docs/backlog/SK-015-content-cli-build-pack.md)); `validate` kiểm file JSON bằng content-schema rồi theo luật soạn của nhóm tuổi ([SK-026](../../docs/backlog/SK-026-quiz-formats-by-age.md), mục "validate: luật theo nhóm tuổi" bên dưới). `validate`, `import`, `ids` đọc thẳng bài markdown của biên tập, báo lỗi theo file và số dòng, ghi JSON schema v1 và điền id ([SK-027](../../docs/backlog/SK-027-content-cli-import-markdown.md), mục "Markdown: validate, import, ids" bên dưới). `publish` đẩy gói tách (`build --split`) lên Cloudflare R2 ([SK-123](../../docs/backlog/SK-123-pack-split-r2-publish.md), mục "Tách gói và publish lên R2"). Lệnh `assets` làm sau.

## Cần có

- macOS: `afconvert`, `afinfo` có sẵn trong hệ điều hành (mã hoá AAC, đo thời lượng, ghép file nghe thử).
- Node `^22.18.0` hoặc `>= 23.6.0`. Code `.ts` chạy thẳng nhờ type stripping, không có bước build.
- Khoảng 330 MB trống cho model (bản fp32).

## Cài đặt

```sh
cd tools/content-cli
npm install
```

npm 11 sẽ báo `allow-scripts` cho `onnxruntime-node`, `sharp`, `protobufjs`. Không cần cho phép: trên macOS, thư viện ONNX Runtime đã nằm sẵn trong gói npm (script chỉ tải bản CUDA cho Linux), `sharp` chỉ dùng cho ảnh, `protobufjs` chỉ in thông báo.

`npm audit` báo lỗ hổng mức high ở `sharp` (thư viện ảnh, phụ thuộc của transformers.js). CLI không xử lý ảnh nên không chạm tới phần đó.

## Tải model

Lần chạy `tts` đầu tiên tự tải model nếu thiếu. Muốn tải trước:

```sh
npm run fetch-model                 # bản fp32 (mặc định), 325,5 MB
npm run fetch-model -- --dtype q8   # bản q8, 92,4 MB, nếu muốn thử
```

Model đặt ở `tools/content-cli/.models/onnx-community/Kokoro-82M-v1.0-ONNX/` (ngoài git). Đây là **lần duy nhất** CLI dùng mạng. Các URL được tải, cùng một commit đã ghim (`1939ad2a8e416c0acfeecc08a694d14ef25f2231`, 08/02/2025):

```
https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231/config.json
https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231/tokenizer.json
https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231/tokenizer_config.json
https://huggingface.co/onnx-community/Kokoro-82M-v1.0-ONNX/resolve/1939ad2a8e416c0acfeecc08a694d14ef25f2231/onnx/model.onnx
```

Mỗi file được kiểm kích thước và sha256 (ghi trong `src/tts/kokoro-model.ts`) trước khi dùng; sai thì xoá và báo lỗi. Giọng `af_heart.bin` có sẵn trong gói npm `kokoro-js`, không tải riêng. Khi sinh clip, transformers.js chạy với `allowRemoteModels = false`, chỉ đọc file trong `.models/`.

Model Kokoro-82M và `kokoro-js` dùng giấy phép Apache-2.0, dùng thương mại được.

## Chạy

```sh
cd tools/content-cli
npm run tts -- ../../packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh/topic.json \
               ../../packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json \
               --out ../../content/.build/tts/discoverer/an-uong-lanh-manh
```

Hoặc `node src/cli.ts tts <file.json>... --out <thư mục>`. Đường dẫn tương đối tính từ thư mục bạn gõ lệnh.

Lệnh làm theo thứ tự:

1. Kiểm input bằng `packages/content-schema` (Ajv + zod + kiểm chéo, như `validate.mjs`). Input sai thì dừng, exit 1. Chạy bài lẻ thì đưa kèm `topic.json` của chủ đề.
2. Lấy mọi chuỗi `Spoken` theo JSON Schema: chỗ nào schema `$ref` tới `common.schema.json#/$defs/Spoken` (đi theo `$ref`, `allOf`, `if/then`, `properties`, `additionalProperties`, `items`…), không đoán theo tên trường. `Text` (alt của hình, `recall_from.note`, `statement`/`correction` của misconception) không được đọc.
3. Chuẩn hoá chữ EN (xem dưới). Chữ sau chuẩn hoá là thứ được băm và được đọc. Chuỗi trùng nhau dùng chung một clip.
4. Clip đã có trong cache thì dùng lại; chưa có thì sinh: Kokoro (24 kHz) → WAV 16-bit → `afconvert` ra M4A AAC mono 64 kbps CBR.
5. Ghi bản sao từng file input vào `--out`, giữ nguyên cấu trúc, mỗi `Spoken` có thêm `audio.en` = **sha256 của bytes file m4a** (`AssetHash` của SK-001). `audio.vi` không đụng tới. File nguồn không bao giờ bị ghi đè (lệnh từ chối nếu `--out` là thư mục nguồn).
6. Kiểm lại bản sao bằng content-schema, in báo cáo, ghi `content/.audio/report-<chủ đề>-<số bài>.json`.
7. Với mỗi bài trong input: ghép file nghe thử `content/.build/tts/review-<số bài>.m4a` + `.txt`.

Tuỳ chọn:

| Cờ | Ý nghĩa |
| --- | --- |
| `--out <thư mục>` | Nơi ghi bản sao JSON (bắt buộc) |
| `--force` | Sinh lại mọi clip, bỏ qua cache |
| `--no-review` | Không ghép file nghe thử |
| `--cache <thư mục>` | Cache clip, mặc định `content/.audio` |
| `--review-dir <thư mục>` | Nơi ghi file nghe thử, mặc định `content/.build/tts` |
| `--dtype fp32\|fp16\|q8` | Bản model, mặc định `fp32` |
| `--voice <giọng>` | Giọng Kokoro, mặc định `af_heart` |
| `--lang en` | Thứ tiếng; MVP chỉ có `en` |

Exit `0` = xong, `1` = lỗi nội dung hoặc lỗi chạy, `2` = sai cách gọi.

## Cache

```
content/.audio/                  (ngoài git)
├── en/<khoá>.m4a                một clip cho mỗi chuỗi EN đã chuẩn hoá
├── vi/<khoá>.m4a                một clip cho mỗi chuỗi VI đã chuẩn hoá (SK-024)
├── index.json                   theo khoá: sha256 bytes m4a, số byte, thời lượng ms, chữ đã chuẩn hoá, model, giọng, ngày sinh
└── report-<chủ đề>-<nn>[-vi].json  báo cáo lần chạy gần nhất của bài đó
```

- **Khoá** = sha256 của JSON chuẩn tắc gồm: chữ đã chuẩn hoá, thứ tiếng, model id + commit + dtype + sha256 file model, giọng + sha256 file giọng, tốc độ, sample rate, phiên bản `kokoro-js` / transformers.js / onnxruntime-node / phonemizer, cách xử lý ô trống, và tham số mã hoá (`afconvert`, AAC, 1 kênh, 64000 bps, CBR, quality 127). Đổi bất kỳ thứ gì trong đó thì clip tương ứng sinh lại ở lần chạy sau; không cần xoá tay.
- **Tên file là khoá** (theo input) để chạy lại không phải sinh hay băm lại. **`audio.en` là sha256 của bytes** (theo nội dung). SK-015 chép clip vào gói thành `assets/<sha256>.m4a`, tra `index.json` để biết khoá nào ứng với hash nào.
- Dùng lại khi khoá có trong `index.json` và file còn đúng số byte. Có file mà mất dòng trong `index.json` thì đọc lại file (không sinh lại).
- EN: `afconvert` ghi thời điểm tạo vào file m4a, nên **sinh lại cùng một câu cho ra bytes khác, hash khác**. Chạy lại bình thường không đổi gì; chỉ `--force` hoặc xoá cache mới làm đổi `audio.en`. VI xoá ngày giờ nên sinh lại ra cùng hash (mục "Tiếng Việt").

Xoá cache:

```sh
rm -rf content/.audio                    # toàn bộ clip, lần sau sinh lại hết (~1 phút cho bài 1)
rm content/.audio/en/<khoá>.m4a          # một clip, lần sau chỉ sinh lại clip đó
rm -rf tools/content-cli/.models         # model, lần sau tải lại
```

## Chuẩn hoá EN (`src/normalize/en.ts`)

| Luật | Ví dụ |
| --- | --- |
| Ô trống `{1}`, `{2}`… của `fill_blank_bank` thành quãng ngắt, **không** đọc "one" | `need food, water and {1} to live.` → `need food, water and … to live.` |
| Số nguyên, kiểu Anh có "and" | `105` → `one hundred and five`, `1,250` → `one thousand two hundred and fifty` |
| Năm sau từ báo (`in`, `since`, `from`, `until`, `by`, `before`, `after`, `around`, `during`, `year`…) và trước `BC`/`AD`; thập niên | `in 1990` → `in nineteen ninety`, `in 2026` → `in twenty twenty-six`, `1990s` → `nineteen nineties` |
| Số 4 chữ số đứng một mình: đọc số đếm và **cảnh báo** để biên tập thêm từ báo nếu là năm | `It was 1990.` → cảnh báo `maybe_year` |
| Số thứ tự | `1st` → `first`, `22nd` → `twenty-second` |
| Thập phân, phân số, khoảng, số âm, giờ, phần trăm, đơn vị sau số | `1.5 kg` → `one point five kilograms`, `3/4` → `three quarters`, `5-7` → `five to seven`, `-5°C` → `minus five degrees Celsius`, `7:30` → `seven thirty`, `50%` → `fifty percent` |
| Ký hiệu và viết tắt đọc đầy đủ | `&` → `and`, `+` → `plus`, `=` → `equals`, `e.g.` → `for example` |
| Không đọc được thì **cảnh báo**, không đoán: `/` ngoài phân số, chữ viết tắt in hoa (`DNA`), chữ số còn sót (`H2O`), ký tự ngoài tiếng Anh | |
| Bỏ khoảng trắng thừa, bỏ khoảng trắng trước dấu câu | |

Cảnh báo in ở cuối báo cáo kèm file và JSON pointer; biên tập sửa cách viết trong markdown.

**Ô trống.** Kokoro đọc `…` giữa câu chỉ ngắt khoảng 0,27 s, như một dấu phẩy, nên trẻ không nhận ra có chỗ trống. CLI tách câu tại ô trống, đọc từng phần (phần trước giữ `…` để giọng ngừng lửng), rồi nối lại: khoảng lặng ở mép hai đoạn tạo quãng ngắt khoảng 0,8 s. Ô trống đứng đầu câu thì chèn 0,6 s lặng. Cách này nằm trong khoá cache.

## File nghe thử

`content/.build/tts/review-01.m4a`: 10 câu và toàn bộ từ vựng (từ + câu ví dụ), cách nhau 0,7 s. `review-01.txt` ghi thứ tự, mốc giây, `file#JSON pointer`, chữ EN và chữ đã đọc nếu khác. 10 câu chọn theo luật chung (`src/tts/review.ts`): tiêu đề bài, `objective`, `key_points` đầu, câu điền từ của câu khởi động và câu quiz `fill_blank_bank` đầu tiên, lời nhân vật ở câu `true_false` có `speaker`, `hint` của câu điền từ quiz, `explanation_correct` câu 1, lời nhắn mâm cơm `balanced`, nhãn `instruction` của câu misconception.

## build: gói nội dung

```sh
cd tools/content-cli
npm run build -- ../../content/.build/tts/discoverer/an-uong-lanh-manh/topic.json \
                 ../../content/.build/tts/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json \
                 --out ../../content/.build/pack
```

Hoặc `node src/cli.ts build <topic.json> <lesson.json>... [--out <thư mục>]`. Input là **JSON đầu ra của `tts`** (có `audio.en`), không phải fixture gốc. Chạy mất dưới 1 giây, không dùng mạng, không cần model. Ảnh (SK-033) lấy từ file chọn ảnh `content/images/…` và cache `content/.images/` do `images fetch` ghi (mục "Ảnh: images search, chọn, images fetch"); hình ghép và hình tự vẽ là file trong repo (`content/images/composed/…`, `content/images/own/…`), cũng đi qua `images fetch`.

Lệnh làm theo thứ tự, và chỉ ghi khi mọi bước kiểm đều qua:

1. Kiểm input bằng `validateDocuments` của `packages/content-schema` (Ajv + zod + kiểm chéo). Cần ít nhất một `topic.json`; bài nào cũng phải có topic của nó trong input.
2. Đọc `content/rules.json`, kiểm theo `schema/rules.schema.json`. Rồi chạy luật soạn theo nhóm tuổi như `validate` (SK-026): lỗi in cùng dòng `<file> <pointer> [<mã>] <thông báo>` và chặn build; cảnh báo in ở mục Cảnh báo. Ở `build`, `format_not_rendered` là **lỗi**. Nhóm tuổi của chủ đề không có trong file, hoặc không có `authoring`, thì báo `age_rules_missing`.
3. Tìm mọi `AssetHash` theo JSON Schema (như cách `tts` tìm `Spoken`):
   - mọi `Spoken` phải có `audio.en`;
   - mỗi `audio.<lang>` phải có clip trong cache: có dòng trong `index.json` với `sha256` đó, file còn, và sha256 thật của bytes file đúng bằng hash (không có hash trùng mà khác nội dung);
   - `Image.asset` viết sẵn trong nội dung là lỗi: `asset` do build điền (bước 3b);
   - `AssetHash` ở chỗ khác thì báo lỗi.
3b. Ảnh (SK-033): với mỗi `Image`, tìm khoá hình của nó trong file chọn ảnh của bài (`--images`, mặc định `content/images/<age_group>/<topic_slug>/<lesson_slug>.json`), theo `same_as` (cả sang bài khác), rồi lấy ảnh trong cache (`--image-cache`, mặc định `content/.images`). Lỗi khi: ảnh đã chọn chưa có trong cache (chưa `images fetch`), file chọn ảnh ghi nguồn/giấy phép/tác giả/tên khác lúc fetch, bytes trong cache không khớp sha256, `same_as` trỏ sai, file chọn ảnh sai định dạng. Hình chưa chọn thì để trống (app vẽ hình giữ chỗ); `--require-assets` biến mỗi hình chưa có ảnh thành một lỗi. Hình tự vẽ (mục "Hình tự vẽ") chưa có file, chưa fetch, file sửa sau lần fetch, hoặc `title`/`method` đổi: lỗi (mục `own` nghĩa là hình đã vẽ xong). Khoá trong file chọn ảnh không còn hình nào trong bài: cảnh báo. Một ảnh dùng ở nhiều chỗ chỉ thành một file.
4. Tạo `pack.json` cho từng chủ đề: topic và các bài của nó (theo `order`), **bỏ `brief` của mọi `Image`** (SK-001) và điền `image.asset` của hình đã có ảnh. Kiểm lại nội dung gói bằng content-schema.
5. Ghi gói vào một thư mục tạm cạnh `--out`, kiểm lại sha256 và size của từng file, rồi thay cả `--out` bằng thư mục đó.

Lỗi in mỗi dòng `<file> <JSON pointer> <thông báo>`, ví dụ `…/01-thuc-an-cho-ta-nhung-gi.json /quiz/1/hint/audio/en thiếu clip en: …`. Bài hoặc topic có `ai_draft: true` thì in cảnh báo, vẫn build. Cảnh báo hình của validate (`image_missing`, `image_brief_keywords`) gộp thành một dòng đếm mỗi file; xem từng dòng bằng `validate`.

| Cờ | Ý nghĩa |
| --- | --- |
| `--out <thư mục>` | Nơi ghi gói, mặc định `content/.build/pack`. **Bị thay toàn bộ** mỗi lần build. Lệnh từ chối (exit 2) nếu thư mục đã có thứ khác ngoài `catalog/`, `topics/`, `assets/` |
| `--cache <thư mục>` | Cache clip, mặc định `content/.audio`. Build chỉ đọc, không ghi |
| `--rules <file>` | Luật chấm, mặc định `content/rules.json` |
| `--min-app-version <x.y.z>` | Bản app thấp nhất của mọi chủ đề, mặc định `0.1.0` (bản thử iOS đầu tiên) |
| `--images <thư mục>` | Gốc các file chọn ảnh, mặc định `content/images` |
| `--image-cache <thư mục>` | Cache ảnh của `images fetch`, mặc định `content/.images`. Build chỉ đọc |
| `--require-assets` | Mọi `Image` phải có ảnh; thiếu thì lỗi (dùng khi bài đã chọn đủ ảnh) |
| `--audio-format <caf\|m4a>` | `caf` (mặc định, SK-119): clip gói là Opus `.caf`; `m4a`: chép clip AAC của cache như cũ (dự phòng). Mục "Audio gói" |
| `--opus-cache <thư mục>` | Cache Opus, mặc định `content/.audio-opus` (cạnh `--cache`) |
| `--opus-jobs <n>` | Số `ffmpeg` chạy song song, 1–32, mặc định 6 |
| `--image-format <webp\|jpeg>` | `webp` (mặc định, SK-120): ảnh gói là WebP theo vai trò; `jpeg`: giữ JPEG 1024 của SK-033 (dự phòng). Mục "Ảnh gói" |
| `--webp-cache <thư mục>` | Cache WebP, mặc định `content/.images-webp` (cạnh `--image-cache`) |
| `--webp-jobs <n>` | Số ảnh mã hoá song song, 1–16, mặc định 3 |
| `--min-free-swap-gb <n>` | Tạm dừng mã hoá WebP khi swap trống < n GB (số >= 0), mặc định 0.5 |
| `--split` | SK-123: tách gói thành `<out>/bundle/` và `<out>/remote/`, chủ đề đóng sẵn đọc từ `tools/content-cli/bundle-topics.json`. `--out` mặc định thành `content/.build/pack-split`. Mục "Tách gói" |
| `--bundle-config <file>` / `--bundle-topics <slug,slug>` | Như `--split`, danh sách slug từ file khác hoặc ngay trên dòng lệnh (không dùng cùng nhau) |

Exit `0` = xong, `1` = lỗi nội dung (chưa ghi gì), `2` = sai cách gọi hoặc `--out` không an toàn.

**Chạy lại** với cùng input và cùng cache cho ra đúng từng byte, trừ `generated_at` của manifest. Clip chỉ chép từ cache, không sinh lại; sinh lại clip (`tts --force`, xoá cache) thì hash đổi vì `afconvert` ghi ngày giờ vào m4a, và gói đổi theo.

Kiểm một gói độc lập với code build (dùng `shasum`, `stat`, `jq`, `grep`; ảnh thêm `sips` của macOS): sha256 và size, tên file = sha256, không còn `brief`, mọi `audio.*` và `image.asset` có file, số file = số hash audio + số hash ảnh; mỗi ảnh là WebP (magic RIFF…WEBP; JPEG khi `CHECK_PACK_IMAGE=jpg`), không EXIF/ICCP/XMP, cạnh dài ≤ trần của vai trò (800/640/512); mỗi audio là `.caf` Opus 960 frames/packet, `width`/`height` đúng file; ảnh nguồn ngoài: `credit` đủ 6 trường, giấy phép hợp quy tắc, URL https; hình ghép và hình tự vẽ kiểm theo mục của chúng:

```sh
sh tools/content-cli/scripts/check-pack.sh content/.build/pack   # từ gốc repo
```

### Cấu trúc gói (technical-plan.md B4.3)

```
<out>/
├── catalog/v1/manifest.json                  danh mục: chủ đề, rules, asset
├── topics/<topic_id>/<version>/pack.json     một chủ đề: topic + mọi bài có trong input
├── assets/<sha256>.caf                       clip Opus (SK-119); `.m4a` khi build --audio-format m4a
└── assets/<sha256>.webp                      ảnh (SK-120); `.jpg` khi build --image-format jpeg
```

Mọi đường dẫn trong manifest tính từ gốc gói, dùng `/`. Gói này là bản app nhúng ở mốc 1 (SK-016) và cũng là bố cục sẽ tải về ở GĐ 1, nên ContentKit chỉ đổi nguồn đọc.

### `catalog/v1/manifest.json`

| Khoá | Kiểu | Ý nghĩa |
| --- | --- | --- |
| `schema_version` | số nguyên | Bản content schema của mọi `pack.json` (hiện `1`) |
| `generated_at` | ISO 8601 UTC | Lúc build. Khoá duy nhất đổi giữa hai lần build cùng input |
| `content_version` | 12 ký tự hex | 12 ký tự đầu của sha256 trên JSON chuẩn tắc (khoá sắp xếp) của `schema_version`, `topics`, `rules`, `assets`. Đổi khi bất cứ thứ gì trong gói đổi; không phụ thuộc `generated_at` |
| `topics[]` | mảng | Theo nhóm tuổi (`explorer`, `discoverer`, `scientist`) rồi `order` |
| `topics[].id`, `slug`, `age_group`, `order`, `is_free` | | Chép từ `topic.json` |
| `topics[].title` | `Spoken` | Chép từ `topic.json`, có `audio.en` (clip có trong `assets`) |
| `topics[].version` | 12 ký tự hex | Phiên bản của chủ đề: 12 ký tự đầu của sha256 trên JSON chuẩn tắc của `schema_version`, `topic`, `lessons` của gói. Nội dung đổi thì đổi; giống nhau thì giữ nguyên |
| `topics[].path` | chuỗi | `topics/<id>/<version>/pack.json` |
| `topics[].sha256`, `size` | hex, số byte | Của file `pack.json` đúng như trên đĩa |
| `topics[].min_app_version` | `MAJOR.MINOR.PATCH` | Lớn nhất của `PACK_MIN_APP_VERSION` (0.2.0 từ SK-078: `lesson.play` tuỳ chọn, app trước 0.2.0 coi là bắt buộc), `--min-app-version` và mọi `min_app_version` của block trong chủ đề. App có bản thấp hơn thì bỏ chủ đề (`appTooOld`), không decode |
| `rules` | object | Chép nguyên `content/rules.json`: `rules.<age_group>` |
| `assets[]` | mảng | Mọi file trong `assets/`, theo `sha256` |
| `assets[].sha256`, `size` | hex, số byte | Của bytes file |
| `assets[].kind`, `lang` | `audio`, `en` · `vi` | Clip. `lang` chỉ có ở `audio` |
| `assets[].kind`, `width`, `height` | `image`, px | Ảnh (SK-033): JPEG sRGB, cạnh dài ≤ 1024, không metadata |
| `assets[].credit` | object | Chỉ ở `image`: `title`, `author`, `license` (`CC0 1.0` · `Public domain` · `PDM 1.0` · `CC BY <phiên bản>`), `license_url`, `source` (`Wikimedia Commons` · `Openverse/<nhà cung cấp>`), `source_url` (trang gốc), `changes` (`cropped`, `resized`: CC BY 4.0 yêu cầu ghi đã sửa gì). App hiện ở màn "Nguồn hình" |
| `assets[].credit` của hình ghép | object | `title`, `author` = `Science Kids`, `license` (chặt nhất trong các phần: CC BY nếu có phần CC BY), `license_url`, `source` = `composed`, `changes` (luôn có `composed`, thêm `resized` nếu file ghép lớn hơn 1024 px), `parts` (mỗi ảnh nguồn: `title`, `author`, `license`, `license_url`, `source`, `source_url`). Không có `source_url` riêng. Mục "Hình ghép" |
| `assets[].credit` của hình tự vẽ | object | `title`, `author` = `Science Kids`, `license` = `Science Kids`, `license_url` = `""`, `source` = `Science Kids`, `changes` = `["drawn"]` (cách làm, không phải sửa ảnh của ai). Không có `source_url`, không có `parts`. App hiện title, author, license, source; `license_url` trống coi như thiếu. Mục "Hình tự vẽ" |
| `assets[].path` | chuỗi | `assets/<sha256>.m4a` hoặc `assets/<sha256>.jpg` |

Ví dụ rút gọn:

```json
{
  "schema_version": 1,
  "generated_at": "2026-10-28T14:43:45.809Z",
  "content_version": "38dd0baa2f03",
  "topics": [
    {
      "id": "d3a514ef-02cd-4386-a358-f01e425a10f8",
      "slug": "an-uong-lanh-manh",
      "age_group": "discoverer",
      "order": 1,
      "title": { "en": "Healthy eating", "vi": "Ăn uống lành mạnh", "audio": { "en": "ea2299ee…" } },
      "is_free": true,
      "version": "5ed502d1cb23",
      "path": "topics/d3a514ef-02cd-4386-a358-f01e425a10f8/5ed502d1cb23/pack.json",
      "sha256": "30061a60…",
      "size": 50994,
      "min_app_version": "0.2.0"
    }
  ],
  "rules": { "explorer": { … }, "discoverer": { "max_tries": 2, "pass_threshold": { "num": 5, "den": 6 }, … }, "scientist": { … } },
  "assets": [
    { "sha256": "02742903…", "size": 14976, "kind": "audio", "lang": "en", "path": "assets/02742903….m4a" },
    { "sha256": "5c1e77a0…", "size": 98213, "kind": "image", "path": "assets/5c1e77a0….jpg", "width": 1024, "height": 683,
      "credit": { "title": "Blue sea horizon", "author": "Example Author", "license": "CC0 1.0",
                  "license_url": "https://creativecommons.org/publicdomain/zero/1.0/", "source": "Wikimedia Commons",
                  "source_url": "https://commons.wikimedia.org/wiki/File:Blue_sea_horizon.jpg", "changes": ["resized"] } },
    { "sha256": "9b04c2e1…", "size": 87120, "kind": "image", "path": "assets/9b04c2e1….jpg", "width": 1024, "height": 512,
      "credit": { "title": "Sea and river", "author": "Science Kids", "license": "CC BY 2.0",
                  "license_url": "https://creativecommons.org/licenses/by/2.0/", "source": "composed", "changes": ["composed"],
                  "parts": [ { "title": "Blue sea horizon", "author": "Example Author", "license": "CC0 1.0", "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
                               "source": "Wikimedia Commons", "source_url": "https://commons.wikimedia.org/wiki/File:Blue_sea_horizon.jpg" },
                             { "title": "River & boat", "author": "Example Photographer", "license": "CC BY 2.0", "license_url": "https://creativecommons.org/licenses/by/2.0/",
                               "source": "Openverse/Flickr", "source_url": "https://www.flickr.com/photos/example/9002" } ] } },
    { "sha256": "c4d8e0f1…", "size": 64210, "kind": "image", "path": "assets/c4d8e0f1….jpg", "width": 800, "height": 800,
      "credit": { "title": "Plastic globe on a desk", "author": "Science Kids", "license": "Science Kids", "license_url": "",
                  "source": "Science Kids", "changes": ["drawn"] } }
  ]
}
```

### `topics/<topic_id>/<version>/pack.json`

| Khoá | Ý nghĩa |
| --- | --- |
| `schema_version` | Bản content schema (`1`) |
| `topic_id`, `version` | Trùng `topics[].id`, `topics[].version` của manifest |
| `topic` | File `topic.json` theo schema v1, bỏ `brief` |
| `lessons` | Các bài của chủ đề theo `order`, mỗi bài là file bài theo schema v1, bỏ `brief` của mọi `Image` |

`topic` và từng phần tử `lessons` vẫn hợp lệ với `packages/content-schema` (build kiểm lại). Mỗi `audio.<lang>` là sha256 của một file `assets/<sha256>.m4a` có trong gói và trong `manifest.assets`.

**Cách app tra clip:** đọc `audio.en` của chuỗi → mở `assets/<audio.en>.m4a` → trước khi dùng, so sha256 và `size` với dòng có cùng `sha256` trong `manifest.assets`. `pack.json` kiểm bằng `topics[].sha256` và `size`.

**Cách app tra ảnh:** `image.asset` → dòng `kind: image` cùng `sha256` trong `manifest.assets` → `path` (`assets/<sha256>.jpg`), kiểm sha256 như clip; không có `asset` thì vẽ hình giữ chỗ. Màn "Nguồn hình" liệt kê `credit` của mọi dòng `kind: image`.

### `content/rules.json`

Một nguồn cho `rules` (B5.3). Khoá cấp 1 là nhóm tuổi; mỗi nhóm:

| Khoá | v1 | Nguồn |
| --- | --- | --- |
| `max_tries`, `partial_order_min`, `pass_threshold`, `mastery_gap_days`, `rest_days_per_week`, `warmup` | `2`, `null`, `{num: 5, den: 6}`, `1`, `1`, `{min 2, max 3, week, month, exclude_dok [3]}` | Đúng `default_rules` của `packages/content-schema/test-vectors/` (SK-003). `test/rules.test.ts` so khoá và giá trị |
| `max_tries_by_format` (tuỳ chọn) | `{ "true_false": 1 }` ở cả ba nhóm | Duy 14/11 (SK-043): `true_false` (gồm câu Na) một lượt ở Explorer và Discoverer; Scientist theo cùng lý do (dev 14/11, Duy đổi được). Số lần thử của một câu = `max_tries_by_format[format]` nếu có, không thì `max_tries`; áp cả Khởi động và Quiz. App cũ bỏ qua khoá (vẫn 2 lượt); server không chấm lại số lượt (`quiz_answers.tries` chỉ kiểm 1–10). Chưa có trong `default_rules` của vector: đề xuất cho tester ở SK-043 |
| `arrange_mode` (tuỳ chọn) | `"one_slot_at_a_time"` ở Explorer, `"check_all"` ở Discoverer và Scientist | SK-080 (Duy 29/11 sáng: cấp nhóm, ngoài `authoring`, như `play_mode`): cách chơi `arrange_board` ở Chơi và Quiz. Explorer từng ô một (ô sáng lần lượt, chạm thẻ là đặt, sai nảy về, không nút Xong); Discoverer, Scientist ráp hết rồi bấm Kiểm tra, tối đa `max_tries` lần chấm. Thiếu khoá = `check_all`. App và engine `arrangeBoard` đọc (`rules.arrange_mode`, vector `arrange-board.json`) |
| `play_mode` (tuỳ chọn) | `"one_group_at_a_time"` ở Explorer; Discoverer, Scientist không có | SK-071 bước 2: cách app mở giỏ của `sort_into_groups`. `one_group_at_a_time` = mỗi lúc một giỏ nhận thẻ, giỏ đủ thì đóng, giỏ kế mở; thiếu khoá = `all_at_once` (mọi giỏ cùng lúc: Discoverer, SK-079 Quyết định 1; cũng là cách app cũ chơi). Ở cấp nhóm tuổi, không ở `authoring`: app đọc từ `rules.<nhóm>` của manifest như `max_tries_by_format`, engine nhận qua `rules.play_mode`. Không có trong `default_rules` của vector |
| `xp_per_correct`, `xp_lesson_complete`, `xp_game_complete`, `xp_mastery_review` | `10`, `20`, `10`, `20` | B4.4 |
| `default_voice_mode` | `{bilingual, en_first, vi_first}` → `en` · `vi` · `both` | B4.1: Song ngữ → `both`, EN-first → `en`, VI-first → `both`; Explorer luôn `both` |
| `authoring` | Luật soạn Khởi động và Quiz theo nhóm (mục "validate: luật theo nhóm tuổi"). Chỉ `content-cli` đọc; app (`Decodable`) và RPC (`rules_for` đọc từng khoá) bỏ qua | SK-026, bảng "Đặc tả theo nhóm tuổi"; SK-033 (khoá ảnh); SK-047 (`multi_choice_correct_spread`, `vocab_item_uses_lesson_word`). `test/rules.test.ts` chép tay bảng đó và so |
| `topic` (tuỳ chọn) | `{ min_play_types: 3, curve: "rising", required_formats }`; `required_formats` Explorer `[single_choice, true_false]`, Discoverer và Scientist `[single_choice, true_false, fill_blank_bank, order_sequence]` | SK-081: luật cấp chủ đề R1–R6 (mục `## Lộ trình`, mã `topic_*`, đều là cảnh báo). Chỉ `content-cli validate` đọc; app (`Rules.swift` theo `CodingKeys`) và RPC bỏ qua. Ở cấp nhóm như ticket ghi (`rules.json › <nhóm>.topic`). Thiếu khoá thì nhóm đó không kiểm luật cấp chủ đề. `picture_bar_chart`, và `order_sequence` ở Explorer, không bắt buộc (SK-081 Quyết định 2); `claim_check`, `arrange_board` thêm vào khi có trong schema (SK-080, Đợt 2) |

Định dạng ở `schema/rules.schema.json`, mọi object đều đóng (khoá gõ sai là lỗi). `authoring` là khoá tuỳ chọn (thiếu thì validate và build báo `age_rules_missing`). Đổi giá trị do Duy chốt; đổi phần luật chấm thì sửa `default_rules` ở cả 6 file vector cùng lúc (tester), nếu không `npm test` đỏ.

GĐ 0 **chưa** đặt `xp_*` = 0 cho Explorer (D1 của SK-026): server lấy `rules` theo nhóm của hồ sơ (`submit_attempts` → `rules_for(child.age_group)`), app lấy theo nhóm của chủ đề, nên bé lớp 1 học thử Discoverer sẽ lệch XP. Chờ chốt câu "rules của nhóm nào" ở SK-026.

## Tách gói và publish lên R2 (SK-123)

Bản cài chỉ đóng sẵn vài chủ đề; các chủ đề khác app tải từ Cloudflare R2 khi bé mở (epic SK-121). Một lần `build --split` ra hai cây cùng bố cục B4.3:

```sh
cd tools/content-cli
npm run build -- $(find ../../content/.build/tts/explorer ../../content/.build/tts/discoverer ../../content/.build/tts/scientist -name '*.json' | sort) \
                 --split --min-app-version 0.4.0 --require-lang en,vi
# ra content/.build/pack-split/{bundle,remote}
```

| Thư mục | Chứa | Dùng để |
| --- | --- | --- |
| `bundle/` | `catalog/v1/manifest.json` đầy đủ mọi chủ đề, `pack.json` + asset của chủ đề đóng sẵn, audio tên chủ đề (thẻ chủ đề chưa tải vẫn đọc được tên). Không có `files.json` | Xcode nhúng vào `.app` (`SK_CONTENT_PACK_DIR`) |
| `remote/` | Cây đầy đủ mọi chủ đề (kể cả chủ đề đóng sẵn, để cập nhật qua mạng) + `topics/<id>/<version>/files.json` | `publish` đẩy lên R2 |

Hai manifest giống từng byte. Chủ đề đóng sẵn nằm ở `tools/content-cli/bundle-topics.json` (`{ "topics": ["<slug>", ...] }`, chọn theo slug; slug lạ hoặc trùng là lỗi, build không ghi gì). Mỗi topic trong manifest có thêm `bundled`, `files_path`, `files_sha256`, `download_bytes`; `schema_version` vẫn 1. `files.json` (bất biến theo version) liệt kê `pack.json` và mọi asset chủ đề dùng: `{ "topic_id", "version", "files": [ { "path", "sha256", "bytes" } ] }`. App bỏ qua file đã có theo sha256. Không có cờ tách thì `build` ra gói phẳng như trước, không `files.json`, không trường mới.

Kiểm: `sh tools/content-cli/scripts/check-pack.sh content/.build/pack-split/remote` (thêm bước `files.json`: sha256 = `files_sha256`, mọi dòng khớp file thật, `download_bytes` đúng) và `sh tools/content-cli/scripts/check-bundle.sh content/.build/pack-split` (bundle/ đúng bằng tập mong đợi, không chủ đề tải về nào lọt vào, mọi file khớp manifest).

### publish

```sh
node src/cli.ts publish --dry-run                     # liệt kê, không upload
node src/cli.ts publish --out-dir ../../content/.build/r2-dryrun
node src/cli.ts publish --confirm                     # upload thật, cần .env
```

| Cờ | Ý nghĩa |
| --- | --- |
| `--pack <thư mục>` | Gốc build tách gói (có `remote/`), mặc định `content/.build/pack-split` |
| `--dry-run` | In số file và byte theo nhóm (asset, `pack.json` + `files.json`, manifest), file đã có thì "bỏ qua". **Không có `tools/content-cli/.env` thì không gọi mạng**, coi như bucket trống. Có `.env`: HEAD từng file (chỉ đọc) để biết cái nào đã có |
| `--out-dir <thư mục>` | Chép `remote/` thành cây y hệt bucket (phục vụ bằng `python3 -m http.server`). Không cần `.env`, không gọi mạng. Thay cả thư mục (chỉ khi trống hoặc là lần `--out-dir` trước) |
| `--confirm` | Upload thật. Không có cờ này thì không bao giờ upload. Cần `.env` đủ khoá; không dùng cùng `--dry-run` |
| `--list` | In từng file (khoá, byte, Content-Type, Cache-Control) |
| `--env <file>` | Mặc định `tools/content-cli/.env` |
| `--concurrency <n>` | Request song song, 1–32, mặc định 8 |

**Cấu hình R2.** Sao chép `tools/content-cli/.env.example` thành `tools/content-cli/.env` (gitignore, chỉ ở máy bạn) và điền `R2_ACCOUNT_ID`, `R2_ACCESS_KEY_ID`, `R2_SECRET_ACCESS_KEY`, `R2_BUCKET`, `R2_PUBLIC_BASE_URL`. Giá trị không bao giờ được in. Endpoint S3 là `https://<R2_ACCOUNT_ID>.r2.cloudflarestorage.com`, region `auto`, ký SigV4 bằng `node:crypto` (không thêm thư viện; kiểm bằng vector của tài liệu AWS). `R2_PUBLIC_BASE_URL` là địa chỉ đọc công khai (`r2.dev` hoặc tên miền riêng); app đặt `SK_CONTENT_BASE_URL` bằng giá trị này và đọc `<base>/catalog/v1/manifest.json`.

**Trước khi upload**, `publish` kiểm `remote/` với chính manifest và `files.json` của nó (sha256, bytes, không file thừa hay thiếu); lệch thì exit 1 và không đẩy gì. **Thứ tự**: asset, rồi `pack.json` + `files.json`, manifest cuối cùng (đổi manifest là bước chuyển phiên bản, nên chỉ đẩy khi mọi file trước nó đã lên). File đã có thì bỏ qua (HEAD theo tên, tên là hash; manifest luôn đẩy). Chạy lại sau lỗi giữa chừng là tiếp tục được.

| Loại file | Content-Type | Cache-Control |
| --- | --- | --- |
| `assets/*.caf` | `audio/x-caf` | `public, max-age=31536000, immutable` |
| `assets/*.webp` | `image/webp` | như trên |
| `assets/*.m4a` | `audio/mp4` | như trên |
| `topics/**/pack.json`, `files.json` | `application/json` | như trên |
| `catalog/v1/manifest.json` | `application/json` | `public, max-age=300` |

Exit `0` = xong, `1` = `remote/` lỗi hoặc request lỗi (đã in khoá lỗi, không in secret), `2` = sai cách gọi hoặc thiếu `.env`.

## Markdown: validate, import, ids

Biên tập soạn bài bằng markdown theo `content/TEMPLATE.md`; ba lệnh dưới đây đọc thẳng file `.md` ([SK-027](../../docs/backlog/SK-027-content-cli-import-markdown.md)). Không cần model Kokoro, môi trường Python VieNeu hay mạng, không nạp module nào của `tts`.

**Lệnh cho biên tập** (chạy từ gốc repo; cần Node `^22.18.0` hoặc `>= 23.6.0` và `npm install` một lần trong `tools/content-cli`):

```sh
npm --prefix tools/content-cli run validate -- content/discoverer/an-uong-lanh-manh   # kiểm cả chủ đề
npm --prefix tools/content-cli run validate -- content                                # kiểm cả kho
npm --prefix tools/content-cli run ids -- content/discoverer/an-uong-lanh-manh/02-mam-com-can-bang.md   # bài mới: điền id
```

Mỗi dòng báo: `<file .md>:<dòng> <JSON pointer> [<mã>] <thông báo>`, bấm vào được trong terminal và VS Code. Ví dụ:

```
content/discoverer/an-uong-lanh-manh/02-mam-com-can-bang.md:118 /quiz/0/format [md_unknown_format] format "single_choise" không có. Có phải "single_choice"? Dùng được: single_choice, …
content/discoverer/an-uong-lanh-manh/02-mam-com-can-bang.md:121 /quiz/0/dok [age_first_item_dok] câu 1 là DOK 2; nhóm discoverer cần câu 1 là DOK 1
```

| Lệnh | Làm gì | Ghi gì |
| --- | --- | --- |
| `validate <thư mục hoặc .md>...` | Đọc markdown → JSON trong bộ nhớ → content-schema → luật theo nhóm tuổi (SK-026) | Không ghi gì |
| `import <thư mục hoặc .md>... [--out <thư mục>]` | Đúng các bước của `validate`; không có lỗi nào (kể cả `md_id_missing`) thì ghi JSON schema v1 | `--out` mặc định `content/.build/json/` (gitignore) |
| `ids <thư mục hoặc .md>...` | Điền UUID v4 vào các chỗ chưa có id | Chỉ các dòng `id:` của file `.md` |

Tuỳ chọn chung: `--content-root <thư mục>` (xem dưới); `validate` và `import` nhận thêm `--rules <file>`, `--min-app-version <x.y.z>` như `validate` JSON.

**Đường dẫn**
- Thư mục: máy tìm mọi thư mục chủ đề (có `_topic.md`) bên trong, kể cả chính nó. Trong mỗi thư mục chủ đề máy đọc `_topic.md` và mọi `<nn>-*.md`. File `.md` khác bắt đầu bằng chữ số mà sai dạng tên (`2-mam-com.md`, `02_mam.md`) thì báo `md_filename` và không đọc; các file khác (README…) bỏ qua.
- Một bài lẻ: máy tự lấy `_topic.md` cùng thư mục (`ids` thì chỉ ghi vào bài đó).
- Trộn `.md` (hoặc thư mục) với `.json` trong một lần gọi: exit 2. `validate` trên `.json` giữ nguyên như mục "validate: luật theo nhóm tuổi". Thư mục không có `_topic.md` nào, hoặc bài không có `_topic.md` cùng thư mục: exit 2. Đường dẫn không có: `<đường dẫn> / không tìm thấy file`, exit 1 (như validate JSON).
- **Gốc nội dung** (`--content-root`): nơi máy tìm id trùng (`md_id_duplicate`) và chủ đề, bài được trỏ tới (`prerequisites`, `recall_from.lesson`). Mặc định `content/` khi mọi chủ đề nằm trong đó; bản chép ở chỗ khác (vd `/tmp/x/discoverer/an-uong-lanh-manh`) thì là thư mục trên `<age_group>/` (`/tmp/x`). Dòng tổng in gốc đã dùng.

**Ba bước, nối tiếp theo từng chủ đề**
1. Cú pháp markdown (`src/markdown/syntax.ts`, `convert.ts`): mã `md_*`.
2. content-schema trên JSON trong bộ nhớ (`validateDocuments`, như validate JSON): mã `schema`.
3. Luật theo nhóm tuổi (`src/validate/age-rules.ts`): mã của SK-026 (`age_*`, `format_not_rendered`).

Chủ đề có lỗi ở một bước thì không chạy bước sau, trừ `md_id_missing`: `validate` dùng id tạm trong bộ nhớ để vẫn chạy bước 2, 3, nên biên tập thấy hết lỗi nội dung ngay lần đầu; id tạm không ghi ra đâu. Dòng tổng ghi chủ đề nào dừng ở bước nào.

**Số dòng** là dòng thật trong file, đếm từ 1, tính cả frontmatter: lỗi ở một trường chỉ vào dòng của trường đó; thiếu nửa của một cặp (`label.vi`) chỉ vào nửa còn lại (`label.en`); thiếu cả trường chỉ vào tiêu đề `###`/`####` của khối (frontmatter: dòng 1); lỗi của cả mục (số câu Quiz, `age_dok_mix`) chỉ vào `##` của mục; thiếu cả một mục chỉ vào `##` ngay sau chỗ lẽ ra có mục đó. Một lỗi ra một dòng: mục gõ sai tên không kèm dòng "thiếu mục"; `format`/`type` lạ không kèm lỗi các `####` con, và khối không rõ `format`/`type` không kèm `md_id_missing`; thiếu một tiêu đề `##` thì các lỗi do nội dung của mục đó "rơi" vào mục trước không in ra; thiếu một tiêu đề `###`/`####` thì các dòng rơi vào khối trước báo một dòng "thiếu tiêu đề ngay phía trên dòng X" khi có dấu hiệu rõ (dòng lạ là trường chỉ khối `###` mới có: `id`, `format`, `type`, `version`, `dok`; hoặc từ ba dòng lạ liền nhau; hoặc cả một nhóm dòng lặp liền nhau như `label.en` + `label.vi`), còn hai lỗi gõ rời nhau vẫn ra hai dòng. Nhiều lỗi content-schema trên cùng một dòng gộp thành một dòng. Thông báo gọi theo tên trong markdown (`label.vi`, `#### option q1_rice`, `misconception`), pointer vẫn là JSON pointer của JSON mà `import` ghi.

Thứ tự in: lỗi trước, cảnh báo sau; mỗi nhóm theo file (topic trước, rồi các bài) rồi theo dòng; cuối cùng một dòng tổng. Exit `0` = không lỗi (có thể có cảnh báo), `1` = có lỗi (`import` không ghi gì), `2` = sai cách gọi.

**Mã `md_*`** (bước 1; `src/markdown/source.ts`, `MD_CODES`):

| Mã | Mức | Khi nào |
| --- | --- | --- |
| `md_frontmatter` | lỗi | Thiếu dòng `---` mở hay đóng, dòng frontmatter sai dạng, thiếu khoá bắt buộc (`id` thì xem `md_id_missing`) |
| `md_filename` | lỗi | Tên file không theo `<nn>-<slug>.md`; `nn` khác `order`; phần sau `nn-` khác `slug`; `topic` (bài) hoặc `slug` (chủ đề) khác tên thư mục |
| `md_missing_section` | lỗi | Thiếu mục `##` bắt buộc (mọi mục của khung trừ các mục Ghi chú và `## Chơi`: SK-078, bài không có Chơi bỏ cả mục, JSON không có khoá `play`). Thông báo nói mục nằm giữa hai mục nào (kèm số dòng), chỉ dòng gần giống tiêu đề nếu có (`### Quiz`, `##Quiz`), không thì chỉ dòng nội dung của mục bắt đầu (vd `### explore` có `type: explore_groups`) |
| `md_unknown_section` | lỗi | Mục `##` lạ (gợi ý tên gần nhất) hoặc viết hai lần; nội dung của mục đó không được đọc |
| `md_bad_line` | lỗi | Ở chỗ có cấu trúc, dòng không phải `tên: giá trị`, `>` hay dòng trống (bảng, danh sách `-`, đoạn văn, thiếu `:`, `#`/`#####`, `###` dưới mục không có `###`). Nhiều dòng liền nhau báo một lần ở dòng đầu |
| `md_unknown_field` | lỗi | Tên trường không dùng được ở loại khối này (theo `format`/`type`); gợi ý tên gần nhất mà khối còn thiếu (`prompt.vn` → `prompt.vi`). Tên chỉ khác chữ hoa (`Format:`) thì báo ở chính dòng đó, nhắc viết chữ thường, và vẫn đọc giá trị |
| `md_duplicate_field` | lỗi | Một trường viết hai lần trong một khối |
| `md_bad_value` | lỗi | Sai kiểu (số nguyên, `true`/`false`); danh sách sai cú pháp (`[a, b]`, `a; b`, các dòng `-`); `examples.<n>`/Ý chính đánh số không liền từ 1; `[CẦN KIỂM]` nằm trong giá trị |
| `md_unknown_format` | lỗi | `format:` thiếu hoặc không thuộc 6 format v1 |
| `md_unknown_type` | lỗi | `type:` thiếu, không thuộc block v1, hoặc không dùng ở mục này (`## Học`: `explore_groups`, `sentence_card`, `word_list`; `## Chơi`: `sort_into_groups`; `build_tray` vẫn đọc được, xem `play_legacy_tray`) |
| `md_unknown_child` | lỗi | `#### <loại>` không dùng được với `format`/`type` của khối cha (vd `#### bank` trong `single_choice`) |
| `md_heading_level` | lỗi | Tiêu đề sai cấp: `#### q2` (một từ, không phải loại `####` nào) là `###` thừa một `#`; `### option q1_rice` ngay sau một `###` là `####` thiếu một `#`. Máy đọc tiếp như đã sửa, nên không có lỗi kéo theo; `ids` không đụng tới khối đó |
| `md_block_count` | lỗi | `## Chơi` không có đúng một `###`; `## Thưởng` có hơn một `###` |
| `md_ref_unknown` | lỗi | `misconception`, `prerequisites`, `recall_from.lesson`, `group`, `answers`, `answer`, `term_keys`, `messages.missing.<key>` trỏ tới thứ không có (có gợi ý) |
| `md_id_missing` | lỗi | Còn chỗ chưa có id (dòng `id:` trống, hoặc khối không có dòng `id:`). Một dòng cho mỗi file, chỉ vào chỗ đầu, liệt kê các chỗ còn lại, nhắc chạy `ids` |
| `md_id_invalid` | lỗi | `id` không phải UUID chữ thường 8-4-4-4-12 |
| `md_id_duplicate` | lỗi | `id` trùng một id khác trong gốc nội dung; báo `file:dòng` của chỗ kia. Nhiều id trùng cùng một file khác (chép bài cũ quên xoá id) gộp một dòng |
| `md_needs_check` | cảnh báo | File còn dòng `[CẦN KIỂM]`. Một dòng cho mỗi file, liệt kê số dòng. Không báo ở nội dung lưu kho (file hoặc chủ đề của nó có `archived: true`, SK-062) |

**Danh mục `syllabus.json`** ([SK-030](../../docs/backlog/SK-030-full-syllabus-no-lock.md)). Thư mục đưa cho `validate` có `syllabus.json` ngay bên trong (`content/`) thì máy kiểm luôn file đó; thư mục chủ đề thì không. Luật nằm ở `packages/content-schema` (`syllabus.schema.json`, `scripts/lib/syllabus.mjs`, xem README ở đó); content-cli đọc file và đưa danh sách id, kèm cờ `archived`, của mọi `_topic.md` và bài `<nn>-*.md` dưới chính thư mục đó (`contentIndex` trong `src/markdown/files.ts`, chỉ đọc frontmatter bằng cùng parser). Bài thuộc chủ đề của thư mục chứa nó. Nội dung lưu kho (`archived: true` ở chủ đề hoặc bài, [SK-062](../../docs/backlog/SK-062-discoverer-catalog-2026-11-20.md)) vẫn nằm trong `content/` và giữ id, nhưng app không hiện: không ô nào được trỏ tới nó, và nó không bị cảnh báo `syllabus_unlisted`. Mỗi dòng: `<syllabus.json> <JSON pointer> [<mã>] <thông báo>`, thông báo mở đầu bằng nhóm, chủ đề (số, key) và bài (số, tên en). Thứ tự in: lỗi markdown, lỗi syllabus, cảnh báo markdown, cảnh báo syllabus. Dòng tổng thêm `· syllabus content/syllabus.json (3 nhóm, 33 chủ đề, 228 bài; 132 bài có lesson_id)` (số đếm sau SK-100b, 02/12: Scientist 9 chủ đề, 67 bài, chỉ bài 4 "Vì sao có mùa" của chủ đề đầu có lesson_id); phần "chưa có tên vi" mất khi mọi bài đã có `title.vi`. `import` không kiểm syllabus. Gọi `validate content/syllabus.json` (file lẻ) thì exit 2, nhắc đưa thư mục.

```
content/syllabus.json /groups/1/topics/5/lessons/6/lesson_id [syllabus_lesson_ref] discoverer, chủ đề 6 "rocks-and-soils", bài 7 "How fossils are formed": lesson_id 8983…00df không có trong content: không bài markdown nào có id này
content/syllabus.json /groups/1/topics/2/lessons/3/lesson_id [syllabus_lesson_ref] discoverer, chủ đề 3 "new-breathing", bài 4 "Different ways animals breathe": lesson_id 27d6…eff8 là bài "giu-phoi-khoe" (content/discoverer/ho-hap/04-giu-phoi-khoe.md) đã lưu kho (archived: true), app không hiện: bỏ lesson_id khỏi ô này (ô thành bài chưa soạn), hoặc bỏ archived nếu bài còn dùng
```

| Mã | Mức | Khi nào |
| --- | --- | --- |
| `syllabus_json` | lỗi | File không đọc được thành JSON |
| `schema` | lỗi | Sai `syllabus.schema.json` (kiểu, trường thiếu hoặc lạ, enum). Có lỗi này thì chưa chạy các luật dưới |
| `syllabus_duplicate` | lỗi | `age_group`, `key` chủ đề, `topic_id`, `lesson_id` hoặc một slug lesson Oak xuất hiện hai lần trong file |
| `syllabus_number` | lỗi | `number` của chủ đề (trong nhóm) hoặc của bài (trong chủ đề) không đi 1, 2, 3… theo thứ tự trong file |
| `syllabus_key` | lỗi | Chủ đề Oak có `key` khác `source.unit_slug`; chủ đề mới có `key` không bắt đầu bằng `new-` |
| `syllabus_oak` | lỗi | Bài của chủ đề Oak có `oak_lessons` rỗng (trừ bài `extension`); bài của chủ đề mới có `oak_lessons` không rỗng; `source.year` ngoài `oak_years` của nhóm; bài `extension` (bài mở rộng, Duy 13/11) có `oak_lessons` không rỗng, `statutory` khác false, hoặc nằm trong chủ đề mới (bài mở rộng đứng giữa các bài Oak thì hợp lệ, SK-051); chủ đề Oak chỉ toàn bài `extension` |
| `syllabus_topic_ref` | lỗi | `topic_id` không là id của `_topic.md` nào, là chủ đề của nhóm tuổi khác, hoặc là chủ đề lưu kho (`archived: true`, SK-062) |
| `syllabus_lesson_ref` | lỗi | `lesson_id` không là id của bài nào, là bài của chủ đề khác, chủ đề chứa nó chưa có `topic_id`, hoặc là bài lưu kho (`archived: true`, SK-062; ô của chủ đề lưu kho thì chỉ báo một lần, ở `topic_id`) |
| `syllabus_unlisted` | cảnh báo | Chủ đề hoặc bài có trong thư mục mà chưa ô nào trỏ tới (app sẽ không hiện). Bỏ qua nội dung lưu kho: chủ đề `archived: true`, bài `archived: true` và mọi bài của chủ đề lưu kho (SK-062) |

**Đọc markdown** (TEMPLATE mục A "Cú pháp", bảng ánh xạ mục D)
- Parser tự viết, đọc theo dòng (không thư viện markdown hay YAML). Frontmatter là YAML tối giản: `tên: giá trị` ở cột 0, `difficulty:` với các dòng thụt lề bên dưới, `prerequisites: []` hoặc `[slug-a, slug-b]`, dòng `#` là chú thích. Giá trị đọc theo kiểu của schema, không đoán như YAML 1.1 (`no` không thành `false`), không bỏ ngoặc kép.
- Bỏ qua: dòng `>`, dòng trống, cả mục `## Ghi chú cho hoạ sĩ` (hoặc "họa sĩ"), `## Ghi chú cho dev`, `## Ghi chú` (topic). Đọc được file có BOM và CRLF.
- Giá trị tách tại dấu `:` đầu tiên (`Sweets: just a little` hợp lệ), bỏ khoảng trắng hai đầu. Trường có tên mà giá trị trống thì coi như không có (`labels.*` trống của Explorer hợp lệ).
- `a, b, c` thành mảng, một phần tử vẫn là mảng. `topic` → `topic_id` (id trong `_topic.md` cùng thư mục), `misconception` → `misconception_id`, `prerequisites` → `prerequisite_topic_ids`, `recall_from.lesson: <slug chủ đề>/<slug bài>` → `recall_from.lesson_id`.
- Máy chỉ ghi `kind` và `schema_version` = 1; không thêm giá trị mặc định (`tier`, `rarity`…). `## Thưởng` trống thành `reward: {}`.
- **Thứ tự khoá** theo `properties` của JSON Schema v1, như fixture của `packages/content-schema` (sha256 của `pack.json` phụ thuộc thứ tự khoá). Một ngoại lệ theo fixture: lựa chọn (`ChoiceOption`) là `key, label, correct, image, feedback`, schema ghi `image` trước `correct`. `test/markdown.test.ts` kiểm từng loại khối.
- **`fact` (SK-070, tuỳ chọn):** dưới `#### group` của `explore_groups` viết `fact.en:` / `fact.vi:` → `groups[].fact` (Spoken), câu "Bé có biết?" của Explorer và Discoverer (SK-076); JSON đặt sau `examples`. Thiếu nửa cặp là lỗi `schema` như `label`; khoá khác (`fact.source:`…) là `md_unknown_field`. Luật: `fact_words_en`, `fact_same_as_sentence` (lỗi), `fact_same_as_reward`, `fact_age_group`, `fact_numbers` (cảnh báo), xem bảng mã ở mục "validate: luật theo nhóm tuổi". `fact` là Spoken nên `tts` sinh clip EN/VI, `build` gắn `audio` và chép clip, `check-pack.sh` kiểm như mọi clip. Gói: `topics/<topic_id>/<version>/pack.json` › `lessons[].learn[].groups[].fact`. Group không có `fact` thì không có khoá này.
- **`## Chơi` tuỳ chọn, khay cũ (SK-078):** bài không có Chơi bỏ cả mục `## Chơi`; JSON không có khoá `play` (không phải `null`), app đi thẳng Học → Quiz. `### tray` với `type: build_tray` vẫn **được đọc** như mọi block (lỗi markdown, `md_ref_unknown`, id, `ids`), rồi **bỏ khỏi JSON**: bài ra không có `play`, `validate` báo một cảnh báo `play_legacy_tray` ở dòng `type:` (mọi nhóm tuổi; không báo ở bài lưu kho). Khay không bị xét theo `play_types`. Ảnh của khay (khoá `tray.*` trong file chọn ảnh) không vào gói, không tính chỗ dùng (`image_reused`), không `image_missing`; `import` ghi khoá hình của khay bị bỏ vào JSON (`legacy_tray_images`, chỉ lúc soạn; `build` xoá khỏi gói), nên đường JSON biết khay cũ như đường markdown: `build` không cảnh báo "khoá lạ" cho đúng các khoá đó của bài không có `play` (khoá `tray.*` khác, vd món đã đổi tên, vẫn bị báo), và `same_as` của chỗ khác tới ảnh đó vẫn chạy (đi qua file chọn ảnh). Brief "Dùng lại hình \`tray_x\`" ở chỗ khác vẫn tìm thấy hình của khay cũ (markdown: `legacyPlayRefs`; JSON: `legacyTrayKeyRefs` từ `legacy_tray_images`; chỉ cho việc tìm hình dùng lại). Block giữ trong markdown làm nguyên liệu cho SK-071 bước 2, SK-079, SK-080.
- **`sort_into_groups` (SK-071, Chơi Explorer):** `### tray` với `type: sort_into_groups`, `prompt.*`, `messages.start.*`, `messages.done.*`; giỏ là `#### group <key>` (`label.*`, `color`, `image.*`), thẻ là `#### item <key>` (`label.*`, `group: <key giỏ>`, `image.*`, `feedback.*`). Không có `capacity`, `success_when`, `role`, nhóm `limit`. JSON theo thứ tự khoá của schema: `prompt, groups, items, messages`; thẻ `key, label, group, image, feedback`. `group:` trỏ giỏ không có là `md_ref_unknown`; 2–3 giỏ, 4–8 thẻ (content schema, SK-079; Explorer 4–6 qua `sort_count`), mỗi giỏ ít nhất một thẻ, khoá không trùng là luật của content-schema; khoảng theo nhóm tuổi là `sort_count`; ảnh, `feedback`, ảnh giỏ khác ảnh thẻ là luật `sort_*` ở bảng mã. Ảnh giỏ (`/play/groups/<g>/image`) và ảnh thẻ kiểm tỉ lệ theo khung `tray_item` (1:1). Ngưỡng giỏ sáng: `max_tries_by_format.sort_into_groups` của nhóm, thiếu thì `max_tries` (SK-071 Quyết định 9, app tính).
- **`arrange_board` (SK-080 đợt 1, Chơi và Quiz; cú pháp đầy đủ kèm ví dụ bốn layout ở `docs/backlog/SK-080-arrange-board-and-thinking-tool.md` mục "Kết quả dev đợt 1 (29/11)"):** Chơi là `### <key>` với `type: arrange_board`, `version`, `prompt.*`, `messages.start.*`, `messages.done.*`; câu quiz là `### q5` với `format: arrange_board` và các trường chung của câu (không có `#### option`). Cả hai cùng các dòng bảng: `layout:` (`row`, `cycle`, `axis`, `stack`; `tree`, `table`, `groups`, `venn` ở đợt 2), `fixed:` (key các `#### slot` đặt sẵn làm mốc, cách nhau bằng dấu phẩy; `cycle` bắt buộc có), `axis.low.*`, `axis.high.*` (chỉ `axis`), `background_image.brief` / `.alt.en` / `.alt.vi` (chỉ `stack`, `cycle`). Ô là `#### slot <key>` theo **thứ tự bảng** (row, axis: trái → phải; stack: trên → xuống; cycle: theo chiều mũi tên), mỗi ô `answer: <key thẻ>`, tuỳ chọn `label.*` (nhãn trên ô, vd tên tầng), `arrow.*` (nhãn mũi tên **đi vào** ô này từ ô trước; ô đầu của `cycle` là mũi tên từ ô cuối về; ô đầu của `row` không có), `tick.*` (mốc số đo dưới ô, `axis`). Thẻ là `#### card <key>`: `label.*`, `image.*`, `feedback.*` (gợi ý khi đặt sai, không nói đáp án). Mỗi thẻ là đáp án của đúng một ô, kể cả thẻ của ô mốc (số thẻ = số ô); key ô và key thẻ không trùng nhau và không trùng key nào khác trong bài. JSON theo thứ tự khoá của schema: Chơi `prompt, layout, slots, cards, fixed, axis, arrows, background_image, messages`; câu `layout, slots, cards, fixed, axis, arrows, background_image` sau các trường chung; ô `key, label, answer`; thẻ `key, label, image, feedback`; mũi tên `from, to, label` (máy ghép từ `arrow.*`: `from` = ô trước); `axis` = `{ends: {low, high}, ticks: [{slot, label}]}`. Không ô mốc thì không có khoá `fixed`; không mũi tên có nhãn thì không có `arrows` (app luôn vẽ mũi tên giữa các ô của `row`, `cycle`). `answer:` hay `fixed:` trỏ key không có là `md_ref_unknown`; `arrow.*` ở ô đầu của `row`/`axis`/`stack` là `md_bad_value`. Luật chéo của content-schema (mã ở đầu thông báo `schema`): `cycle_needs_fixed`, `arrange_answer_unknown`, `arrange_answer_twice`, `arrange_card_slot_count`, `arrange_fixed_unknown`, `arrange_all_fixed`, `arrange_field_layout` (axis/arrows/background_image sai layout), `arrange_arrow_not_next`, `arrange_arrow_unknown`, `arrange_arrow_twice`, `arrange_tick_unknown`. Luật theo tuổi: `arrange_layout_not_allowed`, `arrange_card_count`, `arrange_feedback_required`, `arrange_layout_mismatch`, `arrange_slot_count_explorer`, ảnh thẻ qua `image_required` chỗ `arrange_card` (`age_image_required`). Khung ảnh: thẻ `arrange_card` 1:1, nền `arrange_background` 5:6 (`image-slots.json`); khoá ảnh nền trong file chọn ảnh là `<key block>.background_image` (vd `arrange.background_image`, `q5.background_image`). Spoken (tts đọc, build gắn audio như mọi chỗ, không cần sửa gì): `prompt`, `label` của ô và thẻ, `feedback`, nhãn mũi tên, `axis.ends`, `ticks`, `messages`.
- **`thinking_tool:` (SK-080, frontmatter bài, tuỳ chọn):** một trong 12 hình tư duy (`common.schema.json` `ThinkingTool`: `sequence`, `cluster`, `feedback_loop`, `spectrum`, `layer`, `comparison`, `timeline`, `causal_chain`, `hierarchy`, `tension`, `constellation`, `open_field`); vào JSON sau `ai_draft` (`lesson.thinking_tool`; app lưu, chưa vẽ). Giá trị lạ là lỗi `schema`. `arrange_layout_mismatch` so nó với layout của Chơi và câu 5; R6 của `## Lộ trình` so nó với dòng `thinking_tool:` của khối bài.
- **`cover_image:` (frontmatter bài, tuỳ chọn; ảnh thu nhỏ ở danh sách bài, `design/play-ui/topic-lessons-spec.md` 2.4 bước 4 và 2.5):** giá trị là **khoá hình đầy đủ** của một Image có sẵn trong bài, cùng khoá với file chọn ảnh (`src/images/slots.ts` `imageKeyOf`: `learn.explore.explore_insects`, `q3.q3_river`, `w2`, `vocab.model`, `reward.<key>`); không nhận khoá ngắn (`explore_insects`) để khỏi nhập nhằng. Vào JSON sau `thinking_tool` dạng `cover_image: { "image_key": "<khoá>" }` (`lesson.schema.json` `CoverImage`; tên `image_key` chứ không phải `key` vì content-schema coi mọi `key` là khoá duy nhất trong bài). `validate`/`build`: khoá không có trong bài (kể cả khoá `tray.*` của khay cũ đã bỏ, SK-078) là lỗi `cover_image_unknown` ở dòng `cover_image:`, kèm gợi ý khoá đầy đủ khi đoán được; khoá sai dạng là lỗi `schema`. `build` điền `cover_image.asset` = asset của hình đó (ảnh đã có, không thêm file); hình chưa có ảnh thì gói chỉ có `image_key` và có một dòng cảnh báo; `asset` viết tay là lỗi (AssetHash ở chỗ build chưa biết). App (`Lesson.coverImage`) chỉ đọc `cover_image.asset`, thiếu thì tự chọn ảnh; không cần tăng `min_app_version`. Bài không có khoá: JSON và gói không đổi.
- **`--key-points` (SK-069):** `validate … --key-points` in thêm, sau báo cáo, bảng ghép của mỗi bài đã qua content-schema: danh sách ô Học, rồi mỗi ý chính → ô app ghép, số từ chung và các từ đó (đã cắt đuôi như app), điểm theo từng ô. Dùng thay bảng "Ghép ý chính với ô Học" đếm tay.
- **`## Lộ trình` của `_topic.md` và luật cấp chủ đề ([SK-081](../../docs/backlog/SK-081-topic-quiz-route-rules.md), dev chốt cú pháp 29/11):** mục tuỳ chọn, đặt sau `## Misconceptions`, **trước** `## Ghi chú` (sau `## Ghi chú` vẫn đọc được vì mỗi `##` mở mục mới, nhưng TEMPLATE đặt trước). Một khối `### <tên file bài, bỏ .md>` mỗi bài (vd `### 06-vong-tuan-hoan-cua-nuoc`), trong khối các dòng `tên: giá trị`, dòng `>` bỏ qua; không có `id:` (`ids` không đụng mục này) và **không vào JSON** (`topic.json` không đổi; chỉ `validate` đọc). Khoá:
  - `thinking_tool:` một trong 12 hình tư duy `sequence`, `cluster`, `feedback_loop`, `spectrum`, `layer`, `comparison`, `timeline`, `causal_chain`, `hierarchy`, `tension`, `constellation`, `open_field` (danh sách chuyển vào content-schema ở SK-080);
  - `play:` `none` (bài không có Chơi), `sort_into_groups`, `arrange_board/<layout>` (`row`, `axis`, `cycle`, `stack`, `tree`, `table`, `groups`, `venn`). Explorer viết `sort_into_groups` hay `sort_into_groups/one_group` đều được và là **một** dạng (nhóm có `play_mode: one_group_at_a_time` trong `rules.json` thì mọi giỏ là từng giỏ một); Discoverer viết `/one_group` là `topic_route_invalid`;
  - `q5:`, `q6:` format câu 5, câu 6: format của content schema, `claim_check`, `web_effect` (đã có kế hoạch, chưa có schema) hoặc `arrange_board/<layout>`;
  - `tier:` 1–4 (bảng bậc SK-081); `capstone: true` chỉ ở bài cuối.
  Bắt buộc: `thinking_tool`, `play`, `q5`, `q6`, `tier`. Dòng sai (khoá lạ, giá trị lạ, khoá viết hai lần, khối hai lần, thiếu dòng, dòng `#### <loại> <key>` đúng khuôn trong khối, `capstone: true` ở bài không cuối) là cảnh báo `topic_route_invalid`; khối có tên không khớp bài nào chỉ nhận một dòng `topic_route_unknown_lesson` (các dòng trong khối không đọc). Lỗi cú pháp chung vẫn là **lỗi** `md_*` như mọi mục và chặn mọi luật cấp chủ đề của chủ đề đó (chủ đề dừng ở bước 1): dòng thiếu `:`, dòng `tên: giá trị` ngay dưới `## Lộ trình` trước `###` đầu (`md_unknown_field`), tiêu đề `####` sai khuôn như `#### thẻ` (`md_heading_level`, "thừa một #"). `--topic-summary` trên lần gọi chỉ có một phần bài của chủ đề in một dòng "lần gọi không đủ bài của chủ đề, luật cấp chủ đề không chạy" thay cho bảng.
  **Luật** (`src/validate/topic-route.ts`, chạy sau luật theo tuổi, cho chủ đề đã qua bước 3; `rules.<nhóm>.topic` của `content/rules.json`: `min_play_types`, `curve: "rising"`, `required_formats`): **mọi mã là cảnh báo**, không chặn `validate` hay `build`. Bảng ghi **dạng đích**: R1–R4 kiểm trên đích (bậc, Chơi khai báo; dãy 6 format = câu 1–4 trong bài + câu 5–6 theo bảng), R5 đọc bài, R6 so bảng với bài. Bài lưu kho (`archived: true`) bỏ qua, nên hai bài kẹp một bài lưu kho tính là liền nhau, và bài lưu kho không cần khối; chủ đề lưu kho không kiểm. Chủ đề **chưa có** `## Lộ trình` chỉ nhận một dòng `topic_route_missing` ở `_topic.md:1`, các luật khác không chạy (dev 29/11: một dòng mỗi chủ đề, không gom, vì tiêu chí "21 chủ đề có lộ trình, `topic_route_missing` = 0" cần đếm được; 20 dòng lúc chưa có bảng nào). Lần gọi chỉ có một phần bài của chủ đề (bài lẻ) thì không chạy luật cấp chủ đề. Dạng Chơi thật của bài: `type` (+ `layout`); bài còn khay cũ `build_tray` hay không có `## Chơi` là `none`.

  | Mã | Luật | Dòng báo |
  | --- | --- | --- |
  | `topic_curve_drop` | R1: bậc bài sau nhỏ hơn bậc bài trước gần nhất có bậc | `tier:` của bài sau |
  | `topic_play_repeat` | R2: hai bài liền nhau cùng dạng Chơi (`none` không tính, nhưng bài `play: none` ngắt chuỗi); như R1, bài thiếu khối (hoặc `play:` không đọc được) bỏ qua nên hai bài kẹp nó tính là liền nhau | `play:` của bài sau |
  | `topic_play_variety` | R2: số dạng Chơi khác nhau (trừ `none`) < `min_play_types` (chủ đề ít bài hơn thì cần bằng số bài) | `## Lộ trình` |
  | `topic_quiz_same_sequence` | R3: hai bài liền nhau cùng dãy 6 format | `###` của bài sau |
  | `topic_format_unused` | R3: một format của `required_formats` không có ở câu Quiz nào của chủ đề (`arrange_board/x` tính là `arrange_board`) | `## Lộ trình` |
  | `topic_last_not_capstone` | R4: bài cuối có `tier` < 4 hoặc thiếu `capstone: true` | `###` của bài cuối |
  | `warmup_same_format` | R5: Khởi động có đúng 3 câu và cả 3 cùng format | `## Khởi động` của file bài |
  | `topic_route_missing` | R6: chủ đề chưa có `## Lộ trình` (một dòng), hoặc bảng thiếu khối của bài chưa lưu kho (một dòng liệt kê) | `_topic.md:1` / `## Lộ trình` |
  | `topic_route_unknown_lesson` | R6: khoá khối không là tên file bài nào của chủ đề (gợi ý tên gần) | `###` đó |
  | `topic_route_mismatch` | R6: Chơi, câu 5 hay câu 6 khai báo khác bài thật; một dòng mỗi bài, nêu từng chỗ lệch. Thước đo tiến độ SK-079, SK-080, SK-071 bước 2 | `###` của bài |
  | `topic_route_invalid` | Dòng của `## Lộ trình` máy không đọc được (xem trên) | dòng đó |

  `--topic-rules=off` tắt cả 11 mã (để nhìn cảnh báo khác); `--topic-summary` in sau báo cáo, mỗi chủ đề: Chơi trong bài và Chơi theo lộ trình (viết tắt: `giỏ` = `sort_into_groups`, `giỏ1` = từng giỏ một, layout của `arrange_board`), số dạng, đường bậc, số cặp bài liền nhau trùng dãy Quiz (trong bài và theo lộ trình), số bài có dãy phổ biến nhất, số cảnh báo từng mã; dòng cuối cộng cả lần gọi. `quiz audit` (SK-082) đọc bậc từ `## Lộ trình` (khoá khối là tên file), không có thì thử bảng markdown cũ.
- **`feedback` (SK-044, tuỳ chọn):** dưới `#### option` sai (`single_choice`, `multi_choice`, `picture_bar_chart`) và `#### bank` không nằm trong `answers` (`fill_blank_bank`) viết `feedback.en:` / `feedback.vi:` → `feedback` (Spoken) của lựa chọn đó. Câu `true_false` viết ở cấp câu `feedback_true.en/.vi` (bé chạm Đúng, chỉ khi `answer: false`) hoặc `feedback_false.en/.vi` (bé chạm Sai, chỉ khi `answer: true`). Viết ở lựa chọn đúng, thẻ đáp án hay phía đúng của `true_false` là lỗi `schema` (kiểm chéo của content-schema) ở dòng `feedback…en`; thiếu nửa cặp là lỗi như `label`. `feedback` là Spoken nên `tts` đọc ra clip EN/VI, `build` gắn `audio` và `age_words_en` đếm từ như mọi câu khác. `order_sequence` không có `feedback`.

**`import`** ghi `<--out>/<age_group>/<topic_slug>/topic.json` và `<nn>-<slug>.json` (tên như fixture), nội dung `JSON.stringify(…, null, 2)` cộng xuống dòng cuối. Thư mục của mỗi chủ đề bị thay cả (ghi vào thư mục tạm cạnh nó, kiểm lại rồi đổi tên, như `build`) và chỉ chứa topic cùng các bài có trong lần gọi. Lệnh từ chối (exit 2) nếu thư mục đó có thứ khác ngoài `topic.json` và `<nn>-*.json`. JSON là sản phẩm dẫn xuất, không sửa tay; fixture ở `packages/content-schema` vẫn là dữ liệu test, bài 1 đổi thì sinh lại fixture bằng `import` (test khớp fixture sẽ đỏ tới khi đó).

**`ids`** điền `crypto.randomUUID()` (v4, chữ thường) vào mọi dòng `id:` trống ở frontmatter và ngay dưới `###` của các mục có cấu trúc; khối không có dòng `id:` thì thêm `id: <uuid>` ngay dưới tiêu đề (frontmatter: dưới `---` mở), nhưng chỉ khi khối rõ loại (câu có `format:` đúng, block có `type:` đúng, từ vựng / thẻ / misconception có ít nhất một trường). Tiêu đề sai cấp (`md_heading_level`) và khối chưa rõ loại thì không đụng, in `<file>:<dòng> bỏ qua "<tiêu đề>": <lý do>`. Không đụng id đã có, mọi byte khác giữ nguyên (CRLF, dòng `>`). In `<file>:<dòng> <uuid>` cho từng id mới; chạy lần hai không đổi gì. `validate` và `import` không bao giờ sửa file `.md`. Id trùng thì `ids` không tự đổi: xoá id ở bài mới (để `id:` trống) rồi chạy `ids`.

**Đường đi đầy đủ:** `import` → `tts --lang en` → `tts --lang vi` → `build`. `import` in sẵn ba lệnh tiếp theo. Với `--out` mặc định:

```sh
cd tools/content-cli
npm run import -- ../../content/discoverer/an-uong-lanh-manh
npm run tts -- ../../content/.build/json/discoverer/an-uong-lanh-manh/topic.json \
               ../../content/.build/json/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json \
               --lang en --out ../../content/.build/tts/discoverer/an-uong-lanh-manh
npm run tts -- ../../content/.build/tts/discoverer/an-uong-lanh-manh/topic.json \
               ../../content/.build/tts/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json \
               --lang vi --out ../../content/.build/tts/discoverer/an-uong-lanh-manh
npm run build -- ../../content/.build/tts/discoverer/an-uong-lanh-manh/topic.json \
                 ../../content/.build/tts/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json
```

**Đường chính hằng ngày: `refresh` (SK-176).** Một lệnh làm trọn `import` → `tts --lang en` → `tts --lang vi` cho từng chủ đề, đúng thứ tự và đúng input (bước VI đọc **đầu ra EN**, nên không thể lỡ tay làm mất `audio.en`):

```sh
cd tools/content-cli
npm run refresh -- ../../content/explorer/chuoi-thuc-an ../../content/explorer/lon-len         # mặc định --cache-only
npm run refresh -- ../../content/explorer/chuoi-thuc-an --synth                                # cho phép sinh clip mới
```

- Mỗi đối số là một thư mục chủ đề (hoặc một `.md` trong đó). Kết quả vào `content/.build/tts/<nhóm>/<slug>/` (đổi bằng `--tts-dir`, `--json-dir`, `--cache`).
- **Mặc định `--cache-only`:** không nạp model, không gọi Whisper; chỉ gắn `audio.en`, `audio.vi` cho Spoken đã có clip trong `content/.audio` đúng khoá cache hiện hành. Chủ đề nào thiếu clip thì lỗi, liệt kê `<file>#<pointer> · "<chữ>"`. Chỉ đổi thứ không đọc (`alt`, ảnh, thứ tự, id) thì `refresh` chạy xong mà không đụng model. Cần clip mới thì thêm **`--synth`**: `tts` chạy như thường (VI tự kiểm, đổi seed; `--no-self-check`, `--max-variants`, `--check-passes`, `--dtype` đi theo).
- Chỉ khi cả hai bước của một chủ đề xong thì bản chép mới thay file cũ trong `content/.build/tts`; chủ đề lỗi giữ nguyên file cũ, `refresh` làm tiếp chủ đề khác, thoát 1.
- **Không tự `build`** (`build` thay cả thư mục gói, chỉ chạy khi không ai dùng simulator). Cuối lệnh in sẵn lệnh `build` phẳng và `--split` cho các chủ đề vừa làm; gói đủ mọi chủ đề thì đưa thêm file của chủ đề khác.
- `scripts/run-vi.sh` (khoá PID một lượt TTS VI một lúc) vẫn dùng được cho lô lớn `--synth`; đường chính là `refresh`.

**`tts` không làm mất clip thứ tiếng kia (SK-176).** Khi `tts --lang X` ghi đè một file `--out` đã có, mỗi Spoken chưa có `audio.<Y>` (Y là tiếng kia) lấy lại `audio.<Y>` của file cũ **nếu chữ `<Y>` của Spoken đó (cùng con trỏ) giống hệt** giữa input và file cũ. Chữ đã đổi thì không chép (clip cũ đọc chữ khác), mà in `clip <Y> cũ không còn khớp chữ, cần tts --lang <Y>: <file>#<pointer>`. Cuối lệnh có một dòng `Giữ audio.<Y> của file cũ …: giữ N, bỏ M`. So bằng **chuỗi chữ (NFC)**, không bằng khoá cache: file cũ là bản chép của input nên chữ trong nó chính là chữ clip được sinh từ; so khoá cache cần dựng lại chuẩn hoá và giọng của lần chạy cũ. Chữ chuẩn hoá giống mà chữ gốc khác thì bị bỏ, `tts --lang <Y> --cache-only` lấy lại từ cache mà không tốn model.

**`tts --cache-only`:** không nạp model, không gọi Whisper. Spoken có clip trong cache theo đúng khoá hiện hành thì gắn `audio.<lang>` như lần chạy thường (VI: coi như đã qua tự kiểm lúc sinh, không kiểm lại). Thiếu clip nào thì in `<file>#<pointer> · "<chữ>"`, không ghi gì (không file JSON, không `index.json`, không báo cáo, không file nghe thử `review-*`) và exit 1. Không đi cùng `--force`, `--check-all`, `--recheck`, `--pin-variant` (exit 2). Mã thoát của `refresh`: 0 mọi chủ đề xong, 1 có chủ đề lỗi, 2 sai cách gọi.

`tts` và `build` vẫn chỉ đọc JSON. Thư mục chứa `topic.json` phải mang tên slug của chủ đề (content-schema kiểm), nên bản chép ngoài `content/.build` đặt theo `<age_group>/<slug>/`.

**Fixture** (`test/fixtures/markdown/`): `valid/` là bản chép bài 1 và `_topic.md` (SK-173: test đọc bản chép này, không đọc `content/`; chủ đề đã lưu kho nên `content/` đổi không làm test đỏ); `expected.json` ghi tay mỗi ca lỗi dưới dạng sửa bản chép (thay một đoạn, cắt, thêm file, đổi tên) và dòng lỗi mong đợi (file, dòng, pointer, mã). Gốc nội dung khi chạy test là thư mục tạm chứa bản chép.

Từ SK-173 test so khớp không đọc `content/` (chỉ còn một test `validate` chạy thẳng trên bài 1 thật): sửa `content/` không làm đỏ test. **Khi muốn bài mẫu theo bản mới của `_topic.md` hoặc bài 1 (không bắt buộc), dev sinh lại trong cùng lần sửa:**

```sh
cd tools/content-cli
npm run import -- ../../content/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.md --out <tạm>/json   # chỉ topic + bài 1
cp <tạm>/json/discoverer/an-uong-lanh-manh/*.json ../../packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh/
(cd ../../packages/content-schema && node scripts/make-invalid-fixtures.mjs)        # fixtures/invalid theo bài mẫu mới
cp ../../content/discoverer/an-uong-lanh-manh/{_topic.md,01-thuc-an-cho-ta-nhung-gi.md} test/fixtures/markdown/valid/discoverer/an-uong-lanh-manh/
npm test && (cd ../../packages/content-schema && npm test)
```

SK-173: các test khớp fixture không đọc `content/`, nên bước làm mới trên chỉ cần khi chủ định đổi fixture (không bắt buộc sau mỗi lô sửa `content/`); khi làm, chép `.md` sang `test/fixtures/markdown/valid/` cùng lúc với sinh lại JSON.

Test iOS (`apps/ios/Packages/SKKit/Tests`) cũng đọc fixture này: báo ios-dev khi giá trị trong fixture đổi.

Từ [SK-062](../../docs/backlog/SK-062-discoverer-catalog-2026-11-20.md) (20/11) chủ đề *Ăn uống lành mạnh* và bài 1 lưu kho trong `content/` (`archived: true`), còn fixture giữ `archived: false` để app và test có bài hiện được. Test so `content/` với fixture coi `archived: true` là `archived: false`; mọi dòng khác vẫn phải trùng từng byte. Sinh lại theo các lệnh trên thì sửa dòng `archived:` của `topic.json`, `01-….json` và hai file `.md` chép về `false`. Đổi bài mẫu (SK-062, câu hỏi 2 cho Duy) thì làm lại cả chuỗi fixture này.

## validate: luật theo nhóm tuổi

```sh
cd tools/content-cli
npm run validate -- ../../packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh/topic.json \
                    ../../packages/content-schema/fixtures/valid/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json
```

Hoặc `node src/cli.ts validate <topic.json> <lesson.json>... [--rules <file>] [--min-app-version <x.y.z>]`. Đọc JSON (fixture gốc hoặc đầu ra của `tts`, như nhau); file `.md` và thư mục chủ đề thì xem mục "Markdown: validate, import, ids" (cùng hai bước kiểm này, sau bước đọc markdown). Không ghi gì.

1. Kiểm bằng `packages/content-schema` (Ajv + zod + kiểm chéo). Sai thì in lỗi schema, exit 1, chưa kiểm luật tuổi. Bài lẻ thì đưa kèm `topic.json`.
2. Đọc `--rules` (mặc định `content/rules.json`).
3. Với mỗi topic, lấy `rules.<age_group>.authoring` theo `age_group` **của topic**, kiểm các bài của topic đó (`src/validate/age-rules.ts`, hàm thuần; `build` gọi cùng hàm).

Mỗi dòng: `<file> <JSON pointer> [<mã>] <thông báo>`. Cảnh báo có `cảnh báo:` ở đầu thông báo và không làm exit 1. Lỗi in trước, cảnh báo sau, rồi một dòng tổng. Exit `0` = không lỗi (có thể có cảnh báo), `1` = có lỗi, `2` = sai cách gọi.

**Phạm vi:**
- Format được dùng, số lựa chọn và hình bắt buộc: áp cho từng câu ở **cả Khởi động** (`/warmup/<i>`) **và Quiz** (`/quiz/<i>`) (chỗ `tray_item` của món `build_tray` bỏ ở SK-078). Câu dùng format không được phép thì chỉ báo `age_format_not_allowed`, không kiểm tiếp số lựa chọn hay hình của câu đó.
- Hình (SK-033): mỗi chỗ thiếu `image` một dòng: `age_image_required` (lỗi) nếu chỗ đó có trong `image_required`, không thì `image_missing` (cảnh báo) nếu có trong `image_expected`. `image_brief_keywords`: mọi `Image` của topic và bài (cả ô Học, từ vựng, thẻ thưởng) phải có `brief` kết thúc bằng "Từ khoá tìm ảnh (EN): …", trừ brief dùng lại ("Dùng lại hình \`<key>\`."); brief dùng lại hình trong cùng bài mà không nêu key nào của bài thì cũng cảnh báo. Brief ghép (nhãn có chữ "ghép" như \`[sơ đồ ghép ảnh]\`, hoặc mở đầu "Ghép …", mục "Hình ghép") không cần từ khoá khi đã nêu hình dùng lại trong backtick hoặc có "Từ khoá cho <phần>: …"; không có gì thì cảnh báo "brief ghép … không có …". Brief hình tự vẽ (nhãn \`[hình vẽ]\`, \`[hình tự vẽ]\` hoặc \`[tự vẽ]\`, mục "Hình tự vẽ") không cần từ khoá: không tìm ảnh, brief tả cần vẽ gì.
- DOK, câu 1, số câu misconception, số format khác nhau, thứ tự DOK: chỉ tính 6 câu Quiz. Số format đếm mọi format có mặt, kể cả format không được phép.
- Số từ: mọi chuỗi `Spoken` (`en`) của topic và bài (câu hỏi, gợi ý, giải thích, lời nhắn, ý chính, ví dụ từ vựng…), tách câu sau `.` `!` `?` `…`, đếm từ theo khoảng trắng (từ có chữ hoặc số; ô trống `{1}` tính một từ, `—` không tính).
- `format_not_rendered`: mọi câu Khởi động và Quiz, so với bản app của chủ đề = lớn nhất của `--min-app-version` và mọi `min_app_version` của block (như `build`).
- `multi_choice_correct_spread` (SK-047, **cấp chủ đề**): gom mọi câu `multi_choice` ở **Khởi động và Quiz** của các bài trong lần gọi thuộc chủ đề, đếm theo số đáp án đúng (`correct: true`). Giới hạn = `max(1, floor(tỉ lệ × n))`, n là số câu MC của chủ đề (tỉ lệ 0.5: 1 hoặc 2 hoặc 3 câu → 1; 4, 5 → 2; 15 → 7). Một số đáp án đúng có nhiều câu hơn giới hạn thì một dòng ở file topic (pointer `/`, markdown: `_topic.md:1`), nêu chủ đề, số đáp án đúng bị lặp, số câu trên tổng, giới hạn, số câu phải đổi ít nhất, phân bố hiện tại và bài + key của các câu (`02-duong-di-cua-khong-khi q4`). Chỉ tính bài có trong lần gọi: chạy trên cả thư mục chủ đề (một bài lẻ thì n thường là 1, không báo).
- `vocab_item_uses_lesson_word` (SK-047, Đợt 1, gần đúng): mỗi `fill_blank_bank` ở **Quiz** (không tính Khởi động: câu Khởi động ôn bài khác) là câu Từ mới, nên ít nhất một từ trong `answers` có `label.en` trùng `term.en` của một **từ mới** của bài: từ trong `vocab` có `tier: core` (thiếu `tier` = core). Từ `tier: extra` (từ đọc thêm) không tính (phiên chính 15/11: content-schema gọi core là "từ mới của bài, được kiểm tra"; dải Từ mới ở Tổng kết hiện từ core); khi chỗ trống là một từ extra, dòng báo ghi thêm điều đó. So: không phân biệt hoa thường, gạch nối như khoảng trắng, bỏ dấu câu và "a/an/the" ở đầu; từ cuối nhận biến thể -s, -es, -ies, -ves, -ed, -ied, -ing (bỏ hoặc thêm e, bỏ phụ âm đôi) và vài số nhiều bất quy tắc (teeth, feet, mice, geese, children, people, men, women). Không có từ điển nên "breath" và "breathe" là hai từ. Đợt 2 (`skill`) thêm câu có `skill: vocab`, cùng khoá.

**Mã** (SK-026, Phạm vi theo agent › GĐ 0 › dev, mục 3):

| Mã | Mức | Khi nào | Pointer |
| --- | --- | --- | --- |
| `age_rules_missing` | lỗi | Nhóm của topic không có trong rules, hoặc không có `authoring` | `/age_group` của topic |
| `age_format_not_allowed` | lỗi | Format không có trong `warmup_formats` (Khởi động) hay `quiz_formats` (Quiz) | `/warmup/<i>/format`, `/quiz/<i>/format` |
| `age_option_count` | lỗi | Số phần tử ngoài `option_count[format]`: `options` (`single_choice`, `multi_choice`, `picture_bar_chart`), `items` (`order_sequence`), `bank` (`fill_blank_bank`) | mảng, vd `/quiz/0/options` |
| `age_image_required` | lỗi | Thiếu `image` ở chỗ `image_required` ghi | lựa chọn `/quiz/3/options/0`, thẻ `/quiz/3/items/1`, câu `true_false` `/quiz/5` |
| `age_first_item_dok` | lỗi | Câu quiz 1 không phải DOK `first_item_dok` | `/quiz/0/dok` |
| `age_dok_mix` | lỗi | Số câu DOK 1·2·3 khác `dok_mix` | `/quiz` |
| `age_misconception_count` | lỗi | Số câu có `misconception_id` ngoài `misconception_items` | `/quiz` |
| `age_format_variety` | lỗi | Số format khác nhau < `min_formats` | `/quiz` |
| `age_dok_order` | cảnh báo | DOK giảm giữa hai câu quiz liên tiếp | `/quiz/<i>/dok` (câu sau) |
| `quiz_hard_run` | cảnh báo (SK-174, chỉ khi `authoring.max_consecutive_hard` có trong rules) | dãy câu DOK ≥ 2 liền nhau dài hơn ngưỡng; mỗi dãy một dòng | `/quiz/<i>/dok` (câu đầu tiên vượt ngưỡng) |
| `quiz_last_item_hardest` | cảnh báo (SK-174, chỉ khi `authoring.last_item_not_hardest: true`) | câu cuối có DOK bằng DOK lớn nhất của quiz (quiz có ít nhất hai mức DOK) | `/quiz/<n-1>/dok` |
| `age_words_en` | cảnh báo | Một câu EN dài hơn `max_words_en` từ | chuỗi, vd `/quiz/2/prompt/en` |
| `multi_choice_single_correct` | cảnh báo | SK-166: câu `multi_choice` ở Khởi động hoặc Quiz có đúng 1 đáp án đúng mà `instruction.en` hứa nhiều ("Pick all…", "all the right answers"). "Pick the right answer or answers." không bị bắt. Sửa chữ hoặc đổi `single_choice` | `/quiz/4/instruction` |
| `quiz_true_false_count` | cảnh báo (SK-191) | Quiz có hơn `quiz_lint.true_false_max` (2) câu `true_false`, kể cả câu Na | `/quiz` |
| `topic_na_balance` | cảnh báo (SK-191; Discoverer, Scientist) | Trong một chủ đề, số câu Na (`speaker: na`) có đáp án Đúng ngoài `floor(n × 1/3)` … `ceil(n × 1/2)` (`quiz_lint.na_true_share`). Dòng liệt kê các câu phía thừa | `_topic.md` |
| `quiz_na_absolute` | cảnh báo (SK-191) | Lời Na **có đáp án Sai** chứa chữ tuyệt đối (`quiz_lint.na_absolute_words`, nguyên từ, VI giữ dấu) | `.../statement` |
| `topic_longest_answer` | cảnh báo (SK-191; Scientist) | Trong một chủ đề (từ `min_items` câu `single_choice` ở Khởi động + Quiz), đáp án đúng là `label.en` dài nhất duy nhất ở hơn `max_share` (40%) số câu | `_topic.md` |
| `quiz_prompt_says_answer` | cảnh báo (SK-191) | `single_choice`, `fill_blank_bank`: một chữ có nghĩa (EN) của câu hỏi có ở nhãn đáp án đúng, không ở nhãn sai nào; bỏ qua khi một lựa chọn sai lặp một chữ khác của câu hỏi ("more land or more water?") | `.../prompt` |
| `format_not_rendered` | lỗi ở `build`, cảnh báo ở `validate` | Format chưa hiện được ở bản app của chủ đề; SK-080: cả dạng Chơi (`PLAY_FIRST_APP_VERSION`: `sort_into_groups` 0.1.0, `arrange_board` chưa có) | `/quiz/<i>/format`, `/play/type` |
| `image_missing` | cảnh báo | Thiếu `image` ở chỗ `image_expected` ghi (SK-033); Duy duyệt bài thử thì chuyển chỗ đó sang `image_required`. Không báo ở nội dung lưu kho (SK-062) | câu `/quiz/1`, lựa chọn `/quiz/0/options/2`, thẻ từ `/quiz/1/bank/0`, món `/play/items/3` |
| `image_brief_keywords` | cảnh báo | `brief` thiếu "Từ khoá tìm ảnh (EN): …" (khi `image_search_keywords: true`), brief dùng lại không nêu key, hoặc brief ghép không có từ khoá lẫn hình dùng lại. Không báo ở nội dung lưu kho (SK-062) | `…/image/brief`, hoặc `…/image` khi không có brief |
| `image_reuse_target_missing` | cảnh báo | SK-071 (tester 29/11): brief dùng lại hình của **bài khác** ("Dùng lại hình \`<key>\` ở bài \`<chủ đề>/<bài>\`", "ở bài hai", \`<chủ đề>/<bài>/<key>\`, hoặc một phần của brief ghép) mà bài đó không còn khoá ấy (khoá khay cũ trong `legacy_tray_images` / khối `build_tray` của markdown vẫn tính là còn), hoặc không có bài đó. Markdown: bài đích ngoài lượt gọi thì đọc từ gốc nội dung, nên `validate` một thư mục chủ đề hay một bài lẻ cũng kiểm được; JSON: chỉ kiểm khi bài đích có trong lượt gọi. Bài đích có lỗi markdown thì không kiểm. Chỉ khi `image_search_keywords: true`; không báo ở nội dung lưu kho. File chọn ảnh có thể vẫn giữ mục của khoá đã bỏ (images vẫn chạy), nhưng brief nên trỏ sang hình đang có | `…/image/brief` |
| `multi_choice_correct_spread` | lỗi (SK-047: cảnh báo trong lúc content-editor sửa 40 bài, lỗi từ 15/11) | Trong một chủ đề, một số đáp án đúng có quá `max(1, floor(multi_choice_correct_spread × n))` câu MC. Chỉ đếm bài đang chơi: bỏ bài `archived: true` và mọi bài của chủ đề `archived: true` (SK-062) | `/` của topic |
| `vocab_item_uses_lesson_word` | cảnh báo | `fill_blank_bank` ở Quiz không có từ nào trong `answers` trùng một từ `tier: core` của `vocab` (khi `vocab_item_uses_lesson_word: true`) | `/quiz/<i>/answers` |
| `fact_words_en` | lỗi | SK-070: `fact.en` của một `#### group` (`explore_groups`) dài hơn `max_words_en` của nhóm (Explorer 8, Discoverer 10). Đếm cả `fact` bằng cùng hàm đếm từ của `age_words_en` (fact là một câu nên không tách câu). Fact không có thêm dòng `age_words_en` | `/learn/<b>/groups/<g>/fact/en` |
| `fact_same_as_sentence` | lỗi | SK-070: `fact.en` hoặc `fact.vi` trùng `sentence` cùng thứ tiếng của một `#### group` trong bài (của chính nó hay group khác). "Trùng" = giống nhau sau khi bỏ hoa thường, dấu câu và khoảng trắng thừa | `/learn/<b>/groups/<g>/fact/en` hoặc `…/vi` |
| `fact_same_as_reward` | cảnh báo | SK-070: `fact` trùng (như trên) `fact` của thẻ thưởng (`## Thưởng`) của bài: bé mất điều bất ngờ của thẻ | `/learn/<b>/groups/<g>/fact/en` hoặc `…/vi` |
| `fact_age_group` | cảnh báo | SK-070, SK-076 (trước 27/11 tên `fact_not_explorer`): có `fact` ở bài của nhóm tuổi chưa hiện "Bé có biết?" (`FACT_AGE_GROUPS` = Explorer, Discoverer; còn lại Scientist) | `/learn/<b>/groups/<g>/fact` |
| `fact_numbers` | cảnh báo | SK-076 (Discoverer, Quyết định 4) và SK-070 luật 12 (Explorer), bảng `FACT_NUMBER_RULES` trong `age-rules.ts`: `fact.en` có quá một con số (Discoverer: "zero" và "one hundred" viết bằng chữ cùng câu, hai mốc nhiệt độ, tính là một số); có số lớn hơn mốc của nhóm (Explorer 10, luôn báo, không có ngoại lệ; Discoverer 100, trừ khi chữ EN khác của bài, ngoài `fact`, đã có số đó; SK-076 Quyết định 9); dùng đơn vị nhóm không dùng ở `fact.en` (tấn, km, kilometre/kilometer, km/h, mph, mile, `°`) hay ở `fact.vi` (`FACT_UNITS_VI`, bản VI của từng đơn vị EN: tấn, km, ki-lô-mét, cây số, km/h, km/giờ, ki-lô-mét/giờ, dặm, dặm/giờ, `°`; "tấn công" không tính; pointer `/fact/vi`), kể cả viết liền chữ số ("300km", "100km/h", "100km/giờ" như "300 km": số và đơn vị đều được đếm); đơn vị có "/" là một đơn vị (`km/h`, `km/giờ` không kèm `km`); nói "độ" (Explorer: không bao giờ; Discoverer: chỉ "zero degrees" / "one hundred degrees" viết bằng chữ; ở `fact.vi` là "độ" ngay sau một con số, chữ số hay chữ: "100 độ", "vài độ"; chỉ "không độ" / "một trăm độ" viết bằng chữ được qua ở Discoverer; "nhiệt độ", "tốc độ", "độ ẩm" không tính). Một dòng mỗi vấn đề. Đếm số: chuỗi chữ số hoặc từ số liền nhau ("twenty-five", "one hundred and two", "3,000", "millions") là một số; không tính số thứ tự ("first"), "one" làm đại từ ("this one", "one of"), "one by one". Gần đúng nên là cảnh báo; tester vẫn rà bằng mắt | `/learn/<b>/groups/<g>/fact/en` |
| `play_type_not_allowed` | lỗi | SK-071: `type` của `## Chơi` không có trong `play_types` của nhóm tuổi (`authoring.play_types` trong `rules.json`; thiếu khoá thì `PLAY_TYPES_BY_AGE` trong `age-rules.ts`: Explorer và Discoverer `sort_into_groups` (Discoverer từ SK-079), Scientist rỗng). Vd `sort_into_groups` ở Scientist. Bốn mã khay của SK-072 (`explorer_tray_rule`, `tray_rule_age`, `tray_message_unused`, `tray_unreachable`) bỏ cùng `build_tray` ở SK-078 | `/play/type` |
| `play_legacy_tray` | cảnh báo | SK-078 (thay `explorer_play_legacy` của SK-071): `## Chơi` của bài (mọi nhóm tuổi) còn `### tray` `type: build_tray`. `convert` đọc rồi bỏ khối này, bài không có `play`, đi thẳng Học → Quiz; không xét `play_types`. Một dòng mỗi bài; không báo ở bài lưu kho (`ARCHIVED_SKIPS`). Hết khi bài đổi sang giỏ (SK-071 bước 2) hay dạng mới (SK-079, SK-080) | `/play/type` |
| `sort_image_required` | lỗi | SK-071: giỏ (`#### group`) hoặc thẻ (`#### item`) của `sort_into_groups` thiếu `image` | `/play/groups/<g>`, `/play/items/<j>` |
| `sort_feedback_required` | lỗi | SK-071: thẻ của `sort_into_groups` thiếu `feedback.en/.vi` (gợi ý khi xếp sai, không nói đáp án; số từ EN do `age_words_en` đếm như mọi câu) | `/play/items/<j>` |
| `arrange_layout_not_allowed` | lỗi | SK-080: `layout` của `arrange_board` (Chơi hay câu Khởi động/Quiz) không có trong `authoring.arrange_layouts` của nhóm (rules.json hiện chỉ ghi bốn layout của đợt 1 ở cả ba nhóm) | `/play/layout`, `/quiz/<i>/layout` |
| `arrange_card_count` | lỗi | SK-080: số thẻ bé phải đặt (`cards` trừ thẻ của ô `fixed`) ngoài `authoring.arrange_card_count` (Explorer 3–5, Discoverer 3–6, Scientist 4–6) | `/play/cards`, `/quiz/<i>/cards` |
| `arrange_feedback_required` | lỗi | SK-080: thẻ Chơi `arrange_board` bé phải đặt (không phải thẻ của ô mốc) thiếu `feedback.en/.vi`. Câu quiz không cần (đã có `hint`, `explanation_*`) | `/play/cards/<j>` |
| `arrange_layout_mismatch` | cảnh báo | SK-080: bài có `thinking_tool` mà layout của Chơi (`arrange_board`; giỏ `sort_into_groups` tính là `groups`) hay câu 5 (`arrange_board`, `picture_bar_chart`) lệch bảng: sequence, causal_chain → `row`; cluster → `groups`, `venn`, `tree`; feedback_loop → `cycle`; spectrum, timeline → `axis`; layer → `stack`; comparison → `table`, `picture_bar_chart`; hierarchy → `tree`. Hình khác (tension, constellation, open_field) và format không phải hình thì không so | `/play/layout`, `/play/type`, `/quiz/4/layout`, `/quiz/4/format` |
| `arrange_slot_count_explorer` | cảnh báo | SK-080 (designer/tester 29/11): bảng `arrange_board` Explorer nhiều ô hơn mức app vẽ được với vùng chạm 72 pt trên iPhone: `axis` > 4, `cycle` > 5, `stack` > 4 ô (tính cả ô mốc). `row` không giới hạn (từ 5 ô app gập thành đường rắn hai hàng). Câu quiz Explorer không có `arrange_board` nên chỉ xét Chơi | `/play/slots` |
| `sort_count` | lỗi | SK-079: số giỏ ngoài `authoring.sort_group_count` hoặc số thẻ ngoài `authoring.sort_item_count` của nhóm tuổi (`rules.json`: Explorer 2–3 / 4–6, Discoverer 2–3 / 4–8). Thiếu khoá thì chỉ theo content schema (2–3 giỏ, 4–8 thẻ ở mọi nhóm từ SK-079 mục B) | `/play/groups`, `/play/items` |
| `hint_missing` | cảnh báo | SK-084: câu Khởi động hay Quiz (mọi nhóm) không có `hint`, một phía không có chữ, hay là chỗ giữ chỗ (`TODO`, `…`, `?`). content-schema đã bắt buộc `hint.en/.vi` không trống, nên trên nội dung hợp lệ mã này chỉ bắt chỗ giữ chỗ. Không báo ở bài lưu kho | `/warmup/<i>/hint`, `/quiz/<i>/hint` |
| `hint_reveals_answer` | cảnh báo | SK-084: `hint.en` chứa `label.en`, hay `hint.vi` chứa `label.vi`, của một đáp án đúng (`single_choice`, `multi_choice`, `picture_bar_chart`: lựa chọn `correct`; `fill_blank_bank`: từ trong `answers`; không xét `true_false`, `order_sequence`). So cả từ, chữ thường, bỏ dấu (`đ` = `d`); EN bỏ mạo từ đầu nhãn, nhận -s/-es/-ed/-ing ở từ cuối; nhãn ≤ 3 chữ cái phải trùng cả dấu (VI "cá" khác "cả"). Gần đúng: "sao biển" vẫn chứa "biển". Một dòng mỗi câu mỗi thứ tiếng | `.../hint/en`, `.../hint/vi` |
| `hint_too_long` | cảnh báo | SK-084: số từ của cả `hint.en` (đếm như `age_words_en`) quá `max_words_en` của nhóm; hint là một câu (TEMPLATE), hai câu thì cộng lại. `age_words_en` không đếm hint nữa (một vấn đề một dòng) | `.../hint/en` |
| `hint_names_position` | cảnh báo | SK-084, TEMPLATE "Thứ tự trên màn" (SK-047): hint nói vị trí trên màn. EN: từ chỉ chỗ trước từ chỉ thẻ ("first card", "last picture", "left one"), "on/to the left/right", "left-hand", "the one above". VI: từ chỉ thẻ trước từ chỉ chỗ ("thẻ đầu", "hình bên trái", "ô cuối cùng"), "bên trái/phải". Không báo: từ chỉ thời gian đứng một mình ("What happens first?"), "the right answer", từ chỉ chỗ viết hoa giữa câu (tên ô Học: "the Middle picture", "ô Cuối chuỗi") | `.../hint/en`, `.../hint/vi` |
| `sort_image_reused` | lỗi | SK-071: ảnh giỏ là ảnh của một thẻ. `validate`: brief "Dùng lại hình" của giỏ dẫn tới ảnh thẻ (hay cả hai cùng dùng lại một hình), hoặc trùng `alt.en`. `build` so thêm asset sau khi điền ảnh (bắt cả `same_as` trong file chọn ảnh, cùng một ảnh chọn hai lần) | `/play/groups/<g>/image` |
| `alt_words_en` | cảnh báo | SK-069 mục 3: `alt.en` của một hình (mọi chỗ) dài hơn `alt_max_words_en` của nhóm (thiếu khoá = 10). Từ có gạch nối tính hai từ. Không báo ở bài lưu kho | `<chỗ hình>/alt/en` |
| `choice_alt_missing` | cảnh báo | SK-175: lựa chọn có ảnh của câu `single_choice` Explorer (Khởi động, Quiz) mà `alt.en` hoặc `alt.vi` rỗng. VoiceOver đọc `alt` của thẻ trước khi bé trả lời. Chỉ khi `explorer.authoring.choice_alt_function_words` có trong rules. Không báo ở bài lưu kho | `<câu>/options/<j>/image/alt/<en\|vi>` |
| `choice_alt_duplicate` | cảnh báo | SK-175: hai lựa chọn của một câu `single_choice` Explorer có `alt` giống hệt (EN và VI riêng; bỏ qua hoa/thường, khoảng trắng, dấu chấm cuối). Báo cả hai lựa chọn | như trên |
| `choice_alt_reveals_prompt` | cảnh báo | SK-175: `alt` của lựa chọn **đúng** có một từ nội dung của `prompt` cùng thứ tiếng mà `alt` của mọi lựa chọn sai không có. EN: từ ≥ 3 chữ, cắt đuôi `-s`, `-es`, `-ies`, `-ing`. VI: âm tiết đơn và cặp hai âm tiết liền nhau. Từ chức năng (EN, VI) lấy từ `explorer.authoring.choice_alt_function_words` của `content/rules.json`; thêm từ vào đó khi gặp báo nhầm do từ chung, hoặc ghi dòng `>` lý do | như trên |
| `key_point_picture` | cảnh báo | SK-069 mục 7: ghép ảnh thẻ Tổng kết như app (`src/validate/key-points.ts`, chép `KeyPointPictures` của `LessonRecap.swift`; vector chung `key-point-pictures.json`). Thông báo mở đầu bằng lý do: `no_shared_words` (một ý chính chung dưới hai từ với mọi ô Học, tính trên ma trận điểm), `same_best_group` (hai ý cùng "ô tốt nhất" theo thứ tự bước 3; một dòng mỗi ô, ở ý đầu), `declared_mismatch` (dòng `>` "Ghép ý chính … ý một ghép ô <nhãn> …" của bài ghi ô khác app; chỉ xét khi bài có dòng đó). `rules.json` `key_point_picture: false` thì tắt. Không báo ở bài lưu kho | `/key_points/<i>/en` |
| `cover_image_unknown` | lỗi | Frontmatter `cover_image:` (JSON `cover_image.image_key`) không phải khoá của một Image trong bài (khoá khay cũ `legacy_tray_images` không tính: không vào gói). Gợi ý khoá đầy đủ nếu phần cuối khớp một hình | `/cover_image` |
| `cover_image_alt_missing` | lỗi | Hình được `cover_image:` trỏ tới thiếu `alt.en` hoặc `alt.vi` (rỗng hoặc chỉ khoảng trắng); gói đưa hình này làm ảnh bìa nên cần alt cả hai thứ tiếng (SK-118) | `/cover_image` |
| `lesson_order_duplicate` | lỗi | Hai bài **chưa lưu kho** cùng chủ đề trùng `order` (thứ tự danh sách và số "Bài n" không rõ). Bài `archived: true` (của bài hay của chủ đề) không tính, nên bài mới được dùng lại số của bài lưu kho. Báo ở mọi bài trong nhóm trùng. Lần gọi chỉ có một phần bài thì chỉ so các bài có trong lần gọi | `/order` |

SK-191: năm mã `quiz_*` / `topic_na_balance` / `topic_longest_answer` bỏ qua bài lưu kho; ngưỡng ở `rules.<nhóm>.authoring.quiz_lint` (thiếu khoá thì không kiểm). `build` gộp chúng thành một dòng đếm. Báo cáo cả kho: `node tools/content-cli/scripts/quiz-lint-report.ts [--out docs/quiz-lint-<ngày>.md]` (chạy từ gốc repo).

**Nội dung lưu kho** ([SK-062](../../docs/backlog/SK-062-discoverer-catalog-2026-11-20.md)): bài `archived: true`, hoặc mọi bài của chủ đề `archived: true`, vẫn nằm trong `content/` nhưng app không hiện. Luật gộp nhiều bài của một chủ đề (hiện chỉ có `multi_choice_correct_spread`) không đếm nó; cảnh báo "hoàn thiện" (`image_missing`, `image_brief_keywords`, `md_needs_check`) không báo ở nó. Luật của từng bài (format, số lựa chọn, DOK, `age_image_required`, `age_words_en`…) vẫn chạy như cũ, để bài lưu kho còn đúng nếu có ngày bỏ `archived`. `build` dùng cùng luật này; gói vẫn chứa bài lưu kho như trước (app bỏ qua).

**`authoring`** (`content/rules.json`, khoá của `<nhóm>.authoring`; định dạng ở `schema/rules.schema.json#/$defs/Authoring`):

| Khoá | Explorer | Discoverer | Scientist |
| --- | --- | --- | --- |
| `quiz_formats` | `single_choice`, `true_false`, `order_sequence` | 6 format v1 | 6 format v1 |
| `warmup_formats` | `single_choice`, `true_false` | `single_choice`, `multi_choice`, `true_false`, `fill_blank_bank` | như Discoverer |
| `option_count` | `single_choice` [2, 3], `order_sequence` [3, 3] | `single_choice` [3, 4], `multi_choice` [2, 6], `order_sequence` [3, 5], `picture_bar_chart` [3, 4] | `single_choice` [4, 4], `multi_choice` [2, 6], `order_sequence` [3, 6], `picture_bar_chart` [4, 4] |
| `image_required` | `choice_option`, `sequence_item`, `true_false` | không | không |
| `image_expected` (SK-033) | `question`, `choice_option`, `sequence_item`, `bank_word` (SK-078 bỏ `tray_item`) | như Explorer | như Explorer |
| `image_search_keywords` (SK-033) | `true` | `true` | `true` |
| `dok_mix` | [3, 3, 0] | [2, 3, 1] | [1, 3, 2] |
| `first_item_dok` | 1 | 1 | 1 |
| `misconception_items` | [1, 1] | [1, 1] | [1, 2] |
| `min_formats` | 2 | 3 | 3 |
| `max_words_en` | 8 | 10 | 15 |
| `multi_choice_correct_spread` (SK-047) | không (không có MC) | 0.5 | 0.5 |
| `vocab_item_uses_lesson_word` (SK-047) | không (không có FB) | `true` | `true` |

- `arrange_layouts`, `arrange_card_count` (SK-080, tuỳ chọn): layout `arrange_board` được dùng (`arrange_layout_not_allowed`) và `[min, max]` số thẻ bé phải đặt (`arrange_card_count`). rules.json: cả ba nhóm `["row", "cycle", "axis", "stack"]` (đợt 1; ticket ghi thêm `groups` cho Explorer và `tree`, `table`, `groups` cho Discoverer, thêm khi content schema có ở đợt 2); Explorer `[3, 5]`, Discoverer `[3, 6]`, Scientist `[4, 6]`. `image_required` thêm chỗ `arrange_card` ở Explorer và Discoverer. Cách chơi `arrange_mode` nằm ở cấp nhóm (bảng trên), không trong `authoring`.
- `play_types` (SK-071, tuỳ chọn): type dùng được ở `## Chơi`. Thiếu khoá thì theo `PLAY_TYPES_BY_AGE` (Explorer và Discoverer `sort_into_groups`, `arrange_board`; Scientist `arrange_board`, SK-080). SK-079: Discoverer `["sort_into_groups"]` (3 giỏ cùng lúc, có nhãn chữ); Scientist `[]` tới khi SK-080 thêm dạng mới; mảng rỗng được phép; `build_tray` không còn trong enum. Xem `play_type_not_allowed`, `play_legacy_tray`.
- `hint_warnings` (SK-084, tuỳ chọn): `false` tắt bốn mã `hint_*`; thiếu khoá = bật. Nhóm thiếu `authoring` thì không kiểm.
- `sort_group_count`, `sort_item_count` (SK-079, tuỳ chọn): `[min, max]` số giỏ, số thẻ của `sort_into_groups`; ngoài khoảng là `sort_count`. Explorer `[2, 3]`, `[4, 6]`; Discoverer `[2, 3]`, `[4, 8]`. Thiếu khoá thì chỉ theo content schema.
- `multi_choice_correct_spread`: số trong (0, 1], thiếu thì không kiểm. `vocab_item_uses_lesson_word`: boolean, thiếu = `false`. **Mức** của hai mã nằm ở bảng `ISSUE_LEVELS` (`src/validate/age-rules.ts`), không ở `rules.json` (file này đi vào manifest và chỉ được thêm khoá, nên không thêm cờ tạm). `multi_choice_correct_spread` là cảnh báo trong lúc content-editor sửa 40 bài Discoverer và là **lỗi** từ 15/11, khi nội dung đã đạt: `validate` exit 1, `build` dừng. `vocab_item_uses_lesson_word` giữ cảnh báo vì chỉ so gần đúng. Đổi mức một mã: sửa dòng của nó trong `ISSUE_LEVELS`, cùng dòng trong `test/age-rules.test.ts` và bảng mã ở trên.
- `[min, max]` tính cả hai đầu; `rules.ts` kiểm `min <= max` và tổng `dok_mix` = 6. "`multi_choice` ≤ 6" ghi [2, 6]: 2 là mức tối thiểu của schema. Format không có trong `option_count` chỉ theo giới hạn của schema (vd `fill_blank_bank` chưa có luật số từ trong ngân hàng). `max_words_en` thiếu thì không kiểm.
- `image_required`, `image_expected` (cùng tập chỗ, `schema/rules.schema.json#/$defs/ImageSlot`): `question` = trường `image` của chính câu, mọi format; `choice_option` = mọi lựa chọn của `single_choice`, `multi_choice` (không gồm `picture_bar_chart`: bé chạm cột, lựa chọn không có hình, SK-043 14/11); `sequence_item` = mọi thẻ `order_sequence`; `true_false` = trường `image` của chính câu `true_false`; `bank_word` = mọi thẻ từ của `fill_blank_bank` (`tray_item` bỏ ở SK-078; ảnh giỏ và thẻ của `sort_into_groups` có mã riêng `sort_image_required`, không theo hai danh sách này). Một chỗ có trong cả hai danh sách thì là lỗi. `image_expected`, `image_search_keywords` là khoá tuỳ chọn (thiếu thì không kiểm); app và server bỏ qua cả `authoring`.
- Chưa kiểm bằng máy: câu misconception của Explorer đặt ở câu 6; số từ EN trên một màn; tỉ lệ đúng kỳ vọng; vùng chạm (việc của app).

**Bảng format → bản app** (`src/validate/format-renderers.ts`, một chỗ cho `build` và `validate`; nguồn: `hasRenderer(for:)` của iOS, `LessonPlayer/ContentScoring.swift`). App chọn màn theo `age_group` của chủ đề (SK-040: Explorer có màn riêng; Scientist chạy như Discoverer), nên bảng có một cột mỗi kiểu màn:

| Format | Discoverer, Scientist | Explorer |
| --- | --- | --- |
| `single_choice`, `true_false` | 0.1.0 | 0.1.0 |
| `multi_choice`, `fill_blank_bank` | 0.1.0 | chưa có (luật Explorer cũng không cho dùng) |
| `order_sequence` | 0.1.0 (SK-043, màn A2) | 0.1.0 (SK-040) |
| `picture_bar_chart` | 0.1.0 (SK-043, màn A2) | chưa có (luật Explorer cũng không cho dùng) |
| `arrange_board` (SK-080) | 0.3.0 (ios-dev 29/11, câu trong `DiscovererQuestionStep`) | chưa có (đợt 1 luật Explorer cũng không cho dùng ở Quiz, PM 29/11 chiều T12 (b)) |

Dạng Chơi cũng có bảng (`PLAY_FIRST_APP_VERSION`, SK-080): `sort_into_groups` 0.1.0, `arrange_board` 0.3.0 (`ArrangeStep`, mọi nhóm). App không có renderer thì bỏ bước Chơi (không hỏng bài), nhưng `build` vẫn chặn như format quiz để Chơi mới không lọt tới app chưa vẽ được.

**Gói có `arrange_board` build với `--min-app-version 0.3.0`** (dev 29/11). `PACK_MIN_APP_VERSION` giữ 0.2.0: sàn này chỉ nâng khi app cũ không decode được gói (SK-078); app trước 0.3.0 vẫn decode gói có `arrange_board` (Chơi lạ bỏ bước, câu lạ bỏ câu), nên đây là cổng theo format như SK-026. Không có cờ thì `build` báo `format_not_rendered` (lỗi) ở `/play/type` và `/quiz/<i>/format`; `validate` không cờ chỉ cảnh báo. Cờ áp cho mọi chủ đề trong lần build, nên cả gói thành 0.3.0 (bằng bản app hiện tại, chưa bản nào phát hành).

App cũ gặp format chưa có renderer thì bỏ câu, quiz còn dưới 6 câu và sao lệch. Vì vậy `build` báo lỗi khi bài dùng format mà bản app của chủ đề chưa hiện được: khi có renderer, build với `--min-app-version` ≥ bản đó, app cũ thấy chủ đề "cần cập nhật". Câu dùng format mà luật nhóm không cho thì chỉ báo `age_format_not_allowed`, không báo thêm `format_not_rendered`. ios-dev đề xuất sửa bảng mỗi khi thêm renderer; `test/age-rules.test.ts` kiểm mỗi cột có đủ mọi format của content-schema.

Quy ước bản app (dev 12/11; SK-078 28/11: gói từ đây có `min_app_version` ≥ 0.2.0 vì `play` tuỳ chọn, ios-dev nâng `MARKETING_VERSION` lên 0.2.0 cùng lúc; bảng renderer dưới vẫn ghi 0.1.0 vì bản 0.2.0 hiện được mọi format đó): `MARKETING_VERSION` của iOS là 0.1.0 (`apps/ios/Config/Base.xcconfig`) và chưa bản nào phát hành (SK-020 chưa làm: chưa TestFlight, chưa store). Renderer vào trước bản phát hành đầu tiên thì ghi 0.1.0, bằng mặc định `--min-app-version`, nên `validate`/`build` không cần cờ (Explorer `order_sequence`). Từ khi một bản đã phát hành, renderer mới ghi bản `MARKETING_VERSION` kế tiếp (ios-dev tăng số), và nội dung dùng nó phải build với `--min-app-version` (hoặc `min_app_version` của block) bằng bản đó.

**Bài Scientist: Đọc, Thí nghiệm, Câu hỏi mở (SK-101, dev 02/12).** Cú pháp markdown: ticket `docs/backlog/SK-101-scientist-lesson-format.md`, mục "Hợp đồng markdown Scientist". Tóm tắt máy đọc: `## Đọc` là tên khác của `## Học` (cùng `learn[]`), có `### read` (`type: read_passage`, `#### paragraph`, `#### think`, `stop.after`, `stop.question.*`); `## Thí nghiệm` (tuỳ chọn, 0–1 `###`, `type: home_experiment`, `#### material`, `#### predict`, `#### step`, `#### observe`) thành `lesson.experiment`; `## Câu hỏi mở` (0–1 `###`, `type: open_response`, `hints.<n>.*`, `sample.*`, `#### point`) thành `lesson.open_response`. Từ in đậm `**word**` (hoặc `**word**{key}`) trong `text.en` thành `terms[]` (key từ vựng, vị trí UTF-16 trên chữ đã bỏ dấu); từ không có ở `## Từ vựng` là `md_ref_unknown`, `**` ở `text.vi` hoặc chưa đóng là `md_bad_value`.

Luật ở `rules.json › scientist.authoring.read_passage / home_experiment / open_response` (`src/validate/scientist-rules.ts`; nhóm không có khoá thì không kiểm, bài có block đó thì cảnh báo `lesson_block_age_group`):

| Mã | Mức | Khi nào |
| --- | --- | --- |
| `read_passage_count` | lỗi | bài không có đúng một `read_passage` |
| `read_paragraph_count` | lỗi | số đoạn ngoài `paragraph_count` (3–5) |
| `read_words_total` | lỗi | tổng từ EN các đoạn ngoài `words_total` (150–250) |
| `read_paragraph_words` | lỗi | một đoạn quá `paragraph_max_words` (55) |
| `read_paragraph_chars` | cảnh báo | một đoạn quá `paragraph_max_chars` (EN 270, VI 265 ký tự, SK-129; đếm ký tự Unicode sau NFC kể cả dấu cách, bỏ `**` và `{key}`). Designer lượt 3 (02/12): chữ dài theo ký tự, không phải số từ, làm thẻ đoạn tràn iPhone khi bật VI; TEMPLATE ghi mức soạn 290 / 270 để còn dư. Thiếu khoá thì không kiểm |
| `read_stop_words` | cảnh báo | câu Dừng lại nghĩ quá 15 từ, lựa chọn quá 6 từ |
| `read_fact_count` | cảnh báo | hơn `max_facts` (1) đoạn có `fact` |
| `experiment_words` | cảnh báo | mục tiêu > 12, bước (cả `adult`) > 22, giải thích > 45 từ |
| `experiment_material_count` | cảnh báo | hơn `material_count_ok` (4) món (schema cho tối đa 6) |
| `experiment_material_unknown` | cảnh báo | `material_id` ngoài thư viện icon `material_ids` |
| `experiment_material_label` | cảnh báo | nhãn đồ dùng thiếu chữ bắt buộc của `material_label_requires` (pm 02/12: `glass_jar` ghi "plastic" / "nhựa": "lọ (nhựa hoặc thuỷ tinh)") |
| `experiment_material_banned` | lỗi | chữ trong `banned` (lửa, dao, điện lưới, hoá chất, nước sôi…) ở `label` đồ dùng, `material_id` hay chữ của bước, so cả từ (gạch nối nối từ: "xăng-ti-mét" không phải "xăng"); cụm trong `banned_exceptions` (núi lửa, cồn cát, dao động) bỏ qua |
| `experiment_topic_count` | cảnh báo | chủ đề có ít hơn `per_topic_min` (1) hay nhiều hơn max(1, floor(0,5 × số bài)) bài có thí nghiệm |
| `open_response_count` | lỗi | bài thiếu `## Câu hỏi mở` |
| `open_response_words` | lỗi | câu hỏi mở > 15 từ, câu mẫu > 40 từ |
| `open_response_point_words` | cảnh báo | một ý > 6 từ |
| `lesson_block_age_group` | cảnh báo | block Scientist ở nhóm không có luật cho nó |

Hình của các block này theo `image_required` / `image_expected` như câu quiz, chỗ mới: `read_paragraph`, `read_choice`, `experiment_choice`, `experiment_step`, `open_question` (Scientist để ở `image_expected`: cảnh báo `image_missing`). Ba block vẽ được từ app 0.4.0 (`BLOCK_FIRST_APP_VERSION`, đặt tạm, ios-dev xác nhận): `build` không có `--min-app-version 0.4.0` thì báo `format_not_rendered` ở `/learn/<i>/type`, `/experiment/type`, `/open_response/type`. `tts` không cần gì riêng: mọi chữ của ba block là `Spoken` nên mỗi đoạn, câu Dừng lại nghĩ, bước, câu hỏi mở, gợi ý, câu mẫu, ý chấm có clip EN và VI riêng. XP nỗ lực ở cấp nhóm (app đọc): `xp_open_response` (xem câu mẫu) và `xp_experiment` (tới bước Giải thích của thí nghiệm; "Làm sau" = 0), cả hai 10, vector `lesson-xp`. Thư viện `material_ids` (pm chốt lượt 2): có `scissors` (kéo trẻ em đầu tròn, bước dùng kéo ghi `adult.*`), không có `peanut` (dị ứng). Tỉ lệ khung ảnh 5 chỗ mới ở `image-slots.json` (designer lượt 2): `read_paragraph` 3:2 (ngưỡng 1,4), `read_choice` 3:2, `experiment_choice` 3:2, `experiment_step` 8:5, `open_question` 5:2 (ngưỡng 1,6). Tổng kết: bài không có `explore_groups` ghép ý chính với **câu đầu** mỗi đoạn `read_passage` (`leadSentence`: tới dấu `.`, `!`, `?` đầu tiên có khoảng trắng hoặc hết chữ theo sau; `recapGroups`), `validate --key-points` in bảng theo đoạn. Test: `test/scientist.test.ts` (fixture `test/fixtures/scientist/`).

**Fixture** (`test/fixtures/age-rules/`, dữ liệu test, không phải nội dung cho trẻ; sinh bằng `npm run make-age-fixtures`, đừng sửa tay):
- `valid/explorer/fixture-explorer/`, `valid/scientist/fixture-scientist/`: một bài tối thiểu hợp lệ mỗi nhóm. Discoverer dùng bài 1 của `packages/content-schema/fixtures/valid`.
- `invalid/*.json`: mỗi file là một bài hợp lệ với đúng **một** lỗi luật tuổi; `expected.json` ghi tay pointer và mã mong đợi. Cảnh báo không tính.

## Ảnh: images search, chọn, images fetch (SK-033)

Ảnh chụp thật hoặc hình vẽ gần thực tế từ nguồn miễn phí cho phép dùng thương mại; không lấy hình AI từ nguồn ngoài. Đồ vật không có ảnh miễn phí hợp lệ thì Science Kids tự vẽ (Duy 10/11; designer hoặc agent vẽ, kể cả vẽ bằng AI): mục "Hình tự vẽ". Quy trình cho một bài:

```sh
# 1. Tìm ứng viên (không tải ảnh): content/.build/images/<topic_slug>/<lesson_slug>/candidates.html + candidates.json
npm --prefix tools/content-cli run images -- search content/discoverer/be-mat-trai-dat/01-dat-va-nuoc-tren-trai-dat.md
# 2. Mở candidates.html, xem trang gốc từng ảnh, chọn; chép JSON ở cuối trang vào file chọn ảnh:
#    content/images/discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat.json   (trong git)
# 3. Tải, kiểm lại giấy phép ở nguồn, xử lý vào cache content/.images/ (ngoài git)
npm --prefix tools/content-cli run images -- fetch content/images/discoverer/be-mat-trai-dat
# 4. build như cũ: điền image.asset, chép assets/<sha256>.jpg, credit vào manifest
```

**Quy tắc giấy phép** (SK-033 "Đề xuất" 2; `src/images/license.ts`, cả `search` lẫn `fetch` dùng):
- Nhận: CC0 1.0; public domain có nhãn trên trang gốc (Commons `Public domain`); PDM 1.0; CC BY mọi phiên bản (kể cả bản port) khi nguồn ghi tác giả.
- Loại: BY-SA, NC, ND, GFDL và giấy phép copyleft khác; nhãn không rõ ("Attribution", "No restrictions", "Copyrighted free use", không ghi); file Commons có `Restrictions` (personality = người nhận ra được, trademarked, insignia = huy hiệu cơ quan) hoặc `NonFree`; kết quả Openverse đánh dấu `mature`; ảnh nhỏ hơn 600 px cạnh dài; GIF.
- Ngoại lệ quốc kỳ (Duy 15/12, cho-duy mục 20a, SK-181): mục ảnh Commons đơn hoặc phần ghép (`parts[]`) khai báo `"national_flag": true` thì nhận file có `Restrictions` chỉ gồm `insignia` (Commons gắn nhãn này cho mọi file `Flag of …`). Mọi nhãn khác (`trademarked`, `personality`…) vẫn loại, kể cả đi kèm `insignia`; không khai báo `national_flag` mà có `insignia` vẫn loại. Chỉ `fetch` (có manifest) dùng ngoại lệ; `search` không đổi. Giấy phép (public domain, CC0, CC BY) vẫn phải hợp lệ như mọi ảnh.
- Ảnh CC0, public domain, PDM được sửa `title` cho trung tính (tên hiện ở màn "Nguồn hình"); ảnh CC BY phải giữ `title` như nguồn ghi (CC BY 2.0, 3.0 yêu cầu), `fetch` báo lỗi nếu khác.
- Người chọn vẫn phải mở trang gốc: không mặt người nhận ra được (nhất là trẻ em), không logo, nhãn hiệu, huy hiệu NASA/USGS/NOAA, tên gọi Biển Đông, Hoàng Sa, Trường Sa đúng.

**`images search <bài .md | thư mục chủ đề>...`**
- Mỗi `Image` của bài: lấy từ khoá ở cuối dòng `brief` ("Từ khoá tìm ảnh (EN): …"; tách theo `;` thành nhiều truy vấn, cụm hơn 6 từ có dấu phẩy thì tách cả dấu phẩy; thiếu thì dùng `alt.en`). Commons: tối đa 3 truy vấn, truy vấn hơn 3 từ không ra ảnh nào thì thử lại với 3 từ đầu. Openverse: tối đa 2 truy vấn, lọc `category` theo nhãn đầu brief (`[ảnh]`, `[ảnh mô hình]` → ảnh chụp; `[tranh]`, `[tranh phục dựng]` → hình vẽ; nhãn khác không lọc).
- Brief ghép (mục "Hình ghép"): mỗi truy vấn của "Từ khoá tìm ảnh (EN)" là **một ảnh cần tìm** (không phải truy vấn thay thế), "Từ khoá cho <phần>: <a>; <b>." thêm một ảnh có tên; mỗi ảnh tìm riêng, tối đa `--per-image` ứng viên. Key trong backtick của brief (\`tray_eggshell\`, \`<bài>/<key>\`, \`<key>\` ở bài \`<chủ đề>/<bài>\`) là ảnh dùng lại; hình của bài này mà chính nó dùng lại hình ghép thì bỏ qua. Trang ứng viên có lựa chọn "Hình ghép từ các ảnh đánh dấu" và ra mục `composed` (file đề xuất `content/images/composed/<chủ đề>/<bài>.<khoá>.jpg`, `title` = `alt.en`).
- Brief hình tự vẽ (\`[hình vẽ]\`, \`[hình tự vẽ]\`, \`[tự vẽ]\`): không tìm, không gọi mạng; `candidates.json` có `own` (mục đề xuất, file `content/images/own/<chủ đề>/<bài>.<khoá>.jpg`, `title` = `alt.en`), trang có lựa chọn "Hình tự vẽ (đã có file)". Brief dùng lại hay brief ghép có nhãn vẽ vẫn đọc như dùng lại, ghép.
- Brief "Dùng lại hình \`<key>\`." (hoặc kiểu cũ "Dùng lại hình … của món tray_rice"): không tìm, trang ứng viên đề xuất `{ "same_as": "<khoá>" }`. "… ở bài \`<chủ đề>/<bài>\`", "\`<bài>/<key>\`" hoặc "ở bài một": đề xuất `{ "same_as": "<key>", "lesson": "<chủ đề>/<slug bài>" }`.
- Lấy xen kẽ Commons và Openverse, bỏ trùng trang gốc, tối đa `--per-image` (mặc định 6). `candidates.json` ghi mỗi hình: khoá, pointer, alt, brief, truy vấn, ứng viên (nguồn, trang gốc, URL file, thumbnail, tên, tác giả, giấy phép, kích thước, `selection` chép được vào file chọn ảnh), số ứng viên bị loại theo lý do, ghi chú. `candidates.html`: mỗi hình một hàng, thumbnail hiện thẳng từ nguồn; chọn nút tròn thì khung cuối trang ra JSON của cả file chọn ảnh (gộp với lựa chọn đã có trong file).
- Trả lời API lưu ở `content/.build/images/.cache/` (`--refresh` để hỏi lại). Openverse không khoá: 20 lượt/phút (chờ 3,1 s giữa hai lượt), 200 lượt/ngày; lệnh dừng gọi Openverse ở lượt thứ 190 trong ngày (`.cache/openverse-usage.json`, dùng chung với `fetch`) hoặc khi nhận 429. Commons cách nhau 0,3 s. Mọi request gửi User-Agent riêng (`ScienceKidsContentCLI/0.1 …`), không có dữ liệu cá nhân.
- Trả lời 5xx (Openverse hay trả 504 khi tìm lâu) thì chờ 5 giây, thử lại một lần.
- Cờ: `--key <khoá>` (lặp được) chỉ tìm hình đó · `--per-image <n>` · `--refresh` · `--cache-only` (không gọi mạng, chỉ dựng lại trang từ cache; vd sau khi sửa file chọn ảnh) · `--sources commons|openverse|commons,openverse` · `--out <thư mục>` · `--images <thư mục>` (file chọn ảnh, để hiện lựa chọn cũ) · `--content-root`, `--rules` như validate. Exit 1 khi bài còn lỗi markdown hoặc content-schema (chưa tìm được).

**Khoá hình** (`src/images/slots.ts`): các `key` từ gốc bài tới hình, nối bằng dấu chấm; Khởi động, Quiz, Chơi không có tiền tố (key của câu, của block chơi đã đủ rõ), Học, Từ vựng, Thưởng thì có. Content-schema bắt mọi key trong bài là duy nhất, nên khoá hình cũng duy nhất.

| Hình | Khoá |
| --- | --- |
| câu `/quiz/2/image` | `q3` |
| lựa chọn `/quiz/2/options/1/image` | `q3.q3_river` |
| thẻ từ `/quiz/1/bank/0/image` | `q2.q2_piece` |
| món Chơi `/play/items/4/image` | `tray.tray_sea` (key của block chơi là `tray`) |
| nhóm ô Học `/learn/0/groups/1/image` | `learn.explore.explore_water` |
| từ vựng `/vocab/3/image` | `vocab.model` |
| thẻ thưởng `/reward/collectible/image` | `reward.ha_long` |

**File chọn ảnh** `content/images/<age_group>/<topic_slug>/<lesson_slug>.json` (`_topic.json` cho hình của topic; định dạng `schema/image-selection.schema.json`):

```json
{
  "images": {
    "tray.tray_sea": {
      "source": "Wikimedia Commons",
      "source_url": "https://commons.wikimedia.org/wiki/File:….jpg",
      "file_url": "https://upload.wikimedia.org/wikipedia/commons/…/….jpg",
      "title": "…", "author": "…", "license": "CC0 1.0",
      "license_url": "https://creativecommons.org/publicdomain/zero/1.0/",
      "crop": { "left": 0, "top": 0.1, "width": 1, "height": 0.8 }
    },
    "q1.q1_sea": { "same_as": "tray.tray_sea" },
    "tray.tray_river": {
      "source": "Openverse/Flickr", "openverse_id": "…uuid…",
      "source_url": "https://www.flickr.com/photos/…", "file_url": "https://live.staticflickr.com/….jpg",
      "title": "…", "author": "…", "license": "CC BY 2.0", "license_url": "https://creativecommons.org/licenses/by/2.0/"
    },
    "vocab.island": { "same_as": "tray_island", "lesson": "be-mat-trai-dat/dat-va-nuoc-tren-trai-dat" }
  }
}
```

- Mục ảnh: `source` (`Wikimedia Commons` hoặc `Openverse/<nhà cung cấp>`, khi đó bắt buộc `openverse_id`), `source_url`, `file_url`, `title`, `author` (`Unknown` khi nguồn không ghi, chỉ với CC0/PD/PDM), `license`, `license_url`, `crop` tuỳ chọn (tỉ lệ 0–1 của ảnh đã xoay theo EXIF), `note` tuỳ chọn. Sáu trường credit vào gói đúng như ghi.
- `same_as`: khoá hình, hoặc key như brief viết (`tray_island`, `q3`): khớp đúng khoá, không có thì khớp phần cuối khoá. Có `lesson` (`<slug chủ đề>/<slug bài>`, cùng nhóm tuổi; `nn-` ở đầu tên bài được bỏ qua) thì lấy ảnh đã chọn trong file chọn ảnh của bài đó. Một bước sang bài khác, rồi tối đa một `same_as` trong file đó.
- Hình không có trong file: chưa chọn (app vẽ hình giữ chỗ).
- `composed`: hình ghép, mục "Hình ghép" bên dưới.
- `own`: hình tự vẽ, mục "Hình tự vẽ" bên dưới.

**`images fetch <file chọn ảnh | thư mục>...`**
- Mỗi ảnh khác nhau (theo `file_url` + `crop`) xử lý một lần. `same_as` có `lesson` kéo theo ảnh gốc của bài kia, nên fetch một file là đủ cho build.
- Kiểm lại ở nguồn trước khi tải: Commons (imageinfo + extmetadata của trang `File:`): `file_url` vẫn là URL file, giấy phép hợp quy tắc và đúng `license`, `license_url`, có tác giả nếu CC BY, CC BY thì `title` như nguồn. Openverse (bản ghi chi tiết của `openverse_id`): giấy phép, `url`, trang gốc, nhà cung cấp, `title` (CC BY) khớp; trang gốc trên Commons thì kiểm cả ở Commons; nhà cung cấp khác (Flickr…) chỉ kiểm được qua Openverse nên lệnh in dòng "Kiểm tay: …" để người chọn xác nhận trên trang gốc. Lệch hoặc không hợp quy tắc: báo `KHÔNG DÙNG`, không tải, exit 1. Tác giả khác nguồn: cảnh báo, vẫn dùng.
- Tải (User-Agent riêng; tối đa 40 MB). Ảnh Commons (cả ảnh Openverse có trang gốc trên Commons, khi URL file trùng) **không tải file gốc**: lấy `thumburl` 1280 px trong cùng lượt imageinfo đã kiểm giấy phép (`iiurlwidth=1280`, một cỡ chuẩn của Wikimedia); ảnh rộng ≤ 1280 px dạng JPEG/PNG/WebP thì tải URL gốc (đã nhỏ), TIFF… luôn lấy bản Commons vẽ lại. `crop` là tỉ lệ nên áp như nhau trên bản thu nhỏ.
- Nhịp gọi: Commons API cách nhau 1 s, tải từ `upload.wikimedia.org` cách nhau 3 s, nguồn khác 0,3 s, Openverse 3,1 s (như search). Trả lời 429 hoặc 503 (Commons API và mọi lượt tải): chờ theo `Retry-After` (số giây hoặc ngày giờ), ít nhất 5 / 15 / 45 s cho lượt thử lại 1 / 2 / 3, nhiều nhất 120 s, in một dòng mỗi lần chờ; sau 3 lượt thử lại vẫn lỗi thì ảnh đó `KHÔNG DÙNG` như cũ. Openverse API không thử lại (mỗi lượt tính vào hạn mức ngày).
- Xử lý bằng `sharp`: xoay theo EXIF, cắt, cạnh dài ≤ 1024 px (không phóng to), sRGB, phần trong suốt thành nền trắng, JPEG q82 (mozjpeg), bỏ mọi metadata (EXIF, GPS, ICC). Cùng file nguồn ra cùng bytes.
- Ghi `content/.images/<sha256>.jpg` và `content/.images/index.json`: khoá cache → sha256, kích thước, `credit`, `changes`, URL đã tải, kích thước gốc, các bước kiểm giấy phép (`verified.via`, giấy phép và tác giả ở nguồn, thời điểm), ngày tải. Ảnh đã có (cùng khoá, cùng credit) thì bỏ qua; `--force` tải và kiểm lại; `--cache <thư mục>` đổi chỗ cache.
- Hình ghép: mục "Hình ghép". Hình tự vẽ: mục "Hình tự vẽ" (không gọi mạng).

### Hình ghép (SK-033, dev 10/11)

Một `Image` chỉ có một `asset`. Hình cần nhiều ảnh (trục thời gian, khủng long cạnh xe buýt, hai con vật chung một cảnh, sơ đồ mặt cắt đã xoá nhãn, ảnh tô nổi một phần) do designer ghép thành **một file** từ các ảnh nguồn hợp quy tắc giấy phép, rồi khai trong file chọn ảnh:

```json
"learn.explore.explore_people": {
  "composed": {
    "file": "content/images/composed/khung-long/trai-dat-rat-lau-ve-truoc.learn.explore.explore_people.jpg",
    "parts": [
      { "same_as": "tray_longneck" },
      { "same_as": "tray_stegosaurus", "lesson": "khung-long/khung-long-la-gi" },
      { "source": "Wikimedia Commons", "source_url": "https://commons.wikimedia.org/wiki/File:….jpg",
        "file_url": "https://upload.wikimedia.org/…/….jpg", "title": "…", "author": "…",
        "license": "CC0 1.0", "license_url": "https://creativecommons.org/publicdomain/zero/1.0/" }
    ]
  },
  "title": "Timeline from the dinosaurs to a kite",
  "note": "đã xoá nhãn gốc, thêm dải nâu"
},
"q4": { "same_as": "explore_people" }
```

- `file`: `content/images/composed/<slug chủ đề>/<tên>.jpg` (hoặc `.jpeg`), trong git. Nên là JPEG sRGB, cạnh dài ≤ 1024 px, không metadata; khác thì `fetch` vẫn xử lý lại theo hợp đồng và in "lưu ý" để designer lưu đè cho repo nhẹ.
- `parts` (1–12): mỗi phần là `{ "same_as": "<khoá>"[, "lesson": "<chủ đề>/<bài>"] }` trỏ tới ảnh đã có trong file chọn ảnh (cùng file hoặc bài khác, như `same_as` thường), hoặc một mục ảnh nguồn đầy đủ như ảnh thường (`source`, `source_url`, `file_url`, `title`, `author`, `license`, `license_url`, `openverse_id`, `crop` tuỳ chọn), hoặc một hình tự vẽ (`{ "own": …, "title": … }` viết ngay trong `parts`, hoặc `same_as` tới mục `own`). Phần trỏ tới một hình ghép khác thì lấy các ảnh nguồn của hình đó (chỉ một lớp; lồng hai lớp là lỗi). Cùng một ảnh nguồn hai lần thì tính một.
- `title` (bắt buộc): tên ở màn "Nguồn hình"; tự đặt, trung tính. `note` tuỳ chọn.
- `same_as` tới hình ghép (cả từ bài khác) dùng lại nguyên hình đó.
- Giấy phép của hình ghép là **giấy phép chặt nhất** trong các phần: CC BY (lấy phần CC BY đầu tiên trong `parts`) > Science Kids (có phần tự vẽ; `license_url` trống) > Public domain > PDM 1.0 > CC0 1.0. Credit trong gói: `author` = `Science Kids`, `source` = `composed`, `changes` luôn có `composed`, `parts` = credit đủ 6 trường của từng ảnh nguồn; phần tự vẽ là `{ title, author, license, license_url: "", source }` với ba trường "Science Kids", không có `source_url` (mục `catalog/v1/manifest.json`). App tự thêm dòng "Ghép từ nhiều ảnh" theo ngôn ngữ giao diện.

**Quy trình (designer):**

```sh
# 1. Ghi mục composed với parts (file ghép chưa cần có), rồi fetch: mọi ảnh thành phần được kiểm giấy phép ở nguồn
#    và tải, xử lý vào content/.images/; hình ghép in "chờ ghép" kèm đường dẫn từng ảnh thành phần (exit 0).
npm --prefix tools/content-cli run images -- fetch content/images/discoverer/khung-long/trai-dat-rat-lau-ve-truoc.json
# 2. Ghép từ các file content/.images/<sha256>.jpg vừa in ra (chỉ dùng ảnh trong danh sách parts),
#    lưu vào composed.file: content/images/composed/khung-long/….jpg (JPEG ≤ 1024 px, sRGB, không metadata)
# 3. fetch lại: ảnh thành phần "đã có" (không gọi mạng), file ghép được xử lý vào cache với credit từng phần
npm --prefix tools/content-cli run images -- fetch content/images/discoverer/khung-long/trai-dat-rat-lau-ve-truoc.json
# 4. build như cũ
```

- `fetch`: phần nào `KHÔNG DÙNG` (giấy phép lệch, hạn chế…) thì hình ghép cũng `KHÔNG DÙNG`, exit 1, không vào cache. Hai mục cùng `file` mà khác `title` hay `parts`: lỗi (dùng `same_as`). Khoá cache của hình ghép là sha256 của file ghép (cộng cách xử lý); `index.json` ghi `credit` (có `parts`), `changes`, `composed.file`, `composed.file_sha256`, kích thước gốc, sha256 của từng ảnh thành phần trong cache, các "lưu ý".
- `build`: chưa có file ghép thì hình đó vẽ hình giữ chỗ và có một cảnh báo "hình ghép chưa có file" (`--require-assets`: lỗi). Có file mà chưa fetch, file sửa sau lần fetch trước, hay `title`/`parts` đổi: lỗi, nhắc chạy lại `images fetch`.
- `check-pack.sh`: hình ghép phải có `title`, `author`, `license`, `changes` có `composed`, `parts` không rỗng; mỗi phần đủ 6 trường, giấy phép hợp quy tắc, URL https, không phải hình ghép (phần tự vẽ: `title`, `author`/`license` "Science Kids", không URL); có phần CC BY thì giấy phép hình ghép phải là CC BY; có phần tự vẽ mà không phần CC BY thì giấy phép là "Science Kids", `license_url` trống; còn lại giấy phép hợp quy tắc, `license_url` https.

### Hình tự vẽ (SK-033, dev 10/11)

Duy 10/11: đồ vật không có ảnh miễn phí hợp lệ thì "nhờ AI vẽ ảnh minh hoạ". Designer (hoặc agent) vẽ, xuất **JPEG**; hình do Science Kids làm, không có nguồn ngoài, nên không có giấy phép bên thứ ba để kiểm. Khai trong file chọn ảnh:

```json
"tray.tray_globe": {
  "own": { "file": "content/images/own/be-mat-trai-dat/globe.jpg", "method": "drawn" },
  "title": "Plastic globe on a desk",
  "note": "designer vẽ 10/11 theo brief"
},
"q2.q2_globe": { "same_as": "tray_globe" }
```

- `file`: `content/images/own/<slug chủ đề>/<tên>.jpg` (hoặc `.jpeg`), một cấp thư mục, trong git. Đọc từ `<gốc file chọn ảnh>/own/…`. Nên là JPEG sRGB, cạnh dài ≤ 1024 px, không metadata; khác thì `fetch` vẫn xử lý lại theo hợp đồng và in "lưu ý" để designer lưu đè.
- `method`: `drawn` (designer hoặc agent vẽ, kể cả vẽ bằng AI). Sau có thể thêm `photo` (tự chụp) mà không đổi cú pháp.
- `title` (bắt buộc): tên ở màn "Nguồn hình", tiếng Anh như `alt.en`, trung tính. `note` tuỳ chọn.
- `same_as` tới hình tự vẽ (cả từ bài khác) dùng như ảnh thường. Hình tự vẽ làm được phần của hình ghép (mục "Hình ghép").
- Brief của hình cần vẽ mở đầu bằng nhãn `[hình vẽ]` (hoặc `[hình tự vẽ]`, `[tự vẽ]`): `validate` không đòi "Từ khoá tìm ảnh (EN)", `images search` không tìm mà đề xuất mục `own` (file `content/images/own/<chủ đề>/<bài>.<khoá>.jpg`).

**Quy trình (designer):**

```sh
# 1. Vẽ theo brief, xuất JPEG vào content/images/own/<chủ đề>/<tên>.jpg; ghi mục own vào file chọn ảnh
# 2. fetch: kiểm file có thật, xử lý theo hợp đồng ảnh vào content/.images/ (không gọi mạng)
npm --prefix tools/content-cli run images -- fetch content/images/discoverer/be-mat-trai-dat/dat-va-nuoc-tren-trai-dat.json
# 3. build như cũ
```

- `fetch`: chưa có file: `KHÔNG DÙNG hình tự vẽ, chưa có file …`, exit 1 (khác hình ghép "chờ ghép": mục `own` nghĩa là đã vẽ xong; gõ sai đường dẫn cũng ra lỗi này). Có file: xoay EXIF, cạnh dài ≤ 1024 px, sRGB, nền trong suốt thành trắng, JPEG q82, bỏ metadata, như ảnh tải về. Khoá cache = `own.file` + sha256 bytes file + cách xử lý; `index.json` ghi `credit`, `changes` (`["drawn"]`), `own.file`, `own.file_sha256`, `own.method`, kích thước gốc, các lưu ý. Hai mục cùng `file` mà khác `title` hay `method`: lỗi (dùng `same_as`). Hình tự vẽ được xử lý trước hình ghép, nên hình ghép có phần tự vẽ chỉ cần một lượt fetch.
- `build`: credit trong gói `{ title, author: "Science Kids", license: "Science Kids", license_url: "", source: "Science Kids", changes: ["drawn"] }`, đúng thứ tự khoá này; không `source_url`, không `parts`. `changes` chỉ có cách làm: hình của mình thu nhỏ không cần ghi. Chưa có file, chưa fetch, file sửa sau lần fetch, hay `title`/`method` đổi: lỗi, nhắc chạy lại `images fetch`. Dòng báo cáo: "Hình: N file ảnh (k hình ghép, m hình tự vẽ) cho … Image".
- `check-pack.sh`, với `credit.source = "Science Kids"`: có `title`; `author`, `license` là "Science Kids"; `license_url` và `source_url` trống hoặc không có; không `parts`; `changes` có `drawn`.
- App (ios-dev): hiện như ảnh có credit; `changes: ["drawn"]` là giá trị app chưa biết nên hiện nhãn "Edited" · "Đã chỉnh sửa" tới khi ios-dev thêm nhãn riêng.

### Ảnh lệch khung (Duy 13/11, SK-043)

App lấp ảnh vào khung của chỗ dùng (thẻ lựa chọn, thẻ xếp, hình câu hỏi, trang Học, món ở màn Chơi, thẻ từ vựng, sticker thưởng). Ảnh dọc trong thẻ ngang thì bị cắt mất đầu con vật. `build` và `images fetch` so kích thước ảnh đã xử lý (sau `crop`) với tỉ lệ khung trong `tools/content-cli/image-slots.json` và **cảnh báo, không chặn**, khi lệch quá `max_factor` (2,2, khớp `PictureFit.maxCropRatio` của app iOS: quá mức đó app thôi cắt, hiện cả ảnh thu nhỏ giữa giấy; lệch 2 = lấp khung mất nửa ảnh). Hạ `max_factor` (vd 1,5) để thấy cả những ảnh bị cắt nhiều. Khung nào cắt ít hơn mức đó đã mất con vật thì có ngưỡng riêng, chặt hơn, trong `max_factors` (SK-053 19/11: `vocab` 1,6, để ảnh vuông ở thẻ từ 2:1 của Explorer, lệch ×2, bị cảnh báo; ảnh 4:3 lệch ×1,5 và ảnh đã `crop` 2:1 thì qua; Discoverer thẻ từ 4:3 nên ảnh vuông ×1,33 vẫn qua).

- Khung theo JSON pointer của Image: `/quiz|warmup/<i>/image` hình câu hỏi (`question`; nhóm có `hide_question_image_with_picture_choices` (Explorer, Discoverer A2, Scientist từ SK-101 vì Quiz Scientist dùng màn Discoverer) bỏ qua khi mọi lựa chọn, thẻ xếp hoặc thẻ từ đều có hình vì app ẩn nó), `…/options/<j>/image` thẻ lựa chọn (`choice_2`, `choice_3`, `choice_4` = 4 lựa chọn trở lên), `…/items/<j>/image` thẻ xếp (`order_item`), `…/bank/<j>/image` thẻ từ có hình (`bank_item`), `/learn/<i>/groups/<j>/image` (`learn_group`), `/play/items/<j>/image` (`tray_item`), `/vocab/<i>/image` (`vocab`), `/reward/collectible/image` (`reward`). Chỗ khác không kiểm.
- `image-slots.json`: `default` cho mọi nhóm tuổi, `age_groups.<nhóm>.ratios` ghi đè từng khung, `age_groups.<nhóm>.max_factor` nếu cần, `max_factors.<khung>` (và `age_groups.<nhóm>.max_factors.<khung>`) cho ngưỡng riêng một khung. Ngưỡng của một khung lấy cái có trước: `age_groups.<nhóm>.max_factors.<khung>`, `max_factors.<khung>`, `age_groups.<nhóm>.max_factor`, `max_factor`; mọi ngưỡng phải là số > 1, khung lạ thì lỗi. Giá trị `"rộng:cao"` (vd `"5:2"`) hoặc số. Sai dạng thì build/fetch dừng với lỗi nêu chỗ sai. Designer chốt tỉ lệ khung trong SK-043 thì sửa file này. Đang có: Explorer theo bảng designer 13/11 (`choice_3` 5:2, `choice_2` 17:10); Discoverer theo A2 Duy duyệt 14/11 (`choice_2`/`choice_3` 5:2 thẻ ngang, `choice_4` 4:5 lưới 2×2, `bank_item` 1:1, `vocab` 4:3, `learn_group`/`tray_item` 1:1; khung trang Học đo trên máy là khung dọc 0,78–0,89:1, xem ghi chú trong file). Lựa chọn của `picture_bar_chart` không có hình (bé chạm cột), cột không kiểm.
- Dòng cảnh báo: `<file bài> bài <nn-slug> · hình <khoá> (<chỗ dùng>): ảnh W×H <dọc|ngang|vuông> <tỉ lệ>, khung <tỉ lệ>; lệch ×N: lấp khung thì mất khoảng X% ảnh … Đặt "crop" trong <file chọn ảnh> mục <khoá> (gợi ý cắt giữa {…}) …, hoặc chọn ảnh khác.` Gợi ý crop là phần giữa ảnh theo đúng tỉ lệ khung, tính trên ảnh gốc (đã gộp `crop` cũ); dời `left`/`top` cho đúng chỗ cần thấy. Ảnh `same_as` thì crop đặt ở mục gốc và đổi mọi chỗ dùng chung. Hình ghép, hình tự vẽ: sửa file theo khung.
- `build`: một dòng tổng `ảnh lệch khung (…): N hình · <chủ đề> n, …` rồi từng dòng, trong mục Cảnh báo.
- `images fetch`: cuối lượt chạy, kiểm các bài của file chọn ảnh vừa fetch bằng markdown `content/<nhóm>/<chủ đề>/<nn>-<bài>.md` (cùng gốc với `content/images/`); bài chưa qua content-schema thì in "Chưa kiểm tỉ lệ ảnh", thư mục ảnh không có markdown bên cạnh thì bỏ qua.

### Ảnh nhỏ, ảnh dùng lại, crop nhỏ (SK-069)

Cảnh báo, không chặn (SK-069 Quyết định 1). Một hàm chung (`src/images/usage.ts`) chạy ở `build` (trên asset mỗi Image nhận được), ở cuối `images fetch` và ở `images check` (trên ảnh trong cache mà file chọn ảnh trỏ tới, đi theo `same_as` cả sang bài khác). Bài lưu kho (SK-062) không đếm.
- `image_small`: ảnh sau xử lý có cạnh dài dưới 600 px (TEMPLATE "Khung ảnh" luật 1). Mỗi chỗ dùng một dòng.
- `image_reused`: một ảnh (cùng `sha256`, hoặc cùng `source_url`, tức hai crop của một ảnh) mà
  - `places_in_lesson`: khai báo ở 4 chỗ trở lên trong một bài, **kể cả** hình câu hỏi app ẩn (luật 2, SK-068 Quyết định 21);
  - `option_and_card`: vừa là lựa chọn (`options`) của câu này vừa là thẻ (thẻ từ `bank`, thẻ xếp thứ tự `items`) của câu khác trong lượt Khởi động + Quiz (luật 7). Mọi nhóm tuổi, dù ảnh chỉ hiện 2 lần (SK-069 mục 9).
  - `twice_in_run`: không phải `option_and_card`, và hiện quá ngưỡng của nhóm tuổi trong một lượt Khởi động + Quiz: Explorer tối đa 2 lần, Discoverer và Scientist 1 (`IMAGE_MAX_PER_RUN_BY_AGE` trong `src/images/usage.ts`; `rules.<nhóm>.authoring.image_max_per_run` ghi đè). Tính cả hình câu `true_false`, **không** tính hình câu app ẩn (`image-slots.json` `hide_question_image_with_picture_choices`) (luật 11).
  - Mỗi ảnh mỗi bài một dòng cho lượt: có cặp lựa chọn–thẻ thì `option_and_card`, không thì `twice_in_run`. `places_in_lesson` đếm riêng.
  - Pointer (và số dòng) của dòng: `places_in_lesson`, `twice_in_run` là chỗ đầu tiên của ảnh; `option_and_card` là **lựa chọn** của cặp lựa chọn–thẻ đầu tiên theo thứ tự bài (không phải hình câu đứng đầu lượt). Thông báo vẫn liệt kê đủ mọi chỗ.
- Dòng: `<file bài> <pointer> [image_small|image_reused] cảnh báo: [<lý do>: ]bài <nn-slug> · …`; `build`, `images fetch` và `images check` có thêm một dòng theo chủ đề và mã, `image_reused` tách theo lý do như dòng tổng: `be-mat-trai-dat image_small 6, image_reused 32 (places_in_lesson 10, option_and_card 10, twice_in_run 12)`.
- **`images check <file chọn ảnh | thư mục>... [--cache <thư mục>] [--rules <file>]`**: phần cảnh báo cuối lượt của `images fetch` (lệch khung, `image_small`, `image_reused`) trên ảnh đã có trong cache. Dòng `image_small`/`image_reused` mở đầu bằng `<file .md>:<dòng>` (dòng của mục hình trong markdown, như `validate`). Dòng tổng cuối tách `image_reused` theo lý do: `image_reused 449 (places_in_lesson 257, option_and_card 93, twice_in_run 99)`. Không gọi mạng, không ghi gì; ảnh chưa fetch thì bỏ qua. Dùng để đếm cả `content/images` (SK-069 mục 8) hay so một bản chép cũ của `content/` (`--cache content/.images`). `--rules` (cả ở `images fetch`, SK-069 mục 10): file luật để đọc markdown và lấy `authoring.image_max_per_run`, mặc định `content/rules.json`.
- **Khoá manifest so với markdown (SK-178)**, `src/images/keys.ts`, ở `images check` (chỉ đọc file): đổi chỗ câu trong `.md` mà manifest giữ khoá cũ thì lựa chọn mất ảnh, `validate` và `check-pack` không biết (SK-177 vòng 1).
  - `image_key_missing`: hình trong bài (có `alt`) mà file chọn ảnh không có khoá của nó. **Lỗi, exit 1** nếu là lựa chọn, mục xếp, ô kho của câu (`qN.qN_*`); cảnh báo ở chỗ khác (`qN`, `learn.*`, `tray.*`, `vocab.*`). Dòng: `<file .md>:<dòng> <pointer> / image_key_missing: hình <khoá> (alt "…") không có khoá trong <file json>`, kèm gợi ý "có thể câu hay lựa chọn đã đổi chỗ" khi có khoá mồ côi cùng câu hoặc cùng đuôi.
  - `image_key_orphan` (cảnh báo): khoá manifest không ứng với hình nào của bài. Khoá `tray.*` bỏ qua (SK-078 bỏ khay Chơi nhưng giữ mục ảnh cho `same_as` và brief). Bài chưa có file chọn ảnh, bài lưu kho, bài markdown chưa hợp lệ không kiểm.
  - `same_as_cross_lesson_question` (cảnh báo, chỉ liệt kê khi `--strict`, mặc định chỉ đếm vì hơn 1000 chỗ trên kho): `same_as` + `lesson` sang khoá cấp câu (`qN`, `wN`, `qN.qN_*`) của bài khác; đổi chỗ hay đổi ảnh câu đó thì ảnh này đổi theo, nên trỏ về mục gốc (`learn.*`, `vocab.*`, `tray.*`).
  - Không làm: so brief "Dùng lại hình `X`" với `same_as` của manifest (1531 chỗ trên kho, phần lớn là brief cũ sau khi manifest đổi hướng).
- **Crop nhỏ (mục 5):** khi `crop` làm cạnh dài sau cắt dưới 1000 px trên bản Commons đang tải (1280, hoặc 960 cho ảnh gốc 961–1280 px), `images fetch` hỏi Commons bản lớn hơn: 1920 hoặc 3840 px (cỡ chuẩn, có sẵn trong cache của Wikimedia), hay bản gốc khi cần hơn 3840 hoặc ảnh gốc nhỏ hơn cỡ chuẩn đủ dùng; rồi mới cắt. Thêm một lượt imageinfo qua cùng hàng đợi lịch sự (SK-056, SK-066). Ảnh đã có trong cache từ trước luật này (crop, cạnh dài < 1000, tải từ bản thu nhỏ Commons dưới 3840 px) **chỉ tải lại khi có `--larger`**: chạy từng chủ đề, vì 27/11 có 575 ảnh như vậy, tải hết một lượt dễ gặp HTTP 429. Không có `--larger` thì cuối lượt in số ảnh còn có thể tải bản lớn hơn.
- StockSnap: không tải được bản lớn hơn `img-thumbs/960w` bằng máy (27/11: `cdn.stocksnap.io/img-thumbs/1280w|1920w|2880w/…` trả 404; `stocksnap.io/download-photo/<id>` trả 403 cho máy). Giữ bản 960 px; ảnh StockSnap mà crop nhỏ thì đổi ảnh khác.

## Audio gói: cắt lặng + Opus `.caf` (SK-119)

`build` (mặc định `--audio-format caf`) không chép clip AAC của `content/.audio` mà chuyển từng clip: m4a nguồn (chỉ đọc) -> `afconvert` ra WAV 16 bit mono -> cắt lặng -> `ffmpeg` (libopus, 16 kbps, `application voip`, mono) -> `assets/<sha256 của .caf>.caf`. Cần `ffmpeg` có libopus và muxer `caf` (thiếu thì lỗi sớm). Gói 1,54 GB -> 298 MB (49.379 clip).

- **Cắt lặng:** giữ từ mẫu đầu tiên có `|s| > 300` trừ 50 ms đến mẫu cuối cùng như vậy cộng 150 ms, mờ dần tuyến tính 10 ms hai đầu. Clip toàn lặng giữ 200 ms.
- **Một lần `ffmpeg`, hai đầu ra:** `.caf` cho iOS (đúng 960 frames/packet, mức CoreAudio chấp nhận; remux từ ogg ra 961–968 nên `AVAudioPlayer` không phát được, đó là lỗi bước 1) và `.ogg` cho Android sau này (nằm trong cache, không vào gói). `ffmpeg` chạy `+bitexact`, không metadata nên cùng input ra cùng byte.
- **Cache** `content/.audio-opus/` (ngoài git): `caf/<khoá>.caf`, `ogg/<khoá>.ogg`, `index.json` (`format science-kids/opus-clip@1`). Khoá = sha256(canonical{format, sha256 byte m4a nguồn, tham số cắt/mã hoá, `OPUS_STEP_VERSION`}); đổi tham số hoặc tăng phiên bản bước thì clip sinh lại, không cần xoá tay. Build chỉ mã hoá clip chưa có trong `index.json` (hoặc thiếu file/sai số byte). Dọn cache cũ: xoá entry có `step_version` thấp hơn bản hiện tại cùng file `.caf`/`.ogg` của chúng, rồi ghi lại `index.json`.
- `audio.<lang>` trong JSON bài vẫn là sha256 của m4a nguồn (từ `tts`); trong manifest, asset audio có `path` `assets/<sha256 caf>.caf`, `sha256`/`size` của file `.caf` và `duration_ms` (afinfo, > 0). App lấy `path` từ manifest, không tự ghép đuôi.
- `check-pack.sh` kiểm: không còn `.m4a`, mọi audio là `.caf`, 960 frames/packet, `duration_ms > 0`. `CHECK_PACK_AUDIO=m4a` cho gói cũ (chỉ test).
- Chưa đổi: clip `ui-voice` (mục dưới) vẫn là m4a, nhúng riêng trong app.

## Ảnh gói: WebP theo vai trò (SK-120)

`build` (mặc định `--image-format webp`) lấy JPEG 1024 của `images fetch` (`content/.images`, chỉ đọc), thu về cạnh dài theo vai trò ảnh đóng trong bài rồi mã hoá WebP lossy (sharp/libwebp, effort 4, Lanczos3, `fit: inside`, không phóng to, sRGB 8 bit, nền trắng, không alpha, không metadata): `assets/<sha256 của .webp>.webp`. `width`/`height`/`sha256`/`size` trong manifest theo file mới; credit, giấy phép, `changes` giữ nguyên.

| Cạnh dài | Vai trò (đường JSON, `*` = chỉ số bất kỳ) |
| --- | --- |
| 800 | `/learn/*/groups/*/image`, `/learn/*/paragraphs/*/image`, `/experiment/steps/*/image`, `/open_response/image`, `/play/background_image`, ảnh bìa bài (`cover_image`), đường lạ |
| 640 | `/quiz/*/image`, `/warmup/*/image`, ảnh lựa chọn (`/quiz/*/options/*`, `/warmup/*/options/*`, `/learn/*/stop_and_think/options/*`, `/experiment/predict/options/*`, `/experiment/observe/options/*`), `/play/items/*/image`, `/reward/collectible/image` |
| 512 | `/vocab/*/image`, `/play/cards/*/image`, `/play/groups/*/image`, `/quiz/*/bank/*`, `/warmup/*/bank/*`, `/quiz/*/items/*`, `/quiz/*/cards/*`, `/quiz/*/chart/bars/*` |

- Một ảnh dùng ở nhiều chỗ chỉ thành một file, cỡ = vai trò lớn nhất. Bảng nằm ở `ROLE_EDGES` trong `src/images-webp.ts`.
- **Chất lượng (q):** ảnh thật và hình ghép q80 ở 800, q75 ở 640/512; hình tự vẽ (`own`, "drawn") q85.
- **Cache** `content/.images-webp/` (ngoài git): `webp/<khoá>.webp` + `index.json`; khoá = sha256(canonical{format, sha256 JPEG nguồn, cạnh dài, q, tham số, phiên bản bước}). Chạy lại trúng cache thì không mã hoá lại.
- `--webp-jobs <n>` (mặc định 3) số ảnh mã hoá song song; `--min-free-swap-gb <n>` (mặc định 0.5) tạm dừng khi swap trống thấp hơn n. Hạ xuống (vd `0.2`) khi swap "đã dùng" là trang cũ của app khác mà `memory_pressure` vẫn còn RAM trống.
- **Ngân sách:** ảnh gói hiện 158,7 MB (5.659 ảnh, từ 392,6 MB JPEG). Mốc thiết kế là <= 160 MB. Vượt mốc thì hạ q của ảnh thật 640/512 xuống q70 (sửa `webpQuality` rồi build lại); **chưa có van tự động trong code**, đây là bước làm tay.
- `--image-format jpeg` quay về JPEG 1024 của SK-033 (dự phòng). `check-pack.sh`: `CHECK_PACK_IMAGE_COUNT=<n>` bắt buộc đúng n ảnh (hiện `5659`), `CHECK_PACK_IMAGE=jpg` cho gói JPEG (chỉ test).

## ui-voice: chữ giao diện có giọng (SK-059)

Lời mascot không thuộc gói bài (vd gợi ý lần đầu ở màn Chơi) có clip riêng, nhúng trong app.

```sh
# từ gốc repo; sửa câu ở content/ui-voice/strings.json (key = key của Localizable.xcstrings, đủ en và vi)
npm --prefix tools/content-cli run ui-voice -- build
# nghe thử ở chỗ khác: --review-dir content/.build/tts/sk059
```

- Mỗi key × thứ tiếng một clip, sinh y như `tts`: cùng chuẩn hoá, giọng (Kokoro `af_heart` EN, VieNeu Kim Thanh VI), chuẩn âm lượng, m4a, khoá cache và cache `content/.audio`; VI tự kiểm bằng Whisper và đổi seed như `tts --lang vi`. Câu đã có trong bài thì dùng lại clip trong cache.
- Đầu ra `content/.build/ui-voice/` (ngoài git): `<key>.<en|vi>.m4a` + `manifest.json` (key → `file`, `sha256`, `bytes`, `duration_ms`, `text`, `read`), không có ngày giờ nên chạy lại cho cùng byte. Thư mục bị thay cả (chỉ khi trống hoặc là ui-voice build trước đó).
- File nghe thử: `review-ui-voice-en.m4a` và `review-ui-voice-vi.m4a` (+ `.txt`), mặc định trong `content/.build/tts/ui-voice/`.
- App iOS nhúng thư mục này thành `ui-voice/` trong bundle (xem SK-059, ghi chú dev 19/11).

## quiz audit: rà quiz các chủ đề đã làm (SK-082)

Một thước đo chung, do máy tính, cho mọi chủ đề đã soạn: ý chính nào chưa được hỏi hay chỉ hỏi ở DOK 1, từ core nào chưa được kiểm hay chưa được ôn, bài nào lặp dãy format hay dạng Chơi, bậc có tăng không. Là **báo cáo**, không phải cảnh báo `validate` (các luật cùng tên sẽ thành cảnh báo ở SK-081, `quiz check` ở SK-083). Không gọi mạng, không cần ảnh, không ghi gì vào `content/`; `validate`, `build` không đổi.

```sh
# từ gốc repo
npm --prefix tools/content-cli run quiz -- audit content/explorer/goi-ten-va-nhom-dong-vat content/discoverer/song-ho-va-vong-tuan-hoan-nuoc
npm --prefix tools/content-cli run quiz -- audit --all          # mọi thư mục có _topic.md dưới content/, thêm quiz-summary.md
# --content-root <dir> (cho --all), --rules <file> (đọc <nhóm>.authoring.quiz_formats), --out <dir> (mặc định docs/audit/), --force
```

**Đọc gì.** Cấu trúc markdown (cùng bộ đọc `syntax.ts` của `validate`), không qua content-schema, nên bài còn lỗi schema hay còn block `build_tray` (SK-078 bỏ khỏi JSON) vẫn được rà. Mỗi bài: `## Ý chính` (`n.en`), `## Khởi động` (`### w…`: `format`, `dok`, `recall_from.*`), `## Chơi` (block đầu: `type`, `#### group`, `#### item`), `## Quiz` (`### q…`: `format`, `dok`, `misconception`, `prompt.en`/`statement.en`/`sentence.en`, `#### option` có `correct: true`, `#### bank` trong `answers`, `#### item`, `#### bar`), `## Từ vựng` (`### key`: `tier`, `term.en`). `_topic.md`: `slug`, `age_group`, `archived`, và bảng lộ trình nếu có. Bài `archived: true` trong chủ đề đang chạy bị bỏ qua (ghi tên ở đầu bảng); chủ đề `archived: true` thì rà đủ bài, nằm ở bảng riêng của tổng hợp. Số bài (1, 2, …) là thứ tự file `<nn>-*.md` trong các bài được rà.

**Ghép ô ↔ ý chính** (`src/quiz/audit.ts` › `matchCell`). LP tạm = 3 ý chính mỗi bài, id `<bài>.<ý>` (vd `3.2`). Mỗi ô Khởi động, Chơi, Quiz:
- Chữ đem so: câu hỏi (EN) + nhãn đáp án đúng (Chơi: `prompt.en` + nhãn giỏ + nhãn thẻ). Câu có `statement.en` hoặc `sentence.en` thì chỉ lấy chữ đó, bỏ `prompt.en` khuôn mẫu ("Pick the missing word", "Is Na right?"). Tách từ, bỏ từ dừng, cắt đuôi bằng `src/validate/key-points.ts` (SK-069, chép từ `KeyPointPictures` của app).
- Ứng viên: ý chính của các bài **trước** (câu không hỏi được điều bài sau mới dạy) và, với ô Quiz và Chơi, của bài này. Ô Khởi động không so với ý của bài mình (Khởi động đứng trước ô Học).
- Điểm = số từ chung, **cộng 1** khi ý thuộc bài của ô (Quiz, Chơi) hoặc bài `recall_from.lesson` trỏ tới (`OWN_LESSON_BONUS`). Điểm cao nhất là đoán của máy; bằng điểm thì ý của bài này → bài `recall_from` → ý có nhiều từ chung hơn → bài trước.
- **Chắc** khi đoán có ít nhất 2 từ chung (ngưỡng `no_shared_words` của SK-069) **và** hơn ứng viên kế ít nhất 2 điểm (`MIN_LEAD`). Còn lại là `[?]`: "dưới 2 từ chung", "hoà điểm", hoặc "cách ý kế dưới 2 điểm". Ô `[?]` vẫn ghi ý đoán và tối đa 3 ứng viên (điểm đã cộng); thêm "gợi ý thêm lời giải": ghép lại với `explanation_correct.en` cộng vào, **chỉ để người sửa tham khảo**, không đếm.
- *Lượt 2 (29/11, sau đối chiếu tester):* trước đây ưu tiên bài chỉ dùng khi hoà và chắc khi dẫn 1 điểm, nên câu bài sau chung 2 từ với ý bài trước bị ghép chắc vào bài trước (D 4·q6, 5·q6 → 1.3); ô chắc khác tay 25,0 % (Explorer #1) và 18,2 % (Sông hồ). Luật mới: 7,7 % và 6,7 % trên bảng tay của tester, đổi lại nhiều ô `[?]` hơn.
- `—` (ngoài, không đếm, không phải `[?]`): `recall_from.lesson` trỏ chủ đề khác, hoặc `recall_from.kind: prior_knowledge`.

**Được hỏi.** Ý chính được hỏi khi một ô **Khởi động hoặc Quiz** ghép **chắc** với nó. Ô Chơi ghép chắc ghi ở cột "Chơi", không đếm. Cột "[?] có thể" ghi mọi ô `[?]` có ý đó là đoán chính, ứng viên hoặc gợi ý lời giải (trước lượt 2 chỉ đoán chính, nên ý chỉ là ứng viên thứ hai bị báo chưa hỏi mà không có ô nào để xem). Báo: `lp_unasked` (0 lần), `lp_dok1_only` (mọi câu hỏi nó đều DOK 1), `lp_over_asked` (> 4 lần).

**Được kiểm** (từ `core`, ở bài giới thiệu nó, tức bài có từ đó trong `## Từ vựng` với `tier: core`): có trong một câu **Quiz** của bài đó dưới dạng (1) nhãn lựa chọn đúng (`single_choice`, `multi_choice`, `picture_bar_chart`), (2) nhãn thẻ đúng của `fill_blank_bank` (key trong `answers`), (3) nhãn một thẻ `order_sequence` (mọi thẻ đều là đáp án), hoặc (4) trong câu hỏi của **q2** (Từ mới). Khởi động không tính (đứng trước ô Học). Câu Quiz khác chỉ có từ trong câu hỏi thì ghi ở cột "Chỉ trong câu hỏi", không tính là kiểm (`word_untested` vẫn báo, kèm danh sách đó).

**Được ôn**: từ có trong câu hỏi (`prompt`/`statement`/`sentence`) hoặc **nhãn bất kỳ** (lựa chọn, thẻ, cột) của một câu **Khởi động hoặc Quiz** ở một **bài sau** trong cùng chủ đề. Không tính Chơi, `hint`, `feedback`, `explanation_*`. Từ của bài cuối không có bài sau: ghi "— (bài cuối)", không báo `word_not_reviewed`.

**So từ** (`termIn`): mọi gốc từ (sau cắt đuôi) của `term.en` phải có trong chữ đem so; một từ ghép viết liền (`freshwater`) cũng khớp khi chữ viết rời ("fresh water"). Từ `extra` chỉ liệt kê. Cắt đuôi giữ nguyên quirk của app: "flies" → "fli", không khớp "fly".

**Template.** Dãy format q1–q6 (SC `single_choice`, TF `true_false`, MC `multi_choice`, FB `fill_blank_bank`, OS `order_sequence`, BC `picture_bar_chart`); `topic_quiz_same_sequence`: hai bài liền nhau cùng dãy y hệt (R3); `topic_format_unused`: format trong `<nhóm>.authoring.quiz_formats` chưa dùng ở Quiz cả chủ đề; dạng Chơi mỗi bài (`sort_into_groups` = giỏ, `build_tray` = "khay cũ, chờ SK-079", không có Chơi) và `topic_play_repeat`: hai bài liền nhau cùng dạng (không tính hai bài cùng không có Chơi) (R2); `play_legacy_tray`: số bài còn khay; `warmup_same_format`: Khởi động chỉ một dạng (R5).

**Bậc** (R1). Có mục `## Lộ trình` ở `_topic.md` (SK-081, cú pháp ở mục "Markdown": khối `### <tên file bài>` có `tier:`) thì đọc bậc từ đó; không có mục đó mà có bảng markdown cột "Bài" và cột "Bậc" (ô "Bài" mở đầu bằng số bài, bản nháp đầu) thì đọc bảng. Chưa có thì **ước** theo bảng bậc mục 11.2 `docs/quiz-thinking-tools-proposal.md`, ghi "(ước)", bậc bài = số lớn hơn của Chơi và câu 5:
- Explorer: giỏ 2 giỏ ≤ 4 thẻ = 1, 2 giỏ nhiều thẻ hơn = 2, 3 giỏ ≤ 5 thẻ = 3, 3 giỏ ≥ 6 thẻ = 4; câu 5 ≤ 2 lựa chọn (TF = 2) = 1, ≥ 3 lựa chọn = 2, `order_sequence` 3 thẻ = 2, ≥ 4 thẻ = 4.
- Discoverer: giỏ = 1; câu 5 SC, TF, FB, MC = 1; OS, BC = 2. Khay cũ không có bậc.
- `topic_curve_drop`: bậc bài sau nhỏ hơn bài trước. Cột tổng hợp: "giảm" (có chỗ giảm), "tăng" (không giảm, bài cuối > bài đầu), "phẳng".

**Đầu ra** (`--out`, mặc định `docs/audit/`):
- `quiz-<slug>.md`: (a) ý chính × số lần hỏi × DOK cao nhất × câu nào; (b) từng ô → ý chính, cột "Chắc?" (`chắc` / `[?]` / `—`); (c) từ core: kiểm ở đâu, ôn ở bài nào; (d) dãy format, Khởi động, Chơi, câu 5, bậc; (e) cảnh báo; cuối file mục trống `## Kết luận (content-editor)`. Content-editor thay `[?]` ở cột "Chắc?" bằng id ý đúng, hoặc `—` kèm lý do; ô máy ghép sai thì sửa và ghi `(sửa)`.
- `quiz-<slug>.json`: cùng dữ liệu (dưới đây), để `quiz report` (SK-083) đọc lại. Ghi đè mỗi lần chạy. Chữ content-editor sửa trong `.md` **không** chảy ngược vào `.json`.
- `quiz-summary.md` (chỉ khi `--all`): một dòng mỗi chủ đề (nhóm, số bài, ý chính, ý chưa hỏi, ý chỉ DOK 1, từ core, core chưa kiểm (trong ngoặc: số từ chưa kiểm mà vẫn có trong câu hỏi Quiz), core chưa ôn, cặp cùng dãy format, dạng Chơi, cặp cùng Chơi, Khởi động một dạng, bậc, số ô `[?]`), dòng Tổng; chủ đề lưu kho ở bảng riêng, không cộng; cuối file mục trống `## Thứ tự sửa (PM)`.
- **Không ghi đè:** `.md` có chữ (ngoài dòng trống và chú thích `<!-- -->`) trong `## Kết luận (content-editor)`, và `quiz-summary.md` có chữ trong `## Thứ tự sửa (PM)`, được giữ nguyên trừ khi có `--force` (dòng "giữ …" trong output). `.json` luôn ghi lại.

**Cấu trúc `quiz-<slug>.json`** (`format: "quiz-audit/1"`; đổi tên hay bỏ trường thì tăng số):

| Trường | Nội dung |
| --- | --- |
| `format`, `generated_at` (giờ VN, `YYYY-MM-DD HH:MM`), `command` | |
| `topic` | `slug`, `dir`, `file`, `title_en`, `age_group`, `archived` |
| `lessons[]` | `n`, `file`, `slug`, `title_en`, `key_points[]` (EN), `vocab[]` (`key`, `tier`, `term_en`), `cells[]` (key các ô) |
| `skipped_lessons[]` | `file`, `slug`, `reason` (bài lưu kho trong chủ đề đang chạy) |
| `cells[]` | `cell_id` (`<bài>·<ô>`), `lesson`, `cell` (w1, play, q1…), `kind` (`warmup`/`play`/`quiz`), `format` (Chơi: `type`), `dok`, `recall_from` (`kind`, `lesson`, `same_topic`, `lesson_n`), `misconception`, `question_en`, `question_match_en?` (chỉ `statement`/`sentence` khi có: chữ đem so), `answer_en[]`, `labels_en[]`, `explanation_en`, `choice_count`, `group_count`, `match` (`key_point`, `score` (từ chung + điểm cộng bài), `status` `ok`/`unsure`/`outside`, `reason`, `shared[]`, `candidates[]` {`key_point`, `score`}, `hint?` {`key_point`, `score`, `sure`}) |
| `key_points[]` | `id`, `lesson`, `index`, `en`, `asked[]`, `asked_count`, `max_dok`, `play[]`, `maybe[]` (ô `[?]` có ý này là đoán chính, một ứng viên, hoặc gợi ý lời giải) |
| `core_words[]` | `lesson`, `key`, `term`, `tested_in[]` (vd `q2`, `q2 (câu hỏi)`), `in_question[]`, `reviewed_in[]` {`lesson`, `cell`}, `last_lesson` |
| `extra_words[]` | `lesson`, `key`, `term` |
| `template` | `lessons[]` (`lesson`, `quiz_formats[]`, `warmup_formats[]`, `warmup_distinct`, `play`, `play_groups`, `play_items`, `q5_format`, `q5_choices`, `tier`, `tier_source` `_topic.md`/`estimated`, `tier_play`, `tier_q5`), `allowed_formats[]`, `unused_formats[]`, `same_sequence_pairs[]` ([a, b]), `play_types[]`, `same_play_pairs[]`, `warmup_single_format_lessons[]`, `tier_source`, `tier_drops[]`, `tier_trend` |
| `warnings[]` | `code` (`lp_unasked`, `lp_dok1_only`, `lp_over_asked`, `word_untested`, `word_not_reviewed`, `topic_quiz_same_sequence`, `topic_format_unused`, `topic_play_repeat`, `play_legacy_tray`, `warmup_same_format`, `topic_curve_drop`, `match_unsure`), `message`, và `lesson`, `cell`, `key_point`, `word` khi có |
| `counts` | `lessons`, `key_points`, `key_points_unasked`, `key_points_dok1_only`, `key_points_over_asked`, `core_words`, `core_untested`, `core_untested_in_question`, `core_not_reviewed`, `same_sequence_pairs`, `play_types`, `same_play_pairs`, `legacy_tray_lessons`, `warmup_single_format_lessons`, `tier_trend`, `unsure_cells`, `cells` |

Test: `test/quiz-audit.test.ts` với fixture `test/fixtures/quiz-audit/explorer/audit-mau` (3 bài, cố ý đúng sáu điều: một ý không câu nào hỏi, một ý chỉ DOK 1, một từ core không được kiểm, một từ core không được ôn, hai bài liền nhau cùng dãy format, hai bài liền nhau cùng dạng Chơi; không ô `[?]`), luật `[?]` (điểm cộng bài, dẫn 2 điểm, Khởi động không so ý bài mình, bỏ prompt khuôn mẫu), cột "[?] có thể" gồm ứng viên thứ hai, không ghi đè, CLI.

## terms và cảnh báo rubric K1–K16 (SK-128)

Hai thứ cùng một cỗ máy đếm thuật ngữ (`src/terms/`), đọc markdown (không đọc JSON), không build, không tts, không ghi gì trừ `--out`. Luật gốc: `docs/learning-philosophy.md` mục 6 (định nghĩa "thuật ngữ mới", luật đếm 1.1, K1, K3, K5, K6, K14, K16).

### `terms`: báo cáo thuật ngữ theo thứ tự học

```sh
npm run terms -- ../../content/scientist/cac-vi-sao-va-vu-tru            # một chủ đề
npm run terms -- ../../content/scientist/cac-vi-sao-va-vu-tru/01-sao-sinh-ra-va-chet-di.md   # một bài
npm run terms -- --group discoverer --json                               # cả nhóm, JSON
npm run terms                                                            # cả kho
npm run terms -- --below --out ../../content/.build/terms.md             # tính cả nhóm nhỏ hơn là đã học, ghi thêm ra file
npm run terms -- --unbold group                                          # thuật ngữ không in đậm lấy từ cả nhóm (mặc định: cùng chủ đề; off = tắt)
```

Luôn đọc cả nhóm tuổi theo **thứ tự học** để biết "đã học", chỉ in các bài được hỏi. Thứ tự: mọi nhóm theo `order` của chủ đề rồi số bài; `order` trong `_topic.md` là vị trí học (Scientist: 5 *Vòng đời*, 6 *Đa dạng sự sống*, 7 *Lịch sử Trái Đất*, 8 *Di truyền*; cột "Thứ tự học" của `syllabus.md` mục 5; SK-153 sửa danh sách "1, 2, 3, 4, 7, 8, 5, 6, 9" vốn là mã chủ đề). Hằng `LEARNING_ORDER` ở `src/terms/group.ts` rỗng, chỉ để dành cho nhóm có `order` khác vị trí học; bài và chủ đề `archived` bỏ qua. "Đã học" = chữ đó (cùng gốc) đã xuất hiện ở bất kỳ chữ EN nào của bài trước **trong cùng nhóm** (đoạn, ô, Quiz kể cả lựa chọn sai…), không chỉ khi nó là từ in đậm; `--below` tính thêm bài của nhóm nhỏ hơn (tham khảo).

Mỗi bài in:
- **K14 máy** = số *thuật ngữ mới*: từ in đậm `**…**`, từ `term.en` ở `## Từ vựng` (core và extra), nhãn thẻ Chơi và nhãn ô Học dài tối đa hai từ (thẻ dài hơn là thẻ câu, tính như chữ thường), chưa có ở bài trước. Gộp cùng gốc (supernova, supernovas; "clusters" cạnh "galaxy cluster" là một; bỏ -s, -es, -ies, -ed, -ing, e cuối). Nhãn bỏ từ thường ở hai đầu ("More continents" → continents). SK-149: nhãn liệt kê nhiều từ tách theo `,` `;` `·` thành từng phần ("Sunrise, sunset" → sunrise, sunset; chỉ khi cả nhãn tối đa hai từ), không bao giờ có ứng viên chứa dấu phẩy; nhãn bị cắt từ thường ở **cuối** ("Shooting star" → "Shooting") mà từ còn lại không đứng riêng ở chỗ khác (in đậm, từ vựng, nhãn một từ) thì ứng viên là **cả nhãn** ("shooting star"), gộp cùng cụm in đậm hay từ vựng, không đếm thêm từ lẻ; từ lẻ đã gặp ở bài trước vẫn là "đã gặp" như cũ. Ghi cụm đó vào `data/non-concept-words-en.txt` (một dòng, cả cụm) thì máy bỏ qua. Không tính: cụm chỉ gồm từ thường (`data/common-words-en.txt`) hay từ không phải tên khái niệm (`data/non-concept-words-en.txt`: fuel, squeeze, swell…), và **tên riêng** (viết hoa giữa câu, không bao giờ viết thường: Asia, Milky Way, Big Bang) in riêng một dòng. Mỗi từ kèm `<file>:<dòng>` lần đầu trong bài và nguồn (`bold`, `vocab`, `label`).
- **thuật ngữ không in đậm** (SK-150, nguồn ghi "không in đậm"): từ hay cụm (tối đa 4 từ) mà bài dùng ở **mọi chữ EN bé đọc hay nghe** (Học/Đọc, ví dụ, Chơi, Khởi động, Quiz kể cả lựa chọn sai, gợi ý, giải thích, `feedback`, Câu hỏi mở, Thí nghiệm, Thưởng; không đọc dòng `>`, `alt`, `brief`) mà **không in đậm**, khi (i) nó là thuật ngữ in đậm hoặc `term.en` ở `## Từ vựng` của bài khác (cụm dài nhất thắng: "rain shadow" không tách thành "rain"), (ii) không thuộc `common-words-en.txt`, `non-concept-words-en.txt`, không phải tên riêng, (iii) chưa gặp ở bài trước trong nhóm (luật "đã gặp" của từ lẻ, luật cụm SK-145 áp như mọi ứng viên). Cờ `--unbold off|topic|group|all` chọn "bài khác" là: `topic` (**mặc định**, cũng là mặc định của `validate`) = các bài cùng chủ đề (cùng nhóm), tức thuật ngữ chính chủ đề này dạy mà bài dùng trước chỗ in đậm; `group` = cả nhóm tuổi; `all` = cả kho (ồn: "air", "light", "shell" in đậm ở đâu đó thì mọi bài dùng chúng đều thành ứng viên); `off` = không tìm (số của SK-149). Bài lưu kho không đóng góp thuật ngữ. Một từ vừa in đậm vừa không in đậm trong bài đếm một lần (nguồn bold). Nhãn thẻ chỉ là thuật ngữ ở bài của nó, không vào tập này.
- **gốc từ khác hậu tố** (SK-150): `data/same-root-en.txt`, mỗi dòng là các dạng của một gốc ("migrate migration", "drift drifter", "pollinate pollination pollinator"), từ đầu dòng là gốc; mọi dạng cùng một khoá như `supernova`/`supernovas`, cả khi tra "đã gặp" và danh sách từ thường (`drifters` thành `drift`, một từ không phải tên khái niệm). **Bảng soạn tay, không phải luật hậu tố**: luật -er/-ers/-ion/-ation/-or sẽ gộp nhầm layer/lay, flower/flow, mother/moth, corner/corn, tuber/tub, shower/show, ruler/rule, station/state, sweater/sweat (đo trên kho: 121 cặp, quá nửa sai). Thêm dòng khi hai từ là MỘT khái niệm với bé và cả hai có trong bài; thiếu dòng chỉ làm số đếm dư (người rà thấy), thừa dòng làm thuật ngữ biến mất.
- **cụm từ đã gặp, không tính** (SK-145): một ứng viên từ 2 từ trở lên không tính khi (a) mỗi từ (cùng gốc) là từ thường, từ không phải tên khái niệm, hoặc đã **được dạy** ở bài trước trong nhóm (SK-149: đoạn Đọc / ô Học: câu chính, ví dụ, `fact`, nhãn; khối `## Từ vựng`; từ in đậm ở bất kỳ đâu; **không** tính lựa chọn sai, `feedback`, gợi ý, giải thích, tiêu đề, câu hỏi, `alt`, ghi chú, Ý chính, Mục tiêu; chỉ luật cụm thu hẹp thế, luật "đã gặp" của từ lẻ vẫn rộng), và (b) bài đang xét không đưa cụm vào khối `## Từ vựng` và không in đậm nó (nhãn thẻ và chữ thường thì không cứu cụm). Ví dụ `earthquake waves` ở chữ thường bỏ qua khi `earthquake` đã học; `rain shadow` in đậm hay là từ vựng vẫn tính. Dòng này liệt kê cụm bị bỏ để người rà soi thấy; `--json` có `compound_seen`.
- **đã gặp ở bài trước** và **bỏ qua (từ thường)**: để người rà soi, không tính.
- **từ thường riêng Explorer** (SK-161): `data/explorer-common-words-en.txt` (plant, light, sound, rock, air, soil, human, rubbish, protect…, pm duyệt) chỉ cộng vào từ thường của bài Explorer; Discoverer, Scientist không đọc vì với họ light, sound, rock, air, plant, soil là từ khái niệm.
- **tên thấy được** (SK-161, **chỉ Explorer**): `data/explorer-picture-names-en.txt` (tên con vật, cây, vật cụ thể, bộ phận nhìn thấy ngoài cơ thể: dolphin, kitten, fur, feathers, sea sponge…, pm duyệt từng từ) không tính vào K14 máy của bài Explorer, in riêng một dòng "tên thấy được, không tính" mỗi bài (cột cuối của bảng markdown; `--json`: `picture_names`). Khớp cả cụm và số nhiều; nhãn thẻ đúng một tên ("Sea sponge") giữ nguyên cả nhãn. Tên nhóm (mammal, reptile, insect, pets…), quá trình, quan hệ, nơi sống chung, bộ phận không thấy (gills, backbone) **không** vào file này. Điều kiện "tên được nói lúc hình của chính nó đang hiện" máy không kiểm được: tester kiểm ≥ 10 từ mỗi lô. Discoverer, Scientist đọc cùng các từ ấy như cũ (là ứng viên). Thêm từ chỉ sau khi pm duyệt.
- **từ lạ khác**: chữ EN ở mọi chữ bé đọc hay nghe không thường, không phải thuật ngữ ứng viên, không phải tên riêng, chưa gặp ở bài trước (hydrogen, core, supergiant ở bài sao). `--unknown-limit <n>` (mặc định 40).
Cuối cùng là bảng markdown (nhóm, chủ đề, bài, K14 máy, trần, các từ) và số bài vượt trần (Explorer 2 · Discoverer 3 · Scientist 4). `--json`: cùng dữ liệu cho máy đọc.

Năm danh sách (`common-words-en.txt`, `non-concept-words-en.txt`, `same-root-en.txt`, `explorer-picture-names-en.txt`, `explorer-common-words-en.txt`) do dev tự soạn (A1–A2 chung chung), **không** chép từ danh sách Cambridge YLE hay nguồn nào khác (SK-150: repo không có bản danh sách đó, nên "từ Starters/Movers thiếu" chỉ thêm khi chắc là từ A1–A2 cơ bản, vd `tail`); nguồn và giấy phép ghi ở đầu file. Quy tắc khi sửa: thiếu một từ thường chỉ làm nó hiện thành ứng viên (người rà thấy và thêm); thừa một từ khoa học làm nó biến mất khỏi số đếm, nên nghi ngờ thì **đừng** thêm. Tên khái niệm không bao giờ vào hai file này.

### Cảnh báo rubric trong `validate` (và `import`)

Từ SK-166 (11/12) bốn mã đo được 0 trên cả kho (cả ba nhóm tuổi) là **error** (`rubric_sentence_length`, `rubric_axis_question`, `rubric_key_point_name`, `rubric_basis_missing`: làm `validate` exit 1); ba mã còn dòng (`rubric_term_ceiling`, `rubric_lead_sentence`, `rubric_number_density`) vẫn là **warning** (exit 0). Chỉ chạy trên markdown, cho bài không lưu kho đã qua ba bước của `validate`. Tắt được bằng `authoring.rubric_warnings: false` của nhóm trong `content/rules.json` (thiếu khoá = bật; `content/rules.json` hiện không đặt khoá này; test cũ đếm cảnh báo dùng bản rules đã tắt, `test/helpers.ts`). K14 đọc cả nhóm từ gốc nội dung nên `validate` một bài lẻ vẫn tính đúng "đã học".

| Mã | Luật | Báo khi |
| --- | --- | --- |
| `rubric_sentence_length` | K6 | Scientist: câu EN 13–15 từ ở `## Đọc` không có dòng `>` dưới đoạn (trong khối `#### paragraph`) trích ≥ 3 từ liền của câu đó hoặc ghi số 13, 14, 15. Trần 15 vẫn là `age_words_en` |
| `rubric_term_ceiling` | K14 | K14 máy vượt trần nhóm (Explorer 2 · Discoverer 3 · Scientist 4); liệt kê từ và dòng. Explorer (SK-161): không tính tên thấy được (xem `terms`) |
| `rubric_lead_sentence` | K1, K3 | Scientist: câu đầu (`leadSentence`) mỗi đoạn; Discoverer, Explorer (SK-161): `sentence.en` của ô đầu tiên ở `explore_groups` đầu tiên. Có từ in đậm, có thuật ngữ mới của bài, hoặc dạng định nghĩa ("X is a/an …", "is/are called", "we call", "is known as"; VI "gọi là") |
| `rubric_axis_question` | K5 | Discoverer, Scientist, Explorer (SK-161; trước đó Explorer không chạy mã này nên số 0 là giả): không có dòng `> Câu hỏi trục: …` giữa `## Học` / `## Đọc` và `###` đầu tiên |
| `rubric_number_density` | K16 | Hơn một con số trong một đoạn (Scientist) hay một ô (câu chính + ví dụ, Discoverer; Explorer, SK-161: ô có `fact` đếm câu chính + `fact`, không đếm ví dụ vì app không đọc, ô không `fact` đếm câu chính + ví dụ). Chỉ tính số viết bằng chữ số hoặc từ 10 trở lên (two, three bình thường không tính), cùng một số hai lần là một |
| `rubric_key_point_name` | K8 | Discoverer, Scientist, Explorer (SK-161): ý chính ở `## Ý chính` mà phần chính là đặt tên. Có dạng đặt tên ("is/are called", "we call it", "is/are known as", "is/are a/an"; chỉ đọc câu EN) và khi che cụm đặt tên cùng thuật ngữ còn **ít hơn 3 từ nội dung** trong cả ý (bỏ từ chức năng: the, of, under, same, very…). "Under the ground, the same rock is called magma." bị bắt (còn ground, rock); "Deep under the ground, hot melted rock waits. We call it magma." không (tả trước, tên sau). Với "X is a/an Y" cả X và Y đều tính là mô tả, chỉ động từ bị che. **Thêm (SK-141): dạng không mạo từ.** Câu **đầu** của ý có "X is/are <thuật ngữ của bài>", thuật ngữ (khối `## Từ vựng` hay từ in đậm trong bài; không tính nhãn thẻ/ô) mở ngay vị ngữ, không a/an/the/this/tính từ đứng trước ("Teeth and footprints are clues to how they lived." khi `clue` là từ vựng) thì báo dù còn đủ 3 từ nội dung. Không báo: mô tả trước tên sau ("Plants make their own food. They are producers."), chủ ngữ đại từ (they, it, this, those… cả sau dấu `:`/`;`), thuật ngữ nằm sau động từ khác ("are found in rock") hay sau tính từ ("is hot rock"), thuật ngữ có `:` hoặc `,` đi liền (lời tả theo sau). Chỉ đọc EN; VI không máy đọc (SK-141). Miễn bằng `> K8:` như cũ |
| `rubric_basis_missing` | K10 | **Chỉ Explorer** (SK-161): mỗi `### w<n>` (Khởi động) và `### q<n>` (Quiz) phải có trong khối của nó (kể cả sau các `#### option`, tới `##`/`###` kế) một dòng `> dựa trên ô <nhãn>` (Quiz) hoặc `> ôn bài <slug>, ô <nhãn>` (Khởi động); máy nhận một trong hai ở cả hai mục, không phân biệt hoa thường và dấu; `ôn bài` phải có `, ô <nhãn>` sau tên bài (slug; bài mở đầu nhóm không có bài trước ghi `ôn bài kiến thức nền …, ô <nhãn>`; ghi chú văn xuôi "Ôn bài bảy của chủ đề…" không có `, ô` thì không tính), `dựa trên ô` đòi có nhãn sau nó. Không miễn được: thêm dòng. Máy không kiểm nhãn có thật hay đúng ô, người chấm K10 kiểm |

**Miễn từng chỗ bằng dòng `>` (SK-135).** Một dòng `>` trong **cùng khối** với chỗ bị báo ghi lý do một lần thì máy thôi báo chỗ đó. Dòng miễn bắt đầu bằng mã K rồi dấu hai chấm, hoặc nhắc tên mã:

| Mã | Dòng miễn | Khối |
| --- | --- | --- |
| `rubric_lead_sentence` | `> K1: …`, `> K3: …`, `> K1, K3: …`, hoặc dòng `>` có chữ `rubric_lead_sentence` | Scientist: từ `#### paragraph` tới tiêu đề kế; Discoverer, Explorer: khối của ô đầu (`#### group` đầu tiên) |
| `rubric_number_density` | `> K16: …` hoặc dòng có chữ `rubric_number_density` | đoạn (Scientist) hoặc ô (Discoverer, Explorer) |
| `rubric_key_point_name` | `> K8: …` hoặc dòng có chữ `rubric_key_point_name` | dưới `## Ý chính` (miễn cả mục) |

Dòng tự chấm `> K1–K16 (…)` **không** là miễn (không có dấu hai chấm ngay sau mã). Dòng đặt ở khối khác (ví dụ dưới đoạn kế) không miễn đoạn này. Chỗ được miễn không in như cảnh báo; `validate` in thêm một dòng cuối `rubric: miễn n chỗ bằng dòng ">" (mã n, …)` để người rà vẫn thấy. `rubric_sentence_length` (K6) có cách miễn riêng ở bảng trên.

### Đo màn và giọng đầu trang của bài Explorer (SK-161, `scripts/measure-explorer.ts`)

Chỉ đọc, không ghi gì; không cần mạng. Dùng sau mỗi vòng sửa chữ và trước TTS (ticket SK-161, tiêu chí "K6 màn và giây").

```sh
node tools/content-cli/scripts/measure-explorer.ts content/explorer/goi-ten-va-nhom-dong-vat content/explorer/sinh-vat-song-o-dau content/explorer/chuoi-thuc-an   # lô; hoặc content/explorer cả nhóm; --all in cả dòng đạt, --fail exit 1 nếu có vượt
```

In mỗi chỗ vượt dạng `<file>:<dòng> <mã> <số>` rồi tổng kết (số ô, màn, giọng dài nhất, ký tự dài nhất). Mã: `học_quá_15` (ô Học: câu chính + `fact` > 15 từ EN, không tính tên ô; ô không `fact` thì cộng ví dụ vì app đọc), `màn_quá_15` (câu Khởi động/Quiz: `prompt` + `instruction` + `statement` > 15 từ EN; nhãn lựa chọn không tính), `giọng_quá_12s` (giọng đầu trang ước: tên ô + câu chính + `fact`, EN 0,4 giây một từ, VI 0,27 giây một âm tiết, cộng 0,4 giây nghỉ mỗi đoạn, > 12 giây ở EN hoặc VI). Cuối có ký tự EN, VI dài nhất ô Học. Là bản ước tính, không thay clip thật.

Test: `test/measure-explorer.test.ts` (đo màn, giây), `test/terms.test.ts` (từ, gộp gốc, thứ tự học, hai bài giả, nhóm khác, CLI; SK-150: thuật ngữ không in đậm, phạm vi `--unbold`, gốc khác hậu tố kèm ca âm, `tail`), `test/rubric.test.ts` (mỗi mã một ca trượt một ca đạt, ca miễn và không miễn, K8 hai ca bắt buộc và dạng không mạo từ (SK-141), Explorer: `rubric_basis_missing`, K1, K16 ô có `fact` (SK-161), validate trên bản chép chủ đề: 0 lỗi mới, exit 0). `test/terms.test.ts` có thêm ca tên thấy được (chỉ Explorer) và từ thường SK-161.

## Kiểm thử

```sh
npm test            # node --test: chuẩn hoá, lấy Spoken theo schema, khoá cache, WAV, chọn câu nghe thử, build (cache giả, cả ảnh + check-pack.sh), rules.json so với vector và bảng SK-026, luật theo tuổi + fixture, luật phân bố MC và câu Từ mới (SK-047), validate, lỗi gọi CLI, markdown (khớp fixture bài 1, mỗi ca một lỗi một dòng, ids, không nạp tts), syllabus.json khi validate thư mục, ảnh (khoá hình, từ khoá, luật hình, giấy phép, file chọn ảnh, search và fetch với API giả từ test/fixtures/images, sharp; hình ghép: brief ghép, parts, giấy phép chặt nhất, fetch chờ ghép rồi xử lý, build + check-pack; hình tự vẽ: nhãn [hình vẽ], file chọn ảnh, search không tìm, fetch không gọi mạng, phần của hình ghép, build + check-pack), quiz audit (fixture 3 bài, [?], không ghi đè, CLI; SK-082)
npm run typecheck   # tsc
```

Unit test không cần model và không gọi mạng; test của `build` dùng cache giả trong thư mục tạm, test ảnh giả lập Commons và Openverse bằng fixture JSON và ảnh sinh bằng `sharp`. Test viết trước SK-033 đếm mọi cảnh báo nên chạy với `content/rules.json` bỏ các khoá chỉ sinh cảnh báo thêm sau SK-026: hai khoá ảnh (SK-033) và `vocab_item_uses_lesson_word` (SK-047: các test này sửa bài 1 sang format khác, từ khác rồi đếm mọi cảnh báo, nên không nên phụ thuộc một luật cảnh báo thêm sau; bài 1 gốc đạt luật này từ 15/11, q2 hỏi "nutrients", từ core) (`test/helpers.ts` › `rulesFileWithoutLaterWarnings`). Test ảnh và test SK-047 dùng file thật. Kiểm đầu ra của `tts` bằng `packages/content-schema`:

```sh
cd packages/content-schema
node scripts/validate.mjs ../../content/.build/tts/discoverer/an-uong-lanh-manh/topic.json \
                          ../../content/.build/tts/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json
```

## Tiếng Việt (`--lang vi`, SK-024)

**Cài đặt một lần** (cần `uv`; môi trường Python riêng, ngoài git):

```sh
cd tools/content-cli/tts-vi
uv sync                                                   # môi trường sinh .venv (VieNeu 3.8.3, Python 3.12)
uv run python vieneu_vi.py fetch                          # model đã ghim, 608,6 MB, kiểm sha256 (tts cũng tự tải khi thiếu)
UV_PROJECT_ENVIRONMENT=.venv-eval uv sync --only-group eval   # môi trường tự kiểm .venv-eval (faster-whisper, librosa)
```

Bước tự kiểm dùng model ASR `mobiuslabsgmbh/faster-whisper-large-v3-turbo` có sẵn trong cache Hugging Face của máy (`~/.cache/huggingface/hub`), không tải. Chi tiết runtime, giấy phép, phiên bản: `tts-vi/README.md` và SK-023.

**Chạy** sau `--lang en`, trên chính bản sao JSON của lần chạy EN (ghi đè tại chỗ được, vì đó là file trong `content/.build/`):

```sh
cd tools/content-cli
npm run tts -- --lang vi ../../content/.build/tts/discoverer/an-uong-lanh-manh/topic.json \
                         ../../content/.build/tts/discoverer/an-uong-lanh-manh/01-thuc-an-cho-ta-nhung-gi.json \
               --out ../../content/.build/tts/discoverer/an-uong-lanh-manh
```

Mỗi `Spoken` có thêm `audio.vi`, `audio.en` giữ nguyên. Từ SK-176 `audio.en` cũng được giữ khi input là JSON gốc chưa có `audio.en` mà `--out` đã có file cùng tên với chữ EN không đổi (xem "tts không làm mất clip thứ tiếng kia" ở mục Markdown); không còn quy tắc "phải chạy `--lang vi` ngay sau `--lang en`". Cách chính vẫn là `refresh`.

**Giọng.** Mặc định `Kim Thanh` (nữ miền Nam, SK-023), dự phòng `--voice "Đức Trí"`. VieNeu v3 Turbo không có tham số tốc độ. Đổi giọng thì mọi khoá VI đổi, phần VI sinh lại toàn bộ, không trộn hai giọng; EN không đụng tới.

**Tính tất định.** VieNeu lấy mẫu ngẫu nhiên. CLI gửi kèm một seed = sha256(giọng + chữ [+ biến thể]); cùng máy, cùng chữ thì ra đúng từng bit PCM. Clip VI còn được xoá ngày giờ trong m4a (`M4A_ENCODING_ZERO_TIMES`), nên sinh lại cũng ra **cùng sha256**. Clip EN giữ cách mã hoá cũ để khoá và hash không đổi. Máy Mac của Duy là máy sinh chính: ONNX Runtime trên x86 cho số thực lệch vài bit, đủ làm phép lấy mẫu rẽ hướng, nên đừng sinh lại clip đã duyệt trên máy khác.

**Bước tự kiểm** (mặc định bật cho VI; tắt bằng `--no-self-check`):
- Mỗi clip mới chạy qua `tts-vi/evaluate.py check`: Whisper nghe 2 lượt với hàng xóm khác nhau, đo lặng đầu và cuối, chỗ ngắt dài nhất, mức tiếng 40 ms cuối.
- Clip bị đánh dấu khi có một trong các lỗi sau:
  - máy nghe ra sai chữ hoặc sai thanh (bỏ qua nét giọng Nam: hỏi = ngã, tr = ch, s = x, d = gi = v, n = ng cuối, t = c cuối);
  - cụt cuối (40 ms cuối to hơn -30 dB);
  - không có khoảng lặng đầu;
  - ngắt quá 0,8 s (cộng 0,8 s nếu có ô trống);
  - engine phải tự sinh lại;
  - clip dưới 0,3 s, hoặc chỉ có lặng.
- Clip bị đánh dấu được sinh thêm `--max-variants` (mặc định 4) seed khác. Bản gốc và các bản mới được nghe chung một lượt; bản ít lỗi nhất được giữ, hoà thì giữ biến thể thấp hơn.
- Lựa chọn ghi vào **`tts-vi/variants.json` (trong git)**, nên lần chạy sau, kể cả khi mất cache, sinh lại đúng clip đó. Kết quả tự kiểm của từng clip lưu trong `index.json`.
- Các cờ khác:
  - `--recheck "<chữ>"`: tìm lại seed cho một chuỗi dù clip đã có.
  - `--pin-variant "<chữ>=<n>:<lý do>"`: chọn tay một biến thể sau khi nghe.
  - `--check-all`: tự kiểm cả clip đã có.
  - `--check-passes <n>`: số lượt máy nghe mỗi clip.

**Hậu xử lý âm thanh** (`src/audio-post.ts`, SK-024 ngày 1/11; áp cho cả EN và VI trước khi mã hoá):
- **Âm lượng:**
  - Mọi clip được đưa về **-18 LUFS, đo trên phần có tiếng**: lọc K-weighting và cổng -70 LUFS / -10 LU như BS.1770, nhưng chia khối 100 ms, bước 25 ms. Lý do: phần lớn clip ngắn (một từ chỉ 0,6–0,8 s), mà khối 400 ms của integrated LUFS chỉ cho một hai khối ở đó, nên giá trị nhảy theo vị trí của từ trong clip.
  - Với ffmpeg `ebur128` (khối 400 ms), cùng các clip này đọc ra khoảng -19 LUFS.
  - Limiter có nhìn trước 5 ms, nhả 60 ms, đặt trần true peak -1,5 dBTP trước khi mã hoá; AAC cộng thêm vài phần mười dB. Đo trên bài 1: 20/107 clip EN chạm limiter (sâu nhất -4,7 dB, không quá 88 ms mỗi clip), 2/110 clip VI (-0,6 dB).
- **Khoảng lặng, chỉ VI:**
  - Lặng đầu cố định 0,15 s, lặng cuối 0,35 s quanh phần có tiếng. Phần có tiếng là các cửa sổ 10 ms to hơn -50 dBFS, chừa thêm 10 ms ở mỗi đầu. Chỗ cắt có fade 5 ms.
  - EN giữ khoảng lặng của Kokoro (khoảng 0,33 s đầu, 0,46 s cuối).
- **Phát hiện engine cắt cụt:** nếu 30 ms cuối của đầu ra VieNeu (trước khi sửa khoảng lặng) còn to hơn -45 dBFS, bước tự kiểm đánh dấu `cut_end`.
- **Tham số nằm trong khoá cache** (`postSpec`, `POST_VERSION`): đổi mức đích, trần, khoảng lặng hay phiên bản thì clip sinh lại. Hậu xử lý là hàm thuần nên sinh lại ra cùng bytes.

**Chuẩn hoá VI** (`src/normalize/vi.ts`, `numbers-vi.ts`). Ca test lấy từ `content/tts-vi/listening-set.md`, mục "Ghi chú cho dev: luật đọc".

| Luật | Ví dụ |
| --- | --- |
| Ô trống thành quãng ngắt khoảng 0,8 s, **không** đọc "một". Câu được tách tại ô trống, chỗ nối được đệm cho đủ 0,8 s, vì lặng ở mép clip VieNeu chỉ khoảng 0,25 s | `nước và {1} để sống.` → `nước và … để sống.` |
| Số đếm: mốt, lăm, mười, mươi; hàng chục 0 sau hàng trăm; "không trăm" khi có hàng nghìn | `21` → `hai mươi mốt`, `105` → `một trăm linh năm`, `2026` → `hai nghìn không trăm hai mươi sáu` |
| Kiểu đọc số: `--vi-numbers sgk` (mặc định: linh, nghìn, bốn) hoặc `nam` (lẻ, ngàn, tư). SK-024 còn để mở câu hỏi 1 | `206` → `hai trăm linh sáu` / `hai trăm lẻ sáu` |
| Dấu chấm ngăn nghìn, dấu phẩy thập phân. Số viết kiểu Anh thì cảnh báo, không đoán | `1.000` → `một nghìn`, `2,5` → `hai phẩy năm`; `1,000` và `2.5` → cảnh báo `number_format` |
| Năm đọc như số đếm. Số thứ tự 1 và 4, tháng 4 | `1835` → `một nghìn tám trăm ba mươi lăm`, `thứ 1` → `thứ nhất`, `tháng 4` → `tháng tư` |
| Phân số đọc "phần", vì sea-g2p đọc "/" thành "trên". Phân số trông như ngày tháng thì cảnh báo `maybe_date` | `3/4` → `ba phần tư`, `1/2` → `một phần hai` |
| Phần trăm, khoảng số, số âm, đơn vị (chỉ sau số): kg, g, mg, m, cm, mm, km, l, ml, °C, % | `71%` → `bảy mươi mốt phần trăm`, `5–7` → `năm đến bảy`, `12 cm` → `mười hai xăng ti mét`, `100 °C` → `một trăm độ xê` |
| Viết tắt, công thức. Chữ in hoa không có trong bảng thì cảnh báo `acronym` | `TP.HCM` → `Thành phố Hồ Chí Minh`, `CO₂` → `xê ô hai`, `H₂O` → `hát hai ô` |
| Bảng đọc ép `READINGS` cho từ mượn, tên riêng. "vitamin" có trong bảng vì sea-g2p đọc theo âm Anh ("vai-tơ-min") | `Vitamin` → `Vi ta min`, `oxy` → `ô xi`, `Darwin` → `Đác uyn`, `kỷ Jura` → `kỷ Giu ra`, `Mohs` → `Mốt`, `Mary Anning` → `Me ri An ninh` |
| Từ không phải âm tiết tiếng Việt thì cảnh báo `loanword`, để biên tập viết phiên âm kèm hoặc thêm vào bảng | `nutrient` |
| Dấu thanh kiểu mới, như bài 1. sea-g2p cho cùng âm vị với cả hai kiểu; quy về một kiểu để hai cách viết dùng chung clip | `khỏe` → `khoẻ`, `hòa` → `hoà`, `thủy` → `thuỷ` |
| Gạch ngang giữa hai chữ thành dấu phẩy. Ngoặc đơn thành hai dấu phẩy. Dấu `:` giữ nguyên (VieNeu tự ngắt) | `rồi — chạm` → `rồi, chạm` |

Chữ hiển thị không đổi; chỉ chữ đưa vào engine được chuẩn hoá. VieNeu tự đổi "?" thành "." trong bước chuẩn hoá của nó, nên câu hỏi không lên giọng cuối câu (SK-023).

**Nghe duyệt VI.** `content/.build/tts/review-01-vi.m4a` + `.txt`: mọi clip VI khác nhau. Clip bị đánh dấu nằm ở đầu (kèm lý do), rồi tới clip của bài theo thứ tự trong bài, cuối cùng là clip chỉ có ở `topic.json`. `.txt` ghi mốc giây, JSON pointer, chữ VI gốc và chữ đã đọc.

**Build.** `build` chép clip VI như EN (`manifest.assets[].lang = "vi"`). Có `audio.vi` mà thiếu clip thì exit 1. Khi mọi bài đều có VI, thêm `--require-lang en,vi` để bắt buộc.

## Thư mục

```
src/cli.ts                 điểm vào, đọc cờ (validate, import, ids, terms, tts, build, images, fetch-model)
src/tts/command.ts         lệnh tts
src/tts/kokoro-en.ts       Kokoro qua kokoro-js; kokoro-model.ts: ghim commit, sha256, tải model
src/tts/vieneu-vi.ts       VieNeu qua tts-vi/vieneu_vi.py serve (JSON-lines, seed theo chữ)
src/tts/self-check.ts      gọi tts-vi/evaluate.py check; variants.ts: tts-vi/variants.json
src/tts/utterance.ts       tách câu tại ô trống, đệm quãng ngắt theo engine
tts-vi/                    môi trường Python VieNeu + bước chấm (README riêng)
src/tts/review.ts          file nghe thử
src/build/command.ts       lệnh build (gói nội dung); rules.ts: đọc và kiểm content/rules.json
src/validate/command.ts    lệnh validate (JSON); age-rules.ts: luật theo nhóm tuổi (dùng chung với build)
src/markdown/              validate, import, ids trên markdown (SK-027): syntax.ts đọc dòng, convert.ts ra JSON + số dòng,
                           check.ts ba bước, files.ts tìm file và gốc nội dung, ids.ts, command.ts,
                           syllabus.ts kiểm <thư mục>/syllabus.json khi validate thư mục (SK-030)
src/terms/                 SK-128: words.ts từ và gốc, collect.ts chữ bé đọc, analyze.ts K14 một bài, group.ts thứ tự học, lexicon.ts (SK-150) thuật ngữ ở bài khác,
                           report.ts + command.ts lệnh terms, context.ts dùng trong validate; validate/rubric.ts cảnh báo rubric
data/                      common-words-en.txt, non-concept-words-en.txt (SK-128, tự soạn, ghi nguồn ở đầu file)
src/validate/format-renderers.ts  bảng format → bản app đầu tiên hiện được (format_not_rendered)
src/images/                ảnh (SK-033): slots.ts khoá hình, từ khoá, brief dùng lại; license.ts quy tắc giấy phép;
                           selection.ts file chọn ảnh + same_as; sources.ts Commons/Openverse; net.ts HTTP, throttle, hạn mức;
                           search.ts + candidates-html.ts lệnh search; fetch.ts, process.ts (sharp), cache.ts content/.images
schema/image-selection.schema.json  định dạng file chọn ảnh
src/app-version.ts         so sánh MAJOR.MINOR.PATCH
scripts/make-age-fixtures.ts  sinh test/fixtures/age-rules/
schema/rules.schema.json   định dạng content/rules.json
scripts/check-pack.sh      kiểm gói bằng shasum/jq, độc lập với code build (gói phẳng và remote/ của tách gói)
scripts/check-bundle.sh    SK-123: kiểm bundle/ của tách gói
src/build/split.ts         SK-123: chọn chủ đề đóng sẵn, files.json; bundle-topics.json: danh sách slug đóng sẵn
src/publish/               SK-123: publish lên R2: env.ts (.env), plan.ts (kiểm remote/, thứ tự, header), sigv4.ts, s3.ts (HEAD, PUT), command.ts
src/normalize/             chuẩn hoá EN (en.ts) và VI (vi.ts), số thành chữ
src/spoken.ts              lấy Spoken (và Image, AssetHash, AppVersion) theo schema (schema-walk.ts)
src/cache.ts               khoá cache, index.json
src/audio.ts               WAV, afconvert, afinfo, sha256, xoá ngày giờ m4a
src/audio-post.ts          độ to (K-weighting, khối 100 ms), true peak, limiter, khoảng lặng VI
test/                      node:test
```
