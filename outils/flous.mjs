/* Versions floues des images (effet « mise au point » et verre correcteur de l'accueil) :
   assets/images/flou/<nom>.webp et <nom>-mobile.webp, depuis la plus grande variante produite.
   node outils/flous.mjs  (à relancer après produire.mjs) */
import { createRequire } from 'node:module';
import { readdirSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
const racine = join(dirname(fileURLToPath(import.meta.url)), '..');
const require = createRequire(import.meta.url);
let sharp;
for (const p of ['sharp', '/usr/local/lib/node_modules_global/sharp', join(racine, '_biblio/node_modules/sharp')]) { try { sharp = require(p); break; } catch {} }
const NOMS = ['accueil-ouverture', 'yoann-camion', 'montures-ouverture', 'mallette', 'yoann-portrait', 'reglage', 'montures-poteau', 'montures-rocher',
  'grok/accueil-essai', 'grok/service-ouverture', 'grok/contact-ouverture', 'grok/service-verres', 'grok/service-lentilles', 'grok/service-basse-vision',
  'grok/lieu-domicile', 'grok/lieu-travail', 'grok/lieu-etablissement', 'grok/etape-suivi', 'grok/page-404'];
const plusGrande = (nom) => {
  const d = join(racine, 'assets/images', dirname(nom)), base = nom.split('/').pop();
  if (!existsSync(d)) return null;
  const ws = readdirSync(d).map((f) => f.match(new RegExp(`^${base}-(\\d+)\\.webp$`))).filter(Boolean).map((m) => +m[1]).sort((a, b) => a - b);
  return ws.length ? join(d, `${base}-${ws.find((w) => w >= 640) || ws.at(-1)}.webp`) : null;
};
for (const nom of NOMS) for (const suffixe of ['', '-mobile']) {
  const src = plusGrande(nom + suffixe);
  if (!src) continue;
  const sortie = join(racine, 'assets/images/flou', `${nom.replace('grok/', 'grok-')}${suffixe}.webp`);
  mkdirSync(dirname(sortie), { recursive: true });
  /* Ouvertures à verre : un flou plus léger, la photo reste lisible autour du verre. */
  const force = { 'accueil-ouverture': 3.2, 'montures-ouverture': 4.5 }[nom] || 7;
  await sharp(src).resize({ width: 520 }).blur(force).modulate({ brightness: 1.03 }).webp({ quality: 66 }).toFile(sortie);
  console.log('flou', sortie.replace(racine + '/', ''));
}
