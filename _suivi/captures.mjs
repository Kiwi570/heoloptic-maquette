// Captures de travail : premier écran après l'intro, puis page entière après un défilement complet.
// node _suivi/captures.mjs /page [/page2…] [--mobile] [--plein]
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const { chromium } = require('/usr/local/lib/node_modules_global/playwright');
const args = process.argv.slice(2);
const pages = args.filter((a) => a.startsWith('/'));
const mobile = args.includes('--mobile'), plein = args.includes('--plein');
const b = await chromium.launch();
for (const p of pages) {
  const ctx = await b.newContext(mobile ? { viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true } : { viewport: { width: 1440, height: 900 } });
  const page = await ctx.newPage();
  const erreurs = [];
  page.on('pageerror', (e) => erreurs.push('pageerror ' + e.message));
  page.on('console', (m) => { if (m.type() === 'error' || m.type() === 'warning') erreurs.push(m.type() + ' ' + m.text()); });
  await page.goto('http://localhost:4173' + p, { waitUntil: 'load' });
  await page.waitForTimeout(3400);
  const nom = (p === '/' ? 'accueil' : p.slice(1)) + (mobile ? '-m' : '');
  await page.screenshot({ path: `_suivi/cap/${nom}-1.jpg`, type: 'jpeg', quality: 70 });
  if (plein) {
    const h = await page.evaluate(() => document.documentElement.scrollHeight);
    for (let y = 0; y < h; y += 500) { await page.evaluate((y) => window.scrollTo(0, y), y); await page.waitForTimeout(120); }
    await page.waitForTimeout(900);
    await page.evaluate(() => window.scrollTo(0, 0)); await page.waitForTimeout(500);
    await page.screenshot({ path: `_suivi/cap/${nom}-plein.jpg`, type: 'jpeg', quality: 55, fullPage: true });
  }
  console.log(nom, erreurs.length ? erreurs.join('\n  ') : 'sans erreur');
  await ctx.close();
}
await b.close();
