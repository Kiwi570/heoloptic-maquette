/* Les montures : ouverture plein cadre, la mallette qui s'ouvre, les marques, la galerie filtrable. */
import { html } from '../../outils/gabarit.mjs';
import { titre, surtitre, soleil, flou, appelFinal, icone } from '../gabarits/elements.mjs';

export const page = { cle: 'montures', fichier: 'les-montures', imagePartage: 'montures-ouverture-1280.webp' };

const FILTRES = ['tout', 'vue', 'soleil', 'sport', 'enfants'];

export default (c) => html`
<section class="ouv-plein ouv-montures" id="debut">
  <div class="ouv-montures-cadre">
    <div class="verre-flou ouv-montures-flou" aria-hidden="true" style="--flou:url(${flou('montures-ouverture')});--flou-mobile:url(${flou('montures-ouverture-mobile')})"></div>
    ${c.media({ nom: 'montures-ouverture', alt: c.s('montures.hero.alt'), cadrage: '52% 60%', priorite: true, classe: 'ouv-plein-media verre-net', sizes: '100vw', attrs: 'data-effet="mise-au-point-ouverture"' })}
  </div>
  <div class="conteneur ouv-plein-texte ouv-montures-texte">
    <p class="surtitre" data-anime="gsap">${c.t('montures.hero.surtitre')}</p>
    <h1 class="titre ouv-titre" data-anime="gsap"><span class="hl"><span class="hero-ligne">${c.t('montures.hero.titre1')}</span></span> <span class="hl"><em class="hero-ligne">${c.t('montures.hero.titre2')}</em></span></h1>
    <p class="ouv-p masque-ecran-tres-bas" data-anime="gsap">${c.t('montures.hero.texte')}</p>
    <p class="actions" data-anime="gsap">${c.lien('contact', { ancre: 'rendez-vous', params: 'sujet=mallette', classe: 'bouton', texte: c.t('montures.hero.action'), attrs: 'data-action-principale' })}</p>
    <p class="hero-info" data-info-cle data-anime="gsap">${icone('camion', 'puce-picto')}<span>${c.t('montures.hero.info')}</span></p>
  </div>
  <div class="ouv-badge ouv-badge--verre" data-iris-centre="disque" aria-hidden="true">${soleil({ classe: 'ouv-badge-svg', cercle: false, pupille: false, r1: 70, r2: 96, rayons: 48 })}</div>
</section>

<section class="mallette-scene fond-marine" id="mallette" data-fx="plein-ecran" data-fx-depart="inset(18% 22% 18% 22% round 24px)">
  <div class="mallette-collant" data-collant>
    ${c.media({ nom: 'mallette', alt: c.s('montures.mallette.alt'), cadrage: '50% 50%', classe: 'mallette-media', sizes: '100vw', attrs: 'data-fx-cible' })}
    <h2 class="mallette-titre" data-effet="mallette-titre"><span>${c.t('montures.mallette.g')}</span> <em>${c.t('montures.mallette.d')}</em></h2>
    <p class="mallette-apres" data-fx-apres>${c.t('montures.mallette.apres')}</p>
  </div>
</section>

<section class="marques" id="marques">
  <div class="conteneur">
    ${surtitre(c, 'montures.marques.surtitre')}
    ${titre(c, 'montures.marques.titre')}
    <ul class="marques-liste" data-anime="cascade">${c.donnees.marques.map((m) => html`<li class="marque${m.image ? '' : ' marque--texte'}">
      ${m.image ? c.media({ nom: m.image, alt: m.alt, classe: 'marque-media', sizes: '(max-width: 760px) 100vw, 25vw' }) : html`<div class="marque-visuel" data-visuel>${icone('lunettes', 'picto marque-picto')}<span>${m.nom}</span></div>`}
      <h3>${m.nom}</h3>
      <p>${m.texte}</p>
    </li>`)}</ul>
  </div>
</section>

<section class="styles fond-sable" id="styles" data-visuel>
  <h2 class="visuellement-cache">${c.t('montures.styles.titre')}</h2>
  <div class="styles-mots" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel>
    <p data-fx-rangee>${c.t('montures.styles.r1')} ${c.t('montures.styles.r1')}</p>
    <p data-fx-rangee data-sens="-1">${c.t('montures.styles.r2')} ${c.t('montures.styles.r2')}</p>
  </div>
</section>

<section class="galerie-montures" id="galerie">
  <div class="conteneur">
    <div class="galerie-tete">
      <div>
        ${surtitre(c, 'montures.galerie.surtitre')}
        ${titre(c, 'montures.galerie.titre')}
      </div>
      <p data-anime>${c.t('montures.galerie.texte')}</p>
    </div>
    <div class="filtres" role="group" aria-label="${c.s('montures.galerie.region')}" data-anime>
      ${FILTRES.map((f, i) => html`<button type="button" class="filtre" data-filtre="${f}" aria-pressed="${i === 0 ? 'true' : 'false'}">${c.t('montures.galerie.' + f)}</button>`)}
      <span class="filtres-compte" aria-live="polite" data-compte-modele="${c.s('montures.galerie.compte')}">${c.s('montures.galerie.compte').replace('{n}', c.donnees.montures.filter((m) => !['montures-yeux-doux', 'montures-poteau'].includes(m.image)).length)}</span>
    </div>
    <ul class="galerie-grille galerie-mosaique" data-anime="cascade" data-galerie-grille>${c.donnees.montures.filter((m) => !['montures-yeux-doux', 'montures-poteau'].includes(m.image)).map((m, i) => html`<li class="galerie-item" data-type="${m.type}" id="photo-${m.image}">
      <button type="button" class="galerie-bouton" data-visionneuse="${i}" aria-label="${c.s('commun.agrandir')} : ${m.titre}">
        ${c.media({ nom: m.image, alt: m.alt, classe: 'galerie-media', sizes: '(max-width: 760px) 100vw, 33vw' })}
      </button>
      <p class="galerie-legende">${m.titre}</p>
    </li>`)}</ul>
  </div>
</section>

${appelFinal(c, 'montures.fin', { sujet: 'mallette', image: 'grok/accueil-essai', alt: c.s('accueil.lieux.alt') })}
`;
