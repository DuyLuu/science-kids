// SK-210: how many Scientist lessons have Đọc, Thí nghiệm and Câu hỏi mở, in the web's content and
// in the built pack it comes from. Reads only. `node e2e/210/count.mjs` (from apps/web).
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const web = fileURLToPath(new URL('../../', import.meta.url));
const pack = fileURLToPath(new URL('../../../../content/.build/pack/', import.meta.url));
const read = (path) => JSON.parse(readFileSync(path, 'utf8'));
const hidden = (x) => x.archived === true || x.sensitive === true;

const tally = (lessons) => ({
  lessons: lessons.length,
  read_passage: lessons.filter((l) => l.learn.some((b) => b.type === 'read_passage' && b.paragraphs.length)).length,
  home_experiment: lessons.filter((l) => l.experiment).length,
  open_response: lessons.filter((l) => l.open_response).length,
});

export function counts() {
  const web_ = readdirSync(`${web}.content/v1/lessons`)
    .map((name) => read(`${web}.content/v1/lessons/${name}`))
    .filter((f) => f.topic.age_group === 'scientist');
  const manifest = read(`${pack}catalog/v1/manifest.json`);
  const packed = manifest.topics
    .filter((t) => t.age_group === 'scientist' && !hidden(t))
    .flatMap((t) => read(pack + t.path).lessons.filter((l) => !hidden(l)));
  return {
    version: { web: read(`${web}.content/v1/index.json`).content_version, pack: manifest.content_version },
    web: tally(web_.map((f) => f.lesson)),
    pack: tally(packed),
  };
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const { version, web: w, pack: p } = counts();
  console.log(`content_version  web ${version.web}  gói ${version.pack}`);
  console.log('Scientist        web  gói');
  for (const key of Object.keys(w)) console.log(`${key.padEnd(16)} ${String(w[key]).padStart(3)}  ${String(p[key]).padStart(3)}`);
  if (JSON.stringify(w) !== JSON.stringify(p) || version.web !== version.pack) {
    console.error('LỆCH: chạy npm run content');
    process.exit(1);
  }
}
