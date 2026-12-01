/* Éléments communs aux pages de Héol Optic : titres à deux temps, image avec mise au point, appel final, icônes. */
import { html, brut } from '../../outils/gabarit.mjs';
import { ICONE_TEL, soleil } from './commun.mjs';
export { soleil, ICONE_TEL };

/* Titre en deux temps : la seconde partie en italique, soulignée d'un trait orange qui se dessine. */
export const titre = (c, cle, { niveau = 'h2', classe = '', anime = 'lignes' } = {}) => html`<${brut(niveau)} class="titre ${classe}"${anime ? brut(` data-anime="${anime}"`) : ''}>${c.t(cle + '1')} <em>${c.t(cle + '2')}</em></${brut(niveau)}>`;

/* Chemin de la version floue d'une image (outils/flous.mjs). */
export const flou = (nom) => `/assets/images/flou/${nom.replace('grok/', 'grok-')}.webp`;
export const attrsFlou = (nom, mobile = false) => `data-mise-au-point data-effet="mise-au-point" data-flou="${flou(nom)}"${mobile ? ` data-flou-mobile="${flou(nom + '-mobile')}"` : ''}`;

export const surtitre = (c, cle) => html`<p class="surtitre">${c.t(cle)}</p>`;

export const boutonTel = (c, texte, attrs = '') => html`<a class="bouton bouton--tel" href="tel:${c.site.contact.telephoneLien}"${brut(attrs ? ' ' + attrs : '')}>${brut(ICONE_TEL)}<span>${texte}</span></a>`;

/* Pictogrammes des lieux (traits simples, couleur du texte). */
const ICONES = {
  maison: '<path d="M8 30 L32 10 L56 30 M14 25 V54 H50 V25 M27 54 V38 H37 V54"/>',
  travail: '<path d="M10 22 H54 V52 H10 Z M24 22 V15 H40 V22 M10 34 H54"/>',
  foyer: '<path d="M10 52 V30 L32 14 L54 30 V52 Z M22 52 V40 Q32 32 42 40 V52 M32 22 v6"/>',
  ehpad: '<path d="M12 52 V22 H52 V52 M12 52 H52 M20 30 H28 V38 H20 Z M36 30 H44 V38 H36 Z M28 52 V44 H36 V52 M26 14 H38"/>',
  hopital: '<path d="M12 52 V16 H52 V52 Z M32 24 V40 M24 32 H40"/>',
  telephone: '<path d="M20 12 H30 L33 22 L27 26 Q31 36 38 40 L42 34 L52 37 V47 Q52 52 46 52 Q16 50 14 18 Q14 12 20 12 Z"/>',
  mallette: '<path d="M8 22 H56 V50 H8 Z M24 22 V15 H40 V22 M8 34 H56 M18 42 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M36 42 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0 M28 42 H36"/>',
  lunettes: '<path d="M6 34 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M38 34 a10 10 0 1 0 20 0 a10 10 0 1 0 -20 0 M26 32 Q32 27 38 32 M6 32 L2 24 M58 32 L62 24"/>',
  tournevis: '<path d="M14 50 L30 34 M30 34 L44 20 L50 26 L36 40 Z M44 20 L50 14 L56 20 L50 26"/>',
  camion: '<path d="M6 18 H38 V44 H6 Z M38 26 H50 L58 36 V44 H38 M14 50 a5 5 0 1 0 0.1 0 M46 50 a5 5 0 1 0 0.1 0"/>',
  proche: '<path d="M22 24 a8 8 0 1 0 0.1 0 M44 28 a6 6 0 1 0 0.1 0 M8 54 Q10 36 22 36 Q34 36 36 54 M36 46 Q38 38 44 38 Q52 38 56 54"/>',
};
export const icone = (nom, classe = 'picto') => brut(`<svg class="${classe}" viewBox="0 0 64 64" aria-hidden="true" focusable="false"><g fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${ICONES[nom] || ''}</g></svg>`);

/* Appel final des pages intérieures : une vraie photo, le titre et le numéro en grand. */
export const appelFinal = (c, cle, { sujet = '', image, alt, cadrage = '50% 50%' } = {}) => html`<section class="appel fond-sable" id="appel">
  <div class="conteneur appel-grille">
    ${c.media({ nom: image, alt, cadrage, classe: 'appel-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: attrsFlou(image) })}
    <div>
      <h2 class="titre" data-anime="lignes">${c.t(cle + '.titre1')} <em>${c.t(cle + '.titre2')}</em></h2>
      <p data-anime>${c.t(cle + '.texte')}</p>
      <p class="actions" data-anime>
        ${boutonTel(c, c.s(cle + '.action'), 'data-survol="magnetique"')}
        ${c.lien('contact', { ancre: 'rendez-vous', params: sujet ? `sujet=${sujet}` : '', classe: 'bouton bouton--contour', texte: c.t(cle + '.action2'), attrs: 'data-survol="magnetique"' })}
      </p>
    </div>
  </div>
</section>`;

/* Carte schématique du secteur (contour Natural Earth au 1:10 000 000, communes, route de la tournée). */
export const carte = (c) => {
  const k = c.donnees.carte;
  const v = Object.fromEntries(k.villes.map((x) => [x.nom, x]));
  const ordre = ['Plogoff', 'Audierne', 'Douarnenez', 'Plozévet', 'Pouldreuzic'].map((n) => v[n]);
  /* Route de la tournée : une courbe douce (Catmull-Rom) qui passe par les communes. */
  const P = ordre.map((x) => [x.x, x.y + 6]);
  let d = `M${P[0][0]} ${P[0][1]}`;
  for (let i = 0; i < P.length - 1; i++) {
    const p0 = P[Math.max(0, i - 1)], p1 = P[i], p2 = P[i + 1], p3 = P[Math.min(P.length - 1, i + 2)], t = 0.22;
    d += ` C${(p1[0] + (p2[0] - p0[0]) * t).toFixed(0)} ${(p1[1] + (p2[1] - p0[1]) * t).toFixed(0)} ${(p2[0] - (p3[0] - p1[0]) * t).toFixed(0)} ${(p2[1] - (p3[1] - p1[1]) * t).toFixed(0)} ${p2[0]} ${p2[1]}`;
  }
  const sein = v['Île de Sein'], aud = v['Audierne'];
  const traversee = `M${aud.x - 6} ${aud.y + 12} C${aud.x - 90} ${aud.y + 70} ${sein.x + 120} ${sein.y + 60} ${sein.x + 10} ${sein.y + 8}`;
  return html`<svg class="carte-svg" viewBox="${k.viewBox}" role="img" aria-label="${c.s('accueil.zone.carte')}" data-visuel data-fx="trace">
  <rect class="carte-mer" x="0" y="0" width="1000" height="654"/>
  ${k.terre.map((p) => html`<path class="carte-terre" d="${p}"/>`)}
  <ellipse class="carte-terre" cx="${sein.x}" cy="${sein.y}" rx="16" ry="6"/>
  ${k.zones.map((z) => html`<text class="carte-zone" x="${z.x}" y="${z.y}" text-anchor="middle">${z.nom}</text>`)}
  <path class="carte-traversee" d="${traversee}" data-fx-trait/>
  <path class="carte-route" d="${d}" data-fx-trait data-route/>
  <g class="carte-villes">${k.villes.map((x) => html`<g class="carte-ville"><circle cx="${x.x}" cy="${x.y}" r="9"/><text x="${x.x + x.dx}" y="${x.y + x.dy}" text-anchor="${x.ancre}">${x.nom}</text></g>`)}</g>
  <g class="carte-camion" data-effet="tournee" transform="translate(${ordre[0].x} ${ordre[0].y + 6})"><circle r="20" class="carte-camion-halo"/><circle r="11" class="carte-camion-coeur"/></g>
</svg>`;
};

