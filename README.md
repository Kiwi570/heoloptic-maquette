# Héol Optic : maquette v2

Maquette de présentation du site de Héol Optic, opticien à domicile (Yoann Garnier) dans le Cap Sizun, le Pays de Douarnenez et le Haut Pays Bigouden.
Adresse prévue : https://heoloptic-maquette.vercel.app

Direction « Héol, le soleil du Cap » : sable, encre marine, bleu mer et l'orange de la marque ; titres en Fraunces, texte en Atkinson Hyperlegible Next (police dessinée pour les personnes malvoyantes), corps de texte à 17–19 px.

## Pages

| Page | Adresse | Ouverture |
|---|---|---|
| Accueil | `/` | Texte à gauche, photo des montures face à la mer avec le verre correcteur (nette à travers le verre, puis partout au défilement). Ensuite : concept, « Pour qui ? », la tournée en 4 étapes, la rangée de montures, les conditions en chiffres, Yoann, la zone avec « Votre commune est-elle sur la tournée ? », la phrase du camion et le rappel express |
| Le service | `/le-service` | Plein cadre, table de cuisine face à la mer |
| Les montures | `/les-montures` | Plein cadre, montures sur le rocher : la photo fait la mise au point depuis le verre |
| Qui suis-je ? | `/qui-suis-je` | Portrait de Yoann dans un soleil |
| Contact | `/contact` | Écran partagé : le numéro en grand, la route du Cap |
| 404 | `/404` | Paysage flou, « Cette page n'est pas très nette » |

Pages du site actuel non reprises telles quelles : aucune. Le site actuel est une seule page (concept, fonctionnement, services, qui suis-je, montures, presse, contact), répartie ici sur cinq pages.

## Construire, vérifier

- Textes : `donnees/textes/fr.json` ; données : `donnees/*.json` (étapes, conditions, montures, presse, carte…). Ne jamais modifier les pages `.html` à la main.
- `node outils/generer.mjs` écrit les pages ; `node outils/flous.mjs` refait les versions floues des images (effet « mise au point ») après `produire.mjs`.
- Images : `plan-images.json`, puis le pipeline de la bibliothèque (`produire.mjs`, `partage.mjs`).
- Audit : `node _audit/audit.mjs` (standard), `--complet` pour la version finale. Rapport dans `_audit/rapport/`.

## Nouveautés v2 à faire valider

- **Liste des communes** (`donnees/communes.json`) utilisée par « Votre commune est-elle sur la tournée ? » : communes des communautés de communes Cap Sizun – Pointe du Raz, Douarnenez Communauté et Haut Pays Bigouden, plus l'île de Sein. Construite d'après les statuts officiels, **à faire valider par Yoann** (communes ajoutées ou retirées). Une commune absente reçoit « autres secteurs possibles sur demande : appelez Yoann ».
- **« Pour qui ? »** (`donnees/pourqui.json`) : trois situations (pour moi, pour un proche, pour un établissement). Les textes reprennent les lieux et services du site actuel ; à relire par Yoann.
- **Rappel express** (bas de l'accueil) : nom et téléphone, simulé dans la maquette comme le formulaire de contact.
- **Formulaire de contact** : nouvelle question « Pour qui ? » (moi, un proche, un établissement), reprise dans le récapitulatif.
- L'accueil fait environ 13 écrans sur ordinateur (la tournée se déroule sur deux écrans et demi en restant à l'écran) : c'est voulu, chaque section a un rôle ; à alléger si le client préfère une page plus courte.

## Encore à obtenir du client (lot C)

- Le texte exact de quelques avis Google, avec le prénom et la date, pour une section « Ils en parlent » (rien n'est inventé en attendant).
- Des photos réelles d'une visite (avec accord des personnes) et de l'atelier, pour remplacer une partie des illustrations générées.

## À fournir par le client (marqué « à compléter » sur le site)

- **Mentions légales** : éditeur (Yoann Garnier, Héol Optic), SIRET, adresse du siège ou de l'atelier, numéro ADELI ou RPPS de l'opticien si souhaité, hébergeur (Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis, adresse à revérifier au moment de la mise en ligne).
- **Politique de confidentialité** : usage des données du formulaire de rendez-vous (rappel uniquement), durée de conservation, droits RGPD.
- **Assurances professionnelles**, si le client souhaite les afficher.
- **Crédits des illustrations générées** : 13 images créées avec Grok (fichiers `assets/images/grok/`). La mention « Illustration générée » est affichée sur chacune et doit rester sur le site final.

## Retiré ou remplacé faute d'information

| Élément | Page | Ce qui est affiché à la place |
|---|---|---|
| Exonération de TVA (citée sur une image du site actuel, sans explication) | — | Rien : à expliquer par le client (pour qui, dans quel cas) avant d'être repris |
| Nombre de fois des facilités de paiement | Le service | « on en parle au moment du devis » |
| Avis clients (widget Wix du site actuel, texte non lisible) | — | Rien : aucun avis n'est repris sans le texte exact et la source |
| Photo pour William Morris et les solaires reconditionnées | Les montures | Carte dessinée avec le soleil-œil (photo à fournir) |
| Date de création de Héol Optic | Qui suis-je ? | Non citée |
| Adresse de l'atelier (61 rue du 19 Mars 1962, Audierne, trouvée sur un annuaire, absente du site) | — | Non affichée : à confirmer par le client |

## Points à vérifier avec le client

- Le nom s'écrit **« Héol »** sur le logo, le camion et les flyers, **« Heol »** dans les textes du site actuel. La maquette suit le logo (Héol).
- Deux adresses e-mail sur le site actuel : `yoann@heoloptic.fr` (section contact, reprise ici) et `yoann@heolhoptic.fr` (pied de page, probablement une coquille).
- **Examen de vue à domicile** : la réglementation réserve l'examen de la réfraction (pour adapter une ordonnance) au local de l'opticien, sauf expérimentation en EHPAD. La maquette parle d'« essai de votre nouvelle correction », reprise du site actuel (« test de la nouvelle correction »), sans parler d'examen de vue. À confirmer avec Yoann.
- Les flyers indiquent « 6 j/7 » : la maquette dit « du lundi au samedi », comme le site.
- La carte du secteur est un schéma indicatif (contour Natural Earth). L'île de Sein y figure d'après l'article d'Ouest-France cité par le site.
- Le statut « Aujourd'hui, rendez-vous possibles jusqu'à 20 h » de la page Contact est calculé à l'heure de Paris d'après les horaires du site ; les jours fériés affichent « appelez pour connaître les disponibilités ». Congés et fermetures : à fournir pour les intégrer.

## À la mise en ligne définitive

À retirer : la consigne `noindex` (dans chaque page et dans `vercel.json`), le formulaire simulé (à brancher sur un vrai envoi) et la phrase « rien n'a été envoyé », les mentions « à compléter » du pied de page (remplacées par les vraies pages légales), la ligne « Maquette de présentation » du pied de page.
À garder : la mention « Illustration générée » sur les images créées avec Grok.

## Sources du contenu

Site actuel heoloptic.fr (textes, photos, logo), conditions commerciales et garanties de Héol Optic (PDF, mise à jour du 14 avril 2022), articles d'Ouest-France et du magazine d'Audierne, interview de France Bleu Breizh Izel, fiche Opticien Indépendant.
