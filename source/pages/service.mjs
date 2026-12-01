/* Le service : déroulé, lieux, services, garanties et conditions, questions fréquentes. */
import { html } from '../../outils/gabarit.mjs';
import { titre, surtitre, boutonTel, icone, soleil, attrsFlou, appelFinal } from '../gabarits/elements.mjs';

export const page = { cle: 'service', fichier: 'le-service' };

export default (c) => html`
<section class="ouv-plein ouv-service" id="debut">
  ${c.media({ nom: 'grok/service-ouverture', alt: c.s('service.hero.alt'), priorite: true, classe: 'ouv-plein-media', sizes: '100vw', attrs: 'data-effet="table-au-soleil"' })}
  <div class="conteneur ouv-plein-texte">
    <p class="surtitre" data-anime="gsap">${c.t('service.hero.surtitre')}</p>
    <h1 class="titre ouv-titre" data-anime="gsap"><span class="hl"><span class="hero-ligne">${c.t('service.hero.titre1')}</span></span> <span class="hl"><em class="hero-ligne">${c.t('service.hero.titre2')}</em></span></h1>
    <p class="ouv-p masque-ecran-tres-bas" data-anime="gsap">${c.t('service.hero.texte')}</p>
    <p class="actions" data-anime="gsap">${boutonTel(c, c.s('service.hero.action'), 'data-action-principale')}</p>
    <p class="hero-info" data-info-cle data-anime="gsap">${soleil({ classe: 'puce-soleil', cercle: false })}<span>${c.t('service.hero.info')}</span></p>
  </div>
  <div class="ouv-badge" data-iris-centre="disque" aria-hidden="true">${soleil({ classe: 'ouv-badge-svg' })}</div>
</section>

<section class="deroule" id="deroule">
  <div class="conteneur">
    ${surtitre(c, 'service.etapes.surtitre')}
    ${titre(c, 'service.etapes.titre')}
  </div>
  <ol class="conteneur deroule-liste">${c.donnees.etapes.map((e, i) => html`<li class="deroule-etape${i % 2 ? ' deroule-etape--inverse' : ''}" id="etape-${i + 1}">
    <div class="deroule-texte">
      <span class="etape-n" data-anime>${soleil({ classe: 'etape-soleil', cercle: false })}<b>${e.n}</b></span>
      <h3 data-anime="lignes">${e.titre}</h3>
      <p data-anime>${e.long}</p>
      ${i === 0 ? html`<p data-anime>${boutonTel(c, c.site.contact.telephone)}</p>` : ''}
    </div>
    ${e.image ? c.media({ nom: e.image, alt: e.alt, classe: 'deroule-media', sizes: '(max-width: 760px) 100vw, 46vw', attrs: attrsFlou(e.image) }) : html`<div class="deroule-visuel" data-visuel data-anime>${icone('telephone', 'picto deroule-picto')}<p class="deroule-numero" data-prix>${c.site.contact.telephone}</p></div>`}
  </li>`)}</ol>
  <svg class="deroule-fil" viewBox="0 0 20 1000" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M10 0 C 18 160 2 340 10 500 S 18 840 10 1000"/></svg>
</section>

<section class="lieux-cartes fond-sable" id="lieux">
  <div class="conteneur">
    ${surtitre(c, 'service.lieux.surtitre')}
    ${titre(c, 'service.lieux.titre')}
    <ul class="cartes-3" data-anime="cascade">${c.donnees.lieuxcartes.map((l) => html`<li class="carte-lieu">
      ${c.media({ nom: l.image, alt: l.alt, classe: 'carte-lieu-media', sizes: '(max-width: 760px) 100vw, 30vw' })}
      <h3>${l.titre}</h3>
      <p>${l.texte}</p>
      ${c.lien('contact', { ancre: 'rendez-vous', params: `lieu=${l.sujet}`, classe: 'lien-fleche', texte: c.t('service.lieux.lien') })}
    </li>`)}</ul>
  </div>
</section>

<section class="services" id="services">
  <div class="conteneur">
    ${surtitre(c, 'service.services.surtitre')}
    ${titre(c, 'service.services.titre')}
    <ul class="services-liste">${c.donnees.services.map((s, i) => html`<li class="service" id="${s.sujet}">
      ${c.media({ nom: s.image, alt: s.alt, classe: 'service-media', sizes: '(max-width: 760px) 100vw, 24vw', attrs: i % 2 ? 'data-fx="zoom"' : 'data-fx="parallaxe" data-fx-force="8"' })}
      <h3 data-anime>${s.titre}</h3>
      <p data-anime>${s.texte}</p>
      <p data-anime>${c.lien('contact', { ancre: 'rendez-vous', params: `sujet=${s.sujet}`, classe: 'lien-fleche', texte: c.t('service.services.lien') })}</p>
    </li>`)}</ul>
  </div>
</section>

<section class="conditions fond-marine" id="conditions" data-visuel>
  <div class="conteneur conditions-grille">
    <div class="conditions-tete">
      ${surtitre(c, 'service.conditions.surtitre')}
      ${titre(c, 'service.conditions.titre')}
      <div class="conditions-soleil" data-effet="soleil-tourne" aria-hidden="true">${soleil({ classe: 'conditions-soleil-svg' })}</div>
    </div>
    <div>
      <dl class="conditions-liste" data-anime="cascade">${c.donnees.conditions.map((x) => html`<div class="condition"><dt>${x.titre}</dt><dd>${x.texte}</dd></div>`)}</dl>
      <p class="conditions-source" data-anime>${c.t('service.conditions.source')}</p>
    </div>
  </div>
</section>

<section class="faq" id="faq" data-visuel>
  <div class="conteneur faq-grille">
    <div>
      ${surtitre(c, 'service.faq.surtitre')}
      ${titre(c, 'service.faq.titre')}
      ${icone('lunettes', 'picto faq-picto')}
    </div>
    <div class="faq-liste" data-anime="cascade">${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><div class="faq-reponse"><p>${f.r}</p></div></details>`)}</div>
  </div>
</section>

${appelFinal(c, 'service.fin')}
`;
