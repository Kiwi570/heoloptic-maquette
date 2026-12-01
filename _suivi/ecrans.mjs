// Écran par écran, comme un visiteur : une capture par hauteur d'écran, après les animations.
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('/usr/local/lib/node_modules_global/playwright');
const sharp = require('/usr/local/lib/node_modules_global/sharp');
const [mode = 'ordi'] = process.argv.slice(2);
const pages = ['/', '/le-service', '/les-montures', '/qui-suis-je', '/contact', '/404'];
const b = await chromium.launch();
for (const p of pages) {
  const ctx = await b.newContext(mode === 'mobile' ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  await page.goto('http://localhost:4173' + p, { waitUntil: 'load' });
  await page.waitForTimeout(3300);
  const H = await page.evaluate(() => document.documentElement.scrollHeight);
  const vh = mode === 'mobile' ? 844 : 900;
  const fichiers = [];
  for (let y = 0, i = 0; y < H - 40 && i < 30; y += vh * 0.92, i++) {
    await page.evaluate((y) => window.scrollTo(0, y), y);
    await page.waitForTimeout(1300);
    const f = `_suivi/da/${mode}-${(p === '/' ? 'accueil' : p.slice(1))}-${String(i).padStart(2, '0')}.jpg`;
    await page.screenshot({ path: f, type: 'jpeg', quality: 72 });
    fichiers.push(f);
  }
  // planche
  const w = mode === 'mobile' ? 260 : 480, h = Math.round(w * vh / (mode === 'mobile' ? 390 : 1440));
  const cols = mode === 'mobile' ? 6 : 3, rows = Math.ceil(fichiers.length / cols);
  const comps = await Promise.all(fichiers.map(async (f, i) => ({ input: await sharp(f).resize(w, h).toBuffer(), left: (i % cols) * (w + 8), top: Math.floor(i / cols) * (h + 8) })));
  await sharp({ create: { width: cols * (w + 8), height: rows * (h + 8), channels: 3, background: '#222' } }).composite(comps).jpeg({ quality: 72 }).toFile(`_suivi/da/planche-${mode}-${p === '/' ? 'accueil' : p.slice(1)}.jpg`);
  console.log(p, fichiers.length, 'écrans');
  await ctx.close();
}
await b.close();
