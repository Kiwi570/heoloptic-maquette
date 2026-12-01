# Rapport d’audit

Projet : `heoloptic-maquette` · 01/12/2026 20:12:03 · 23 min · 6 page(s) · audit complet

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261201-184916-complet` · version ?v=2
- Échecs : **0**
- À regarder : **17**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (8), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (14), souris immobile (4), vitesse (5), captures (1)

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
| 20261201-180329-standard-cible-partiel | standard | /,/contact,/le-service,/les-montures | fichiers, grille, mesures, films, parcours, ecran, mouvement | 8 | 18 | 0 | échecs |
| 20261201-181639-standard-cible-partiel | standard | /,/les-montures | fichiers, mesures | 0 | 2 | 0 | complet |
| 20261201-182046-standard-cible-partiel | standard | /qui-suis-je | fichiers, mesures | 0 | 0 | 0 | complet |
| **20261201-184916-complet** (celle-ci) | complet | toutes | toutes | 0 | 17 | 1 | complet |

## Échecs

Aucun.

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

- **section sans visuel** — `/` — section#etapes « COMMENT ÇA MARCHE Quatre étapes, un seul opticien  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/` — section#avantages « LES CONDITIONS Les bons comptes, en clair 1 € La 2 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#rendez-vous « DEMANDE DE RENDEZ-VOUS Dites-nous l’essentiel Troi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-service` — section#conditions « GARANTIES ET CONDITIONS Tout est écrit, noir sur b » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-service` — section#faq « QUESTIONS FRÉQUENTES Vos questions, nos réponses L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/le-service` — à 67 ms (différence 48 %) (films/retour-avant-390.png) _(390×844 retour avant)_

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
- Journal v2 : 5 étape(s) notée(s), 134 min de travail pour 165 min de budget, 1 min d’attente de l’utilisateur.
- Journal : « aperçu, audit standard et corrections » 40 min pour 25 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2725 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2723 ms depuis le premier octet
- Ouverture /le-service (1366×768) : 2691 ms depuis le premier octet
- Ouverture /les-montures (1366×768) : 2894 ms depuis le premier octet
- Ouverture /qui-suis-je (1366×768) : 2743 ms depuis le premier octet
- Ouverture / (390×844) : 2720 ms depuis le premier octet
- Ouverture /contact (390×844) : 2680 ms depuis le premier octet
- Ouverture /le-service (390×844) : 2736 ms depuis le premier octet
- Ouverture /les-montures (390×844) : 2900 ms depuis le premier octet
- Ouverture /qui-suis-je (390×844) : 2690 ms depuis le premier octet
- Bords de l’écran : 497 images d’intro, 22 de voile et 133 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-service : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 472, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 180, tâche la plus longue 0 ms
- Fluidité /le-service 1366×768 (molette) : 0 % d'images lentes sur 381, tâche la plus longue 0 ms
- Fluidité /les-montures 1366×768 (molette) : 0 % d'images lentes sur 268, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1407, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /le-service 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- Fluidité /les-montures 390×844 (doigt) : 0 % d'images lentes sur 1340, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 390×844 (doigt) : 0 % d'images lentes sur 1339, tâche la plus longue 0 ms
- Vitesse / : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.28 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-service : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /les-montures : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-suis-je : 0.29 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
