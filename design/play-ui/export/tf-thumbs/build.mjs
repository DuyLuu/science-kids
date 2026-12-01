// SK-084 · designer 30/11 (bản 2, glyph phẳng một màu) · Sinh SVG vector cho Assets.xcassets từ thumb-up.svg, thumb-down.svg.
// Nguồn đã phẳng (không filter, bóng là một lớp mực bóng α 0,22 lệch y 2), nên chỉ bỏ chú thích dài và ghi lại một dòng nguồn.
// App vẫn thêm .paperDropShadow(Tokens.Shadow.paper1) cho bóng ngoài của đĩa, như trước.
// Dùng: node design/play-ui/export/tf-thumbs/build.mjs  → chép hai thư mục *.imageset vào apps/ios/.../Assets.xcassets/Art/
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
const jobs = [['thumb-up.svg', 'ArtExplorerThumbUp'], ['thumb-down.svg', 'ArtExplorerThumbDown']];
for (const [src, name] of jobs) {
  const svg = readFileSync(join(dir, src), 'utf8');
  // Xcode/CoreSVG: ghi fill thẳng lên từng mảnh, không dựa vào kế thừa từ <g>.
  const shapes = svg.split('\n').filter((l) => /^<(circle|g|rect) /.test(l)).map((l) => {
    const g = l.match(/^<g ([^>]+)>(.*)<\/g>$/);
    return g ? g[2].replace(/<rect /g, `<rect ${g[1]} `) : l;
  }).join('');
  if (/filter|stroke/.test(shapes)) throw new Error(`${src}: còn filter hoặc stroke`);
  const body = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">\n<!-- From design/play-ui/export/tf-thumbs/${src} (SK-084, designer 30/11, flat one-colour thumb). -->\n${shapes}\n</svg>\n`;
  writeFileSync(join(dir, `${name}.imageset`, `${name}.svg`), body);
  writeFileSync(join(dir, `${name}.imageset`, 'Contents.json'), JSON.stringify({
    images: [{ filename: `${name}.svg`, idiom: 'universal' }],
    info: { author: 'xcode', version: 1 },
    properties: { 'preserves-vector-representation': true }
  }, null, 2) + '\n');
}
console.log('ok');
