// Visuels provisoires aux noms exacts du plan (remplacés par les images Grok à réception).
import { createRequire } from 'node:module'; const sharp = createRequire(import.meta.url)('/usr/local/lib/node_modules_global/sharp');
import fs from 'node:fs';
const plan = JSON.parse(fs.readFileSync('plan-images.json', 'utf8'));
const teintes = ['#E9C9A0', '#9FC4CF', '#D9B38C', '#8FB3C0', '#EAD7B9'];
let i = 0;
for (const e of plan) {
  for (const [src, mobile] of [[e.source, false], [e.source_mobile, true]]) {
    if (!src || !src.startsWith('recu/grok/') || fs.existsSync(src)) continue;
    const [a, b] = (mobile ? (e.mobile || '9:16') : (e.ratio || '16:9')).split(':').map(Number);
    const W = a >= b ? 1600 : Math.round(1600 * a / b), H = a >= b ? Math.round(1600 * b / a) : 1600;
    const t = teintes[i++ % teintes.length];
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}"><defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F6F0E4"/><stop offset=".55" stop-color="${t}"/><stop offset=".56" stop-color="#5E8FA6"/><stop offset="1" stop-color="#13293A"/></linearGradient></defs><rect width="100%" height="100%" fill="url(#g)"/><circle cx="${W * .62}" cy="${H * .5}" r="${Math.min(W, H) * .12}" fill="#F58A3F" opacity=".85"/></svg>`;
    await sharp(Buffer.from(svg)).jpeg({ quality: 80 }).toFile(src);
    console.log('provisoire', src, W, H);
  }
}
