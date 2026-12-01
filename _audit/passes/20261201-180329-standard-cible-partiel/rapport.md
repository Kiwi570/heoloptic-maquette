# Rapport d’audit

Projet : `heoloptic-maquette` · 01/12/2026 19:13:32 · 10 min · 4 page(s) · audit standard ciblé sur /,/contact,/le-service,/les-montures (étapes : fichiers, grille, mesures, films, parcours, ecran, mouvement)

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261201-180329-standard-cible-partiel` · version ?v=2
- Échecs : **8**
- À regarder : **18**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (44), balayage (4), films d’ouverture (8), films de transition (8), intro accélérable et passable (7), menu (1), clavier (4), liens et boutons (4), liens profonds (16), liens vers la page en cours (4), changements de hauteur (4), tient dans l’écran (5), mouvement (8), effets du plan (14), souris immobile (3)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✓ présent | accueil |
| 2. L’intro devient la page | ✗ absent | sans objet d’ouverture : /contact, /le-service |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ⚠ à regarder | présent sur / ; absent sur /contact, /le-service, /les-montures, /qui-suis-je |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-173841-standard | standard | toutes | toutes | 8 | 18 | 1 | échecs |
| **20261201-180329-standard-cible-partiel** (celle-ci) | standard | /,/contact,/le-service,/les-montures | fichiers, grille, mesures, films, parcours, ecran, mouvement | 8 | 18 | 0 | échecs |

## Échecs

### textes qui se chevauchent (7)

- **textes qui se chevauchent** — `/` — ul.chiffres-liste > li.chiffre:nth-of-type(1) > p.chiffre-gros:nth-of-type(1) > span « 1 » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(1) > h3 « La 2e paire » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(1) > p.chiffre-gros:nth-of-type(1) « 1 € » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(1) > h3 « La 2e paire » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(2) > p.chiffre-gros:nth-of-type(1) « 0 € » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(2) > h3 « Le déplacement » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.chiffres-liste > li.chiffre:nth-of-type(3) > p.chiffre-gros:nth-of-type(1) > span « 2 » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(3) > h3 « Garantie casse » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(3) > p.chiffre-gros:nth-of-type(1) « 2 ans » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(3) > h3 « Garantie casse » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — ul.chiffres-liste > li.chiffre:nth-of-type(4) > p.chiffre-gros:nth-of-type(1) > span « 3 » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(4) > h3 « Pour s’adapter » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(4) > p.chiffre-gros:nth-of-type(1) « 3 mois » — avec div.conteneur > ul.chiffres-liste > li.chiffre:nth-of-type(4) > h3 « Pour s’adapter » _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### débordement horizontal (1)

- **débordement horizontal** — `/les-montures` — page large de 363 px — largeurs : 320, 360 px _(balayage 320–1920 normal)_

## À regarder

### grille : objet d’ouverture absent (points 2 et 3) (2)

- **grille : objet d’ouverture absent (points 2 et 3)** — `/contact` — aucun élément data-iris-centre : l’intro et le voile s’ouvrent alors depuis le centre de l’écran, pas depuis l’objet de la page
- **grille : objet d’ouverture absent (points 2 et 3)** — `/le-service` — aucun élément data-iris-centre : l’intro et le voile s’ouvrent alors depuis le centre de l’écran, pas depuis l’objet de la page

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (4)

- **grille : aucun titre ne fait l’événement (point 5)** — `/contact` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/le-service` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/les-montures` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"
- **grille : aucun titre ne fait l’événement (point 5)** — `/qui-suis-je` — absent de cette page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (5)

- **section sans visuel** — `/` — section#avantages « LES CONDITIONS Les bons comptes, en clair 1 € La 2 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#etapes « COMMENT ÇA MARCHE Quatre étapes, un seul opticien  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/contact` — section#rendez-vous « DEMANDE DE RENDEZ-VOUS Dites-nous l’essentiel Troi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/le-service` — section#conditions « GARANTIES ET CONDITIONS Tout est écrit, noir sur b » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/le-service` — section#faq « QUESTIONS FRÉQUENTES Vos questions, nos réponses L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 76 ms (différence 38 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/le-service` — à 79 ms (différence 48 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/le-service` — à 76 ms (différence 48 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/les-montures` — écran différent à la même position après rechargement (4.1 %), voir comparaisons/rechargement-les-montures-*.png _(1366×768)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=2
- Journal v2 : 5 étape(s) notée(s), 134 min de travail pour 165 min de budget, 1 min d’attente de l’utilisateur.
- Journal : « aperçu, audit standard et corrections » 40 min pour 25 prévues.
- Audit standard : étapes lourdes sur /, /contact, /le-service, /les-montures.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2804 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2706 ms depuis le premier octet
- Ouverture /le-service (1366×768) : 2725 ms depuis le premier octet
- Ouverture /les-montures (1366×768) : 2892 ms depuis le premier octet
- Ouverture / (390×844) : 2762 ms depuis le premier octet
- Ouverture /contact (390×844) : 2725 ms depuis le premier octet
- Ouverture /le-service (390×844) : 2771 ms depuis le premier octet
- Ouverture /les-montures (390×844) : 2898 ms depuis le premier octet
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-service : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/les-montures --seulement=fichiers,mesures
```
