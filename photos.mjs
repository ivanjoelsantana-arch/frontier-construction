// photos.mjs — style 'P' asset step: resizes the real project photos listed in config.images
// from work/<slug>/src/<key>.jpg into dist/<slug>/assets/<key>.jpg (macOS sips, progressive-quality JPEG).
import config from './site.config.mjs';
import { execFileSync } from 'node:child_process';
import { mkdirSync, existsSync, statSync } from 'node:fs';

const src = `work/${config.slug}/src`, out = `dist/${config.slug}/assets`;
mkdirSync(out, { recursive: true });
let n = 0;
for (const [key, { w, q = 78 }] of Object.entries(config.images)) {
  const from = `${src}/${key}.jpg`, to = `${out}/${key}.jpg`;
  if (!existsSync(from)) { console.warn(`missing photo: ${from}`); continue; }
  if (existsSync(to) && statSync(to).mtimeMs > statSync(from).mtimeMs && !process.env.FORCE) { n++; continue; }
  const width = +execFileSync('sips', ['-g', 'pixelWidth', from]).toString().match(/pixelWidth: (\d+)/)[1];
  const args = ['-s', 'format', 'jpeg', '-s', 'formatOptions', String(q)];
  if (width > w) args.push('--resampleWidth', String(w));
  execFileSync('sips', [...args, from, '--out', to], { stdio: 'ignore' });
  n++;
}
console.log(`photos: ${n}/${Object.keys(config.images).length} -> ${out}`);
