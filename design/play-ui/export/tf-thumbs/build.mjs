// SK-084 · designer 30/11 · Sinh SVG vector cho Assets.xcassets từ thumb-up.svg, thumb-down.svg:
// bỏ filter paperE (Xcode bỏ filter; app tự thêm .paperDropShadow như ArtExplorerNod cũ), mỗi mảnh
// có bóng thì thêm một mảnh bóng phẳng mực bóng #5B3B17 α 0,22 lệch y 1,5 ngay dưới nó.
// Dùng: node design/play-ui/export/tf-thumbs/build.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const dir = dirname(fileURLToPath(import.meta.url));
const jobs = [['thumb-up.svg', 'ArtExplorerThumbUp'], ['thumb-down.svg', 'ArtExplorerThumbDown']];
for (const [src, name] of jobs) {
  const svg = readFileSync(join(dir, src), 'utf8');
  const out = [];
  let disc = true;
  for (const line of svg.split('\n')) {
    const g = line.match(/^<g filter="url\(#paperE\)"(?: fill="([^"]+)")?>(.*)<\/g>$/);
    if (g) {
      let inner = g[2];
      if (g[1]) inner = inner.replace(/\/>/, ` fill="${g[1]}"/>`);
      if (disc) { out.push(inner); disc = false; continue; } // đĩa: bóng ngoài do app vẽ
      const shadow = inner.replace(/ fill="[^"]+"/, '').replace(/ y="([\d.]+)"/, (_, y) => ` y="${+y + 1.5}"`).replace(/^<rect/, '<rect fill="#5B3B17" fill-opacity="0.22"');
      out.push(shadow, inner);
    } else if (/^<rect /.test(line)) out.push(line);
  }
  const body = `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">\n<!-- From design/play-ui/export/tf-thumbs/${src} (SK-084, designer 30/11), paperE filter removed, flat paper shadows between pieces. -->\n${out.join('')}\n</svg>\n`;
  writeFileSync(join(dir, `${name}.imageset`, `${name}.svg`), body);
  writeFileSync(join(dir, `${name}.imageset`, 'Contents.json'), JSON.stringify({
    images: [{ filename: `${name}.svg`, idiom: 'universal' }],
    info: { author: 'xcode', version: 1 },
    properties: { 'preserves-vector-representation': true }
  }, null, 2) + '\n');
}
console.log('ok');
