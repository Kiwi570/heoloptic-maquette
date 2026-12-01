# Rapport d’audit

Projet : `heoloptic-maquette` · 01/12/2026 18:57:52 · 19 min · 6 page(s) · audit standard

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261201-173841-standard` · version ?v=2
- Échecs : **8**
- À regarder : **18**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (2), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (4), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✗ absent | sans objet d’ouverture : /contact, /le-service |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### textes qui se chevauchent (8)

- **textes qui se chevauchent** — `/` — ul.chiffres-liste > li.chiffre:nth-of-type(1) > p.chiffre-gros:nth-of-type(1) > span « 1 » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(1) > h3 « La 2e paire » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(1) > p.chiffre-gros:nth-of-type(1) « 1 € » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(1) > h3 « La 2e paire » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(2) > p.chiffre-gros:nth-of-type(1) « 0 € » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(2) > h3 « Le déplacement » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.chiffres-liste > li.chiffre:nth-of-type(3) > p.chiffre-gros:nth-of-type(1) > span « 2 » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(3) > h3 « Garantie casse » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(3) > p.chiffre-gros:nth-of-type(1) « 2 ans » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(3) > h3 « Garantie casse » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.chiffres-liste > li.chiffre:nth-of-type(4) > p.chiffre-gros:nth-of-type(1) > span « 3 » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(4) > h3 « Pour s’adapter » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(4) > p.chiffre-gros:nth-of-type(1) « 3 mois » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(4) > h3 « Pour s’adapter » _(768×1024 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — section#appel > div.conteneur.echelle-centre > h2.echelle-texte > span.echelle-l.echelle-sourire:nth-of-type(10) « ☺ » — avec div.conteneur.echelle-centre > p.actions.echelle-actions > a.bouton.bouton--tel > span « 06 61 53 30 74 » _(390×844 normal, 320×568 normal, 390×844 sansWebgl)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : objet d’ouverture absent (points 2 et 3) (2)

- **grille : objet d’ouverture absent (points 2 et 3)** — `/contact` — aucun élément data-iris-centre : l’intro et le voile s’ouvrent alors depuis le centre de l’écran, pas depuis l’objet de la page
- **grille : objet d’ouverture absent (points 2 et 3)** — `/le-service` — aucun élément data-iris-centre : l’intro et le voile s’ouvrent alors depuis le centre de l’écran, pas depuis l’objet de la page

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (5)

- **section sans visuel** — `/` — section#avantages « LES CONDITIONS Les bons comptes, en clair 1 € La 2 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#etapes « COMMENT ÇA MARCHE Quatre étapes, un seul opticien  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#rendez-vous « DEMANDE DE RENDEZ-VOUS Dites-nous l’essentiel Troi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/le-service` — section#conditions « GARANTIES ET CONDITIONS Tout est écrit, noir sur b » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/le-service` — section#faq « QUESTIONS FRÉQUENTES Vos questions, nos réponses L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### photo moyenne affichée en très grand (1)

- **photo moyenne affichée en très grand** — `/les-montures` — button.galerie-bouton > figure.media.galerie-media > picture > img « Un présentoir en bois avec trois paires de lunette » — montures-soleil (3/5, 53 % de l'écran) : une image notée 4 ou 5 à cette taille _(390×844 normal)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/le-service` — à 85 ms (différence 48 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/les-montures` — écran différent à la même position après rechargement (4.1 %), voir comparaisons/rechargement-les-montures-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/qui-suis-je` — écran différent à la même position après rechargement (6.8 %), voir comparaisons/rechargement-qui-suis-je-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /contact, /le-service, /les-montures, /qui-suis-je.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2734 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2723 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /le-service (1366×768) : 2737 ms depuis le premier octet
- Ouverture /les-montures (1366×768) : 2880 ms depuis le premier octet
- Ouverture /qui-suis-je (1366×768) : 2765 ms depuis le premier octet
- Ouverture / (390×844) : 2752 ms depuis le premier octet
- Ouverture /contact (390×844) : 2716 ms depuis le premier octet
- Ouverture /le-service (390×844) : 2740 ms depuis le premier octet
- Ouverture /les-montures (390×844) : 2897 ms depuis le premier octet
- Ouverture /qui-suis-je (390×844) : 2737 ms depuis le premier octet
- Bords de l’écran : 476 images d’intro, 19 de voile et 131 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-service : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 496, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /le-service 1366×768 (molette) : 0 % d'images lentes sur 385, tâche la plus longue 0 ms
- Fluidité /les-montures 1366×768 (molette) : 0 % d'images lentes sur 289, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1430, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1371, tâche la plus longue 0 ms
- Fluidité /le-service 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Fluidité /les-montures 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.40 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-service : 0.45 s de calcul au chargement (téléphone ralenti).
- Vitesse /les-montures : 0.37 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-suis-je : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
