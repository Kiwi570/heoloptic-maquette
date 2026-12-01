/* Accueil de Héol Optic (v2). */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, surtitre, boutonTel, icone, soleil, attrsFlou, flou, carte } from '../gabarits/elements.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'accueil-ouverture-1280.webp' };

const ICONES_ETAPES = ['telephone', 'mallette', 'lunettes', 'tournevis'];
const VISUELS_ETAPES = [null, 'mallette', 'reglage', 'grok/etape-suivi'];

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
    <p class="hero-info" data-info-cle data-anime="gsap">${icone('camion', 'puce-picto')}<span>${c.t('accueil.hero.info')}</span></p>
  </div>
  <div class="verre" data-effet="verre-correcteur">
    <div class="verre-flou" aria-hidden="true" style="--flou:url(${flou('accueil-ouverture')});--flou-mobile:url(${flou('accueil-ouverture-mobile')})"></div>
    ${c.media({ nom: 'accueil-ouverture', alt: c.s('accueil.hero.alt'), cadrage: '54% 56%', priorite: true, classe: 'verre-net', sizes: '(max-width: 760px) 100vw, 56vw' })}
    <div class="verre-anneau" data-iris-centre="disque" data-grille="manipuler" aria-hidden="true">${soleil({ classe: 'verre-rayons', cercle: false, pupille: false, r1: 70, r2: 92, rayons: 56 })}</div>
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

<section class="pourqui fond-sable" id="pour-qui">
  <div class="conteneur pourqui-grille">
    <div class="pourqui-texte">
      ${surtitre(c, 'accueil.pourqui.surtitre')}
      ${titre(c, 'accueil.pourqui.titre')}
      <p data-anime>${c.t('accueil.pourqui.texte')}</p>
      <div class="pourqui-choix" role="tablist" aria-label="${c.s('accueil.pourqui.region')}" data-anime="cascade">${c.donnees.pourqui.map((p, i) => html`<button type="button" class="pourqui-onglet" role="tab" id="onglet-${p.cle}" aria-controls="pq-${p.cle}" aria-selected="${i === 0 ? 'true' : 'false'}" data-pourqui="${p.cle}">${icone(p.icone, 'picto pourqui-picto')}<span>${p.onglet}</span></button>`)}</div>
      <div class="pourqui-panneaux">${c.donnees.pourqui.map((p) => html`<div class="pourqui-panneau" role="tabpanel" id="pq-${p.cle}" aria-labelledby="onglet-${p.cle}" data-panneau="${p.cle}">
        <h3>${p.titre}</h3>
        <p>${p.texte}</p>
        <p class="actions">${c.lien('contact', { ancre: 'rendez-vous', params: `pour=${p.cle}`, classe: 'bouton', texte: p.action })}</p>
      </div>`)}</div>
    </div>
    <div class="pourqui-visuel" data-effet="pour-qui">${c.donnees.pourqui.map((p, i) => c.media({ nom: p.image, alt: p.alt, classe: `pourqui-media${i === 0 ? ' pourqui-media--actif' : ''}`, sizes: '(max-width: 760px) 100vw, 44vw', attrs: `data-image-pour="${p.cle}"` }))}</div>
  </div>
</section>

<section class="tournee" id="etapes" data-scene>
  <div class="tournee-collant" data-collant>
    <div class="conteneur tournee-grille">
      <div class="tournee-texte">
        ${surtitre(c, 'accueil.tournee.surtitre')}
        ${titre(c, 'accueil.tournee.titre')}
        <ol class="tournee-liste">${c.donnees.etapes.map((e, i) => html`<li class="tournee-etape${i === 0 ? ' est-active' : ''}" data-etape="${i}">
          <span class="tournee-n" aria-hidden="true">${e.n}</span>
          <div><h3>${e.titre}</h3><p>${e.court}</p></div>
        </li>`)}</ol>
        <p class="tournee-lien">${c.lien('service', { ancre: 'deroule', classe: 'lien-fleche', texte: c.t('accueil.concept.lien') })}</p>
      </div>
      <div class="tournee-visuel" aria-hidden="true">
        <div class="tournee-images">${VISUELS_ETAPES.map((v, i) => v
          ? c.media({ nom: v, alt: '', classe: `tournee-media${i === 0 ? ' est-visible' : ''}`, sizes: '(max-width: 760px) 1px, 44vw', attrs: `data-visuel-etape="${i}"` })
          : html`<div class="tournee-media tournee-tel est-visible" data-visuel-etape="${i}" data-visuel>${icone('telephone', 'picto tournee-tel-picto')}<p>${c.site.contact.telephone}</p></div>`)}</div>
        <div class="tournee-route" data-effet="tournee">
          <span class="tournee-route-trait"></span>
          ${[0, 1, 2, 3].map((i) => html`<span class="tournee-arret" style="--i:${i}">${icone(ICONES_ETAPES[i], 'tournee-arret-picto')}</span>`)}
          <span class="tournee-camion">${icone('camion', 'tournee-camion-picto')}</span>
        </div>
      </div>
    </div>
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
  <p class="conteneur rangee-aide" aria-hidden="true">${c.t('accueil.montures.aide')}</p>
</section>

<section class="chiffres-bande" id="avantages" data-visuel>
  <div class="conteneur">
    ${surtitre(c, 'accueil.chiffres.surtitre')}
    ${titre(c, 'accueil.chiffres.titre')}
    <ul class="chiffres-liste">${c.donnees.avantages.map((a) => {
      const m = String(a.gros).match(/^(\d+)(.*)$/);
      return html`<li class="chiffre">
      <p class="chiffre-gros" data-prix>${m && m[1] !== '0' ? html`<span data-compteur="${m[1]}">${m[1]}</span>${m[2]}` : a.gros}</p>
      <h3 data-anime>${a.titre}</h3>
      <p data-anime>${a.texte}</p>
      <p class="chiffre-note" data-anime>${a.note}</p>
    </li>`;
    })}</ul>
    <p class="chiffres-lien" data-anime>${c.lien('service', { ancre: 'conditions', classe: 'lien-fleche', texte: c.t('accueil.chiffres.lien') })}</p>
  </div>
</section>

<section class="yoann-bloc fond-sable" id="yoann">
  <div class="conteneur yoann-grille">
    <div class="yoann-visuel">
      ${c.media({ nom: 'yoann-portrait', alt: c.s('accueil.yoann.alt'), cadrage: '50% 40%', classe: 'yoann-media', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-fx="zoom" data-fx-force="8"' })}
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
  <div class="conteneur zone-tete">
    <div>
      ${surtitre(c, 'accueil.zone.surtitre')}
      ${titre(c, 'accueil.zone.titre')}
    </div>
    <p data-anime>${c.t('accueil.zone.texte')}</p>
  </div>
  <div class="conteneur zone-corps">
    <figure class="carte carte--large" data-carte>
      ${carte(c)}
      <figcaption>${c.t('accueil.zone.legende')}</figcaption>
    </figure>
    <div class="commune" data-commune data-anime>
      <label class="commune-titre" for="commune-cherche">${c.t('accueil.zone.verifier')}</label>
      <div class="commune-ligne">
        <input id="commune-cherche" type="text" list="communes-liste" autocomplete="address-level2" placeholder="${c.s('accueil.zone.placeholder')}" aria-describedby="commune-note">
        <button type="button" class="bouton" data-commune-bouton>${c.t('accueil.zone.bouton')}</button>
      </div>
      <datalist id="communes-liste">${c.donnees.communes.secteurs.flatMap((s) => s.communes).map((n) => html`<option value="${n}"></option>`)}</datalist>
      <p class="commune-reponse" data-commune-reponse aria-live="polite" data-oui="${c.s('accueil.zone.oui')}" data-non="${c.s('accueil.zone.non')}" data-vide="${c.s('accueil.zone.vide')}" hidden></p>
      <p class="commune-note" id="commune-note">${c.t('accueil.zone.note')}</p>
      <script type="application/json" data-communes>${brut(JSON.stringify(c.donnees.communes.secteurs).replace(/</g, '\\u003c'))}</script>
      <p>${c.lien('contact', { ancre: 'secteur', classe: 'lien-fleche', texte: c.s('accueil.zone.lien') })}</p>
    </div>
  </div>
</section>

<section class="echelle fond-marine" id="appel">
  <div class="conteneur echelle-centre">
    <h2 class="echelle-texte" data-effet="echelle" data-grille="typo">${[1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => html`<span class="echelle-l echelle-l${i}">${c.t('accueil.fin.l' + i)}</span>`)}<span class="echelle-l echelle-sourire" aria-hidden="true">☺</span></h2>
    <p class="actions echelle-actions" data-anime>
      <a class="bouton bouton--tel bouton--geant" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${brut('<svg class="icone" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.6 10.8a15.2 15.2 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" fill="currentColor"/></svg>')}<span>${c.site.contact.telephone}</span></a>
    </p>
    <form class="rappel" data-formulaire novalidate data-anime>
      <p class="rappel-titre">${c.t('accueil.fin.rappel')}</p>
      <div class="rappel-champs">
        <div class="champ"><label for="rappel-nom">${c.t('accueil.fin.nom')}</label><input id="rappel-nom" name="nom" type="text" autocomplete="name" required></div>
        <div class="champ"><label for="rappel-tel">${c.t('accueil.fin.tel')}</label><input id="rappel-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" required></div>
        <button class="bouton" type="submit">${c.t('accueil.fin.envoyer')}</button>
      </div>
      <p class="mention-donnees">${c.t('contact.form.donnees')}</p>
      <p data-message-envoi hidden role="status" tabindex="-1" data-texte="${c.s('accueil.fin.simule')}">${c.t('accueil.fin.simule')}</p>
    </form>
    ${c.media({ nom: 'camion-blague', alt: c.s('accueil.fin.alt'), cadrage: '56% 50%', classe: 'echelle-media', sizes: '(max-width: 760px) 100vw, 420px', legende: c.s('accueil.fin.legende'), attrs: 'data-anime="rideau"' })}
  </div>
</section>
`;
