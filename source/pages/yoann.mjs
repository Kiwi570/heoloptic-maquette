/* Qui suis-je ? Yoann Garnier : parcours, le nom Héol, la presse. */
import { html } from '../../outils/gabarit.mjs';
import { titre, surtitre, boutonTel, soleil, attrsFlou, appelFinal, icone } from '../gabarits/elements.mjs';

export const page = { cle: 'yoann', fichier: 'qui-suis-je', imagePartage: 'yoann-portrait-800.webp' };

export default (c) => html`
<section class="ouv-portrait" id="debut">
  <div class="conteneur ouv-portrait-grille">
    <div class="ouv-portrait-texte">
      <p class="surtitre" data-anime="gsap">${c.t('yoann.hero.surtitre')}</p>
      <h1 class="titre ouv-titre" data-anime="gsap"><span class="hl"><span class="hero-ligne">${c.t('yoann.hero.titre1')}</span></span> <span class="hl"><em class="hero-ligne">${c.t('yoann.hero.titre2')}</em></span></h1>
      <p class="ouv-p" data-anime="gsap">${c.t('yoann.hero.texte')}</p>
      <p class="actions" data-anime="gsap">${boutonTel(c, c.s('yoann.hero.action'), 'data-action-principale')}</p>
      <p class="hero-info" data-info-cle data-anime="gsap">${icone('telephone', 'puce-picto')}<span>${c.t('yoann.hero.info')}</span></p>
    </div>
    <div class="ouv-portrait-visuel">
      <div class="ouv-portrait-rayons" data-effet="soleil-portrait" aria-hidden="true">${soleil({ classe: 'ouv-portrait-rayons-svg', cercle: false, pupille: false, r1: 74, r2: 98, rayons: 64 })}</div>
      <div class="ouv-portrait-rond" data-iris-centre="disque">
        ${c.media({ nom: 'yoann-portrait', alt: c.s('yoann.hero.alt'), cadrage: '50% 32%', priorite: true, classe: 'ouv-portrait-media', sizes: '(max-width: 760px) 70vw, 34vw' })}
      </div>
    </div>
  </div>
</section>

<section class="parcours fond-sable" id="parcours">
  <div class="conteneur parcours-grille">
    <div>
      ${surtitre(c, 'yoann.parcours.surtitre')}
      ${titre(c, 'yoann.parcours.titre')}
      <div class="frise-cadre">
      <svg class="frise-trait" viewBox="0 0 10 400" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M5 0 V400"/></svg>
      <ol class="frise">
        ${[1, 2, 3, 4].map((i) => html`<li class="frise-point" data-anime><span class="frise-titre">${c.t(`yoann.parcours.e${i}t`)}</span> ${c.t(`yoann.parcours.e${i}`)}</li>`)}
      </ol>
      </div>
    </div>
    ${c.media({ nom: 'yoann-camion', alt: c.s('yoann.parcours.alt'), cadrage: '40% 45%', classe: 'parcours-media', sizes: '(max-width: 760px) 100vw, 50vw', legende: c.s('yoann.parcours.legende'), attrs: attrsFlou('yoann-camion', true) })}
  </div>
</section>

<section class="heol fond-marine" id="heol" data-visuel>
  <div class="conteneur heol-grille">
    <div class="heol-soleil" data-effet="soleil-tourne" aria-hidden="true">${soleil({ classe: 'heol-soleil-svg' })}</div>
    <div>
      ${surtitre(c, 'yoann.heol.surtitre')}
      ${titre(c, 'yoann.heol.titre')}
      <p class="heol-p" data-anime>${c.t('yoann.heol.texte')}</p>
      <ul class="valeurs" data-anime="cascade">${[1, 2, 3].map((i) => html`<li><h3>${c.t(`yoann.heol.v${i}t`)}</h3><p>${c.t(`yoann.heol.v${i}`)}</p></li>`)}</ul>
      <blockquote class="citation citation--claire" data-anime="mots"><p>${c.t('yoann.heol.citation')}</p></blockquote>
    </div>
  </div>
</section>

<section class="presse" id="presse">
  <div class="conteneur">
    ${surtitre(c, 'yoann.presse.surtitre')}
    ${titre(c, 'yoann.presse.titre')}
    <ul class="presse-liste" data-anime="cascade">${c.donnees.presse.map((p) => html`<li class="article">
      ${p.image ? html`<button type="button" class="galerie-bouton" data-visionneuse aria-label="${c.s('commun.agrandir') + ' : ' + p.media}">${c.media({ nom: p.image, alt: p.alt, cadrage: '50% 0%', classe: 'article-media', sizes: '(max-width: 760px) 100vw, 22vw' })}</button>` : html`<div class="article-visuel" data-visuel aria-hidden="true"><svg viewBox="0 0 200 120"><g fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round">${[14, 30, 46, 62, 78, 94, 110, 126, 142, 158, 174, 190].map((x, j) => html`<path d="M${x} ${60 - [10, 26, 40, 22, 48, 30, 16, 44, 28, 36, 18, 8][j]} V${60 + [10, 26, 40, 22, 48, 30, 16, 44, 28, 36, 18, 8][j]}"/>`)}</g></svg></div>`}
      <p class="article-media-nom">${p.media}</p>
      <h3>${p.titre}</h3>
      <p><a class="lien-fleche" href="${p.lien}" target="_blank" rel="noopener" aria-label="${(p.image ? c.s('yoann.presse.lire') : c.s('yoann.presse.ecouter')) + ' : ' + p.titre + ' ' + c.s('yoann.presse.nouvel')}">${p.image ? c.t('yoann.presse.lire') : c.t('yoann.presse.ecouter')}</a></p>
    </li>`)}</ul>
  </div>
</section>

${appelFinal(c, 'yoann.fin', { image: 'grok/contact-ouverture', alt: c.s('contact.hero.alt') })}
`;
