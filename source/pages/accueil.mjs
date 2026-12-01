/* Accueil de Héol Optic. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, surtitre, boutonTel, icone, soleil, attrsFlou, flou, carte } from '../gabarits/elements.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

const ICONES_ETAPES = ['telephone', 'mallette', 'lunettes', 'tournevis'];

export default (c) => html`
<section class="hero-accueil" id="debut">
  <div class="hero-texte">
    <p class="surtitre" data-anime="gsap">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="titre hero-titre" data-anime="gsap"><span class="hl"><span class="hero-ligne">${c.t('accueil.hero.titre1')}</span></span> <span class="hl"><em class="hero-ligne">${c.t('accueil.hero.titre2')}</em></span></h1>
    <p class="hero-p" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="actions" data-anime="gsap">
      ${boutonTel(c, c.s('accueil.hero.action'), 'data-action-principale data-survol="magnetique"')}
      ${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton bouton--contour', texte: c.t('accueil.hero.action2') })}
    </p>
    <p class="hero-info" data-info-cle data-anime="gsap">${soleil({ classe: 'puce-soleil', cercle: false })}<span>${c.t('accueil.hero.info')}</span></p>
  </div>
  <div class="verre" data-effet="verre-correcteur">
    <div class="verre-flou" aria-hidden="true" style="--flou:url(${flou('accueil-ouverture')});--flou-mobile:url(${flou('accueil-ouverture-mobile')})"></div>
    ${c.media({ nom: 'accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '54% 56%', priorite: true, classe: 'verre-net', sizes: '(max-width: 760px) 100vw, 56vw' })}
    <div class="verre-anneau" data-iris-centre="disque" aria-hidden="true">${soleil({ classe: 'verre-rayons', cercle: false, pupille: false, r1: 70, r2: 96, rayons: 48 })}</div>
    <p class="verre-aide" aria-hidden="true">${c.t('accueil.hero.verre')}</p>
  </div>
</section>

<section class="concept" id="concept">
  <div class="conteneur concept-grille">
    ${c.media({ nom: 'yoann-camion', alt: c.s('accueil.concept.alt'), cadrage: '40% 45%', classe: 'concept-media', sizes: '(max-width: 760px) 100vw, 55vw', legende: c.s('accueil.concept.legende'), attrs: attrsFlou('yoann-camion', true) })}
    <div class="concept-texte">
      ${surtitre(c, 'accueil.concept.surtitre')}
      ${titre(c, 'accueil.concept.titre')}
      <p data-anime>${c.t('accueil.concept.texte')}</p>
      <ul class="coches" data-anime="cascade">${[1, 2, 3, 4, 5, 6].map((i) => html`<li>${c.t('accueil.concept.l' + i)}</li>`)}</ul>
      <p data-anime>${c.lien('service', { classe: 'lien-fleche', texte: c.t('accueil.concept.lien') })}</p>
    </div>
  </div>
</section>

<section class="lieux fond-sable" id="lieux">
  <div class="conteneur lieux-grille">
    <div>
      ${titre(c, 'accueil.lieux.titre')}
      <p data-anime>${c.t('accueil.lieux.texte')}</p>
      <ul class="lieux-liste" data-anime="cascade">${c.donnees.lieux.map((l) => html`<li>${icone(l.icone)}<span>${l.nom}</span></li>`)}</ul>
    </div>
    ${c.media({ nom: 'grok/accueil-essai', alt: c.s('accueil.lieux.alt'), classe: 'lieux-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: attrsFlou('grok/accueil-essai') })}
  </div>
</section>

<section class="etapes" id="etapes" data-visuel>
  <div class="conteneur">
    ${surtitre(c, 'accueil.etapes.surtitre')}
    ${titre(c, 'accueil.etapes.titre')}
    <div class="etapes-piste">
      <svg class="etapes-route etapes-route--h" viewBox="0 0 1200 60" preserveAspectRatio="none" aria-hidden="true" data-fx="trace" data-effet="tournee"><path d="M10 30 C 160 -6 280 66 420 30 S 680 -6 820 30 S 1060 66 1190 30"/></svg>
      <ol class="etapes-liste" data-anime="cascade">${c.donnees.etapes.map((e, i) => html`<li class="etape">
        <span class="etape-n">${soleil({ classe: 'etape-soleil', cercle: false })}<b>${e.n}</b></span>
        ${icone(ICONES_ETAPES[i], 'picto etape-picto')}
        <h3>${e.titre}</h3>
        <p>${e.court}</p>
      </li>`)}</ol>
    </div>
    <p class="etapes-lien" data-anime>${c.lien('service', { ancre: 'deroule', classe: 'lien-fleche', texte: c.t('accueil.concept.lien') })}</p>
  </div>
</section>

<section class="montures-rangee fond-marine" id="montures">
  <div class="conteneur montures-tete">
    <div>
      ${surtitre(c, 'accueil.montures.surtitre')}
      ${titre(c, 'accueil.montures.titre')}
    </div>
    <div>
      <p data-anime>${c.t('accueil.montures.texte')}</p>
      <p data-anime>${c.lien('montures', { classe: 'bouton', texte: c.t('accueil.montures.lien') })}</p>
    </div>
  </div>
  <div class="rangee" data-rangee tabindex="0" role="region" aria-label="${c.s('accueil.montures.region')}" data-galerie>
    <ul class="rangee-piste" data-effet="montures-rangee">${['montures-rocher', 'montures-armor-lux', 'montures-filets', 'montures-sport', 'montures-enfants', 'montures-yeux-doux', 'montures-soleil'].map((n) => {
      const m = c.donnees.montures.find((x) => x.image === n) || c.donnees.marques.find((x) => x.image === n) || { titre: c.s('accueil.montures.rocher'), alt: c.s('accueil.montures.rocherAlt') };
      const r = { 'montures-rocher': '4 / 3', 'montures-yeux-doux': '4 / 3', 'montures-soleil': '4 / 5' }[n] || '3 / 2';
      return html`<li class="rangee-carte" data-fx="vitesse">${c.media({ nom: n, alt: m.alt, ratio: r, classe: 'rangee-media', sizes: '(max-width: 760px) 72vw, 30vw' })}<p>${m.titre || m.nom}</p></li>`;
    })}</ul>
  </div>
</section>

<section class="avantages" id="avantages" data-visuel>
  <div class="conteneur">
    <div class="avantages-tete">
      ${surtitre(c, 'accueil.avantages.surtitre')}
      ${titre(c, 'accueil.avantages.titre')}
    </div>
    <ul class="avantages-liste" data-anime="cascade">${c.donnees.avantages.map((a) => html`<li class="avantage">
      <span class="avantage-gros" data-prix>${a.gros}</span>
      <h3>${a.titre}</h3>
      <p>${a.texte}</p>
      <p class="avantage-note">${a.note}</p>
    </li>`)}</ul>
    <p class="avantages-lien" data-anime>${c.lien('service', { ancre: 'conditions', classe: 'lien-fleche', texte: c.t('accueil.avantages.lien') })}</p>
  </div>
</section>

<section class="yoann-bloc fond-sable" id="yoann">
  <div class="conteneur yoann-grille">
    <div class="yoann-visuel">
      <div class="yoann-rayons" data-effet="soleil-portrait" aria-hidden="true">${soleil({ classe: 'yoann-rayons-svg', cercle: false, pupille: false, r1: 70, r2: 98, rayons: 56 })}</div>
      ${c.media({ nom: 'yoann-portrait', alt: c.s('accueil.yoann.alt'), cadrage: '50% 40%', classe: 'yoann-media', sizes: '(max-width: 760px) 80vw, 34vw' })}
    </div>
    <div>
      ${surtitre(c, 'accueil.yoann.surtitre')}
      ${titre(c, 'accueil.yoann.titre')}
      <p data-anime>${c.t('accueil.yoann.texte')}</p>
      <blockquote class="citation" data-anime="mots"><p>${c.t('accueil.yoann.citation')}</p></blockquote>
      <p data-anime>${c.lien('yoann', { classe: 'lien-fleche', texte: c.t('accueil.yoann.lien') })}</p>
    </div>
  </div>
</section>

<section class="zone" id="zone">
  <div class="conteneur zone-grille">
    <div>
      ${surtitre(c, 'accueil.zone.surtitre')}
      ${titre(c, 'accueil.zone.titre')}
      <p data-anime>${c.t('accueil.zone.texte')}</p>
      <p data-anime>${c.lien('contact', { ancre: 'secteur', classe: 'lien-fleche', texte: c.s('accueil.zone.lien') })}</p>
    </div>
    <figure class="carte" data-carte>
      ${carte(c)}
      <figcaption>${c.t('accueil.zone.legende')}</figcaption>
    </figure>
  </div>
</section>

<section class="echelle fond-marine" id="appel">
  <div class="conteneur echelle-grille">
    <div>
      <h2 class="echelle-texte" data-effet="echelle">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => html`<span class="echelle-l echelle-l${i}">${c.t('accueil.fin.l' + i)}</span>`)}<span class="echelle-l echelle-sourire" aria-hidden="true">☺</span></h2>
    </div>
    <div class="echelle-suite">
      <p class="actions" data-anime>
        ${boutonTel(c, c.s('accueil.fin.action'), 'data-survol="magnetique"')}
        ${c.lien('contact', { ancre: 'rendez-vous', classe: 'bouton bouton--contour', texte: c.t('accueil.fin.action2') })}
      </p>
      ${c.media({ nom: 'camion-blague', alt: c.s('accueil.fin.alt'), cadrage: '56% 50%', classe: 'echelle-media', sizes: '(max-width: 760px) 100vw, 30vw', legende: c.s('accueil.fin.legende'), attrs: 'data-anime="rideau"' })}
    </div>
  </div>
</section>
`;
