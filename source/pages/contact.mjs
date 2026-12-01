/* Contact : appel, demande de rendez-vous simulée, secteur et horaires. */
import { html, brut } from '../../outils/gabarit.mjs';
import { titre, surtitre, boutonTel, soleil, ICONE_TEL, carte, icone } from '../gabarits/elements.mjs';

export const page = { cle: 'contact', fichier: 'contact', imagePartage: 'grok/contact-ouverture-1280.webp' };

const BESOINS = [['lunettes', 'b1'], ['progressifs', 'b2'], ['lentilles', 'b3'], ['basse-vision', 'b4'], ['reglage', 'b5'], ['mallette', 'b6']];
const LIEUX = [['domicile', 'lDomicile'], ['travail', 'lTravail'], ['etablissement', 'lEtablissement']];
const POUR = [['moi', 'pMoi'], ['proche', 'pProche'], ['etablissement', 'pEtablissement']];
const MOMENTS = [['matin', 'm1'], ['apres-midi', 'm2'], ['soir', 'm3']];
const JOURS = ['lundi', 'mardi', 'mercredi', 'jeudi', 'vendredi', 'samedi', 'dimanche'];

const choix = (c, nom, liste, type = 'radio') => html`${liste.map(([v, k], i) => html`<label class="puce-choix"><input type="${type}" name="${nom}" value="${v}"${type === 'radio' && i === 0 && (nom === 'lieu' || nom === 'pour') ? brut(' checked') : ''}><span>${c.t('contact.form.' + k)}</span></label>`)}`;

export default (c) => html`
<section class="ouv-plein ouv-contact" id="debut">
  ${c.media({ nom: 'grok/contact-ouverture', alt: c.s('contact.hero.alt'), priorite: true, classe: 'ouv-plein-media', sizes: '100vw', attrs: 'data-effet="route-du-cap"' })}
  <div class="conteneur ouv-plein-texte">
    <p class="surtitre" data-anime="gsap">${c.t('contact.hero.surtitre')}</p>
    <h1 class="titre ouv-titre" data-anime="gsap"><span class="hl"><span class="hero-ligne">${c.t('contact.hero.titre1')}</span></span> <span class="hl"><em class="hero-ligne">${c.t('contact.hero.titre2')}</em></span></h1>
    <p class="actions" data-anime="gsap"><a class="bouton bouton--tel bouton--geant" href="tel:${c.site.contact.telephoneLien}" aria-label="${c.s('contact.hero.actionAria')}" data-action-principale>${brut(ICONE_TEL)}<span>${c.t('contact.hero.action')}</span></a></p>
    <p class="statut" data-info-cle data-anime="gsap" data-statut data-souvert="${c.s('contact.statut.ouvert')}" data-sbientot="${c.s('contact.statut.bientot')}" data-sferme="${c.s('contact.statut.ferme')}" data-sdimanche="${c.s('contact.statut.dimanche')}" data-ssamedi="${c.s('contact.statut.samedi')}" data-sferie="${c.s('contact.statut.ferie')}"><span class="statut-point" aria-hidden="true" data-boucle-css></span><span data-statut-texte>${c.t('contact.hero.info')}</span></p>
    <p class="ouv-p masque-ecran-bas" data-anime="gsap">${c.t('contact.hero.texte')}</p>
  </div>
</section>

<section class="rendez-vous" id="rendez-vous">
  <div class="conteneur rdv-grille">
    <div>
      ${surtitre(c, 'contact.form.surtitre')}
      ${titre(c, 'contact.form.titre')}
      <p data-anime>${c.t('contact.form.etapes')}</p>
      <form class="formulaire" data-formulaire novalidate data-anime>
        <fieldset class="champ-groupe">
          <legend>${c.t('contact.form.pour')}</legend>
          <div class="puces">${choix(c, 'pour', POUR)}</div>
        </fieldset>
        <fieldset class="champ-groupe">
          <legend>${c.t('contact.form.besoin')}</legend>
          <div class="puces">${choix(c, 'sujet', BESOINS, 'checkbox')}</div>
        </fieldset>
        <fieldset class="champ-groupe">
          <legend>${c.t('contact.form.lieu')}</legend>
          <div class="puces">${choix(c, 'lieu', LIEUX)}</div>
        </fieldset>
        <div class="champ">
          <label for="commune">${c.t('contact.form.commune')}</label>
          <input id="commune" name="commune" type="text" autocomplete="address-level2" required aria-describedby="commune-aide" data-erreur="${c.s('contact.form.erreurCommune')}">
          <p class="champ-aide" id="commune-aide">${c.t('contact.form.communeAide')}</p>
        </div>
        <fieldset class="champ-groupe">
          <legend>${c.t('contact.form.moment')}</legend>
          <div class="puces">${choix(c, 'moment', MOMENTS, 'checkbox')}</div>
        </fieldset>
        <div class="champ-duo">
          <div class="champ">
            <label for="nom">${c.t('contact.form.nom')}</label>
            <input id="nom" name="nom" type="text" autocomplete="name" required data-erreur="${c.s('contact.form.erreurNom')}">
          </div>
          <div class="champ">
            <label for="tel">${c.t('contact.form.tel')}</label>
            <input id="tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" required aria-describedby="tel-aide" data-erreur="${c.s('contact.form.erreurTel')}">
            <p class="champ-aide" id="tel-aide">${c.t('contact.form.telAide')}</p>
          </div>
        </div>
        <div class="champ">
          <label for="message">${c.t('contact.form.message')}</label>
          <textarea id="message" name="message" rows="3"></textarea>
        </div>
        <p class="mention-donnees">${c.t('contact.form.donnees')}</p>
        <button class="bouton" type="submit">${c.t('contact.form.envoyer')}</button>
        <p data-message-envoi hidden role="status" tabindex="-1" data-texte="${c.s('contact.form.simule')}">${c.t('contact.form.simule')}</p>
      </form>
    </div>
    <aside class="recap" data-recap aria-live="polite">
      ${icone('lunettes', 'picto recap-picto')}
      <p class="recap-titre">${c.t('contact.form.recap')}</p>
      <ul class="recap-liste" data-recap-liste><li>${c.t('contact.form.recapVide')}</li></ul>
      <p class="recap-tel">${boutonTel(c, c.site.contact.telephone)}</p>
    </aside>
  </div>
</section>

<section class="secteur fond-sable" id="secteur">
  <div class="conteneur secteur-grille">
    <div>
      ${surtitre(c, 'contact.zone.surtitre')}
      ${titre(c, 'contact.zone.titre')}
      <table class="horaires" data-anime>
        <caption class="visuellement-cache">${c.t('commun.horaires')}</caption>
        <tbody>${JOURS.map((j, i) => html`<tr data-jour="${(i + 1) % 7}"><th scope="row">${c.t('contact.zone.' + j)}</th><td>${i < 6 ? c.t('contact.zone.heures') : c.t('contact.zone.repos')}</td></tr>`)}</tbody>
      </table>
      <p data-anime>${c.t('contact.zone.autres')}</p>
      <ul class="coordonnees" data-anime="cascade">
        <li><span class="pied-libelle">${c.t('commun.telLibelle')}</span> <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></li>
        <li><span class="pied-libelle">${c.t('commun.emailLibelle')}</span> <span class="selection">${c.site.contact.email}</span></li>
        <li><span class="pied-libelle">${c.t('commun.zoneLibelle')}</span> ${c.t('commun.zoneCourte')}</li>
        <li><a class="lien-fleche" href="${c.site.contact.facebook}" target="_blank" rel="noopener">${c.t('contact.zone.suivre')}</a></li>
      </ul>
    </div>
    <figure class="carte" data-carte>
      ${carte(c)}
      <figcaption>${c.t('accueil.zone.legende')}</figcaption>
    </figure>
  </div>
</section>
`;
