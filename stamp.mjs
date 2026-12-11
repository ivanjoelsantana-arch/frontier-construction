// stamp.mjs — stamps site.config.mjs onto the engine -> dist/<slug>/index.html
import config from './site.config.mjs';
import { page as spine } from './templates/spine.mjs';
import { page as cursor } from './templates/cursor.mjs';
import { page as builder } from './templates/builder.mjs';
import { mkdirSync, writeFileSync, copyFileSync } from 'node:fs';
const c = { ...config, img: true };
mkdirSync(`dist/${c.slug}`, { recursive: true });
writeFileSync(`dist/${c.slug}/index.html`, (c.style === 'P' ? builder : c.style === 'C' ? cursor : spine)(c));
if (c.style === 'P') {
  // photo-led spine ships its own stylesheet + behaviour next to the engine, plus an SVG favicon of the mark
  copyFileSync('templates/builder.css', `dist/${c.slug}/site.css`);
  copyFileSync('templates/builder.js', `dist/${c.slug}/site.js`);
  mkdirSync(`dist/${c.slug}/assets`, { recursive: true });
  writeFileSync(`dist/${c.slug}/assets/favicon.svg`, `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect width="100" height="100" rx="6" fill="#EF2D24"/><polygon fill="#F7F4F1" points="32.93,23.2 60.78,23.2 76.2,35.93 46.56,35.93 46.56,48.8 67.51,48.8 67.51,61.98 46.56,61.98 46.56,81.89 32.93,70.51"/></svg>`);
}
// engine lives INSIDE the site folder so dist/<slug>/ is fully self-contained and deploys as-is
mkdirSync(`dist/${c.slug}/_shared`, { recursive: true });
copyFileSync('engine/premium2.css', `dist/${c.slug}/_shared/premium2.css`);
copyFileSync('engine/premium2.js', `dist/${c.slug}/_shared/premium2.js`);
console.log(`stamped dist/${c.slug}/index.html`);
