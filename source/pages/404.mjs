/* Page 404 : une vue floue, comme sans lunettes. */
import { html } from '../../outils/gabarit.mjs';
import { soleil } from '../gabarits/elements.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="ouv-plein ouv-404" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), priorite: true, classe: 'ouv-plein-media', sizes: '100vw', attrs: 'data-fx="zoom" data-fx-force="10"' })}
  <div class="conteneur ouv-plein-texte">
    <h1 class="titre ouv-titre titre-flou" data-anime="gsap" data-effet="titre-flou"><span class="hl"><span class="hero-ligne">${c.t('introuvable.titre1')}</span></span> <span class="hl"><em class="hero-ligne">${c.t('introuvable.titre2')}</em></span></h1>
    <p class="ouv-p" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="actions" data-anime="gsap">${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}</p>
    <p class="hero-info" data-info-cle data-anime="gsap">${soleil({ classe: 'puce-soleil', cercle: false })}<span>${c.t('commun.horaires')}</span></p>
  </div>
  <div class="ouv-badge ouv-badge--verre" data-iris-centre="disque" aria-hidden="true">${soleil({ classe: 'ouv-badge-svg', cercle: false, pupille: false, r1: 70, r2: 96, rayons: 48 })}</div>
</section>
`;
