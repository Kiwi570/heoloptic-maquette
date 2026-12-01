# Rapport d’audit

Projet : `heoloptic-maquette` · 01/12/2026 17:36:43 · 17 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/le-service,/les-montures,/qui-suis-je,/contact,/404

## Résumé

- Statut : **49 échec(s)**
- Passe : `20261201-161932-rapide-cible` · version ?v=1
- Échecs : **49**
- À regarder : **37**
- Non lancé : **2**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (36), films d’ouverture (9), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (16), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (2), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (11), souris immobile (4), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### contraste insuffisant (16)

- **contraste insuffisant** — `/` — ol.etapes-liste.fx-fini > li.etape:nth-of-type(1) > span.etape-n > b « 01 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — ol.etapes-liste.fx-fini > li.etape:nth-of-type(2) > span.etape-n > b « 02 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — ol.etapes-liste.fx-fini > li.etape:nth-of-type(3) > span.etape-n > b « 03 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — ol.etapes-liste.fx-fini > li.etape:nth-of-type(4) > span.etape-n > b « 04 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — section#yoann > div.conteneur.yoann-grille > div:nth-of-type(2) > p.surtitre:nth-of-type(1) « QUI SUIS-JE ? » — 4.46:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — ol.etapes-liste > li.etape:nth-of-type(1) > span.etape-n > b « 01 » — 1.00:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — ol.etapes-liste > li.etape:nth-of-type(2) > span.etape-n > b « 02 » — 1.00:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — ol.etapes-liste > li.etape:nth-of-type(3) > span.etape-n > b « 03 » — 1.00:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — ol.etapes-liste > li.etape:nth-of-type(4) > span.etape-n > b « 04 » — 1.00:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/contact` — section#secteur > div.conteneur.secteur-grille > div > p.surtitre:nth-of-type(1) « SECTEUR ET HORAIRES » — 4.46:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-service` — li#etape-1 > div.deroule-texte:nth-of-type(1) > span.etape-n > b « 01 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-service` — li#etape-2 > div.deroule-texte > span.etape-n > b « 02 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-service` — li#etape-3 > div.deroule-texte > span.etape-n > b « 03 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-service` — li#etape-4 > div.deroule-texte > span.etape-n > b « 04 » — 1.00:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-service` — section#lieux > div.conteneur > p.surtitre « LES LIEUX » — 4.46:1 (minimum 4.5:1) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/qui-suis-je` — section#parcours > div.conteneur.parcours-grille > div > p.surtitre « LE PARCOURS » — 4.46:1 (minimum 4.5:1) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (4)

- **textes qui se chevauchent** — `/` — svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(1) > text — avec svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(4) > text _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **textes qui se chevauchent** — `/` — svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(1) > text — avec svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(5) > text _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **textes qui se chevauchent** — `/contact` — svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(1) > text — avec svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(4) > text _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs)_
- **textes qui se chevauchent** — `/contact` — svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(1) > text — avec svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(5) > text _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### photo faible affichée en grand (4)

- **photo faible affichée en grand** — `/` — li.rangee-carte:nth-of-type(2) > figure.media.rangee-media > picture > img « Une monture rouge Armor Lux, fabriquée en France,  » — montures-armor-lux (3/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — li.rangee-carte:nth-of-type(3) > figure.media.rangee-media > picture > img « Deux montures posées sur des filets de pêche, avec » — montures-filets (3/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — li.rangee-carte:nth-of-type(4) > figure.media.rangee-media > picture > img « Un masque de plongée à la vue posé sur les rochers » — montures-sport (3/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — li.rangee-carte:nth-of-type(5) > figure.media.rangee-media > picture > img « Deux peluches qui portent des lunettes d'enfant, u » — montures-enfants (3/5, faible, 36 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### élément recouvert (13)

- **élément recouvert** — `/` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(1) — par div.conteneur.zone-grille > figure.carte > svg.carte-svg > rect.carte-mer _(1366×768 normal)_
- **élément recouvert** — `/` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(2) — par div.conteneur.zone-grille > figure.carte > svg.carte-svg > path.carte-terre:nth-of-type(1) _(1366×768 normal)_
- **élément recouvert** — `/` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(3) — par div.conteneur.zone-grille > figure.carte > svg.carte-svg > path.carte-terre:nth-of-type(1) _(1366×768 normal)_
- **élément recouvert** — `/` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(4) — par div.conteneur.zone-grille > figure.carte > svg.carte-svg > rect.carte-mer _(1366×768 normal)_
- **élément recouvert** — `/` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(5) — par div.conteneur.zone-grille > figure.carte > svg.carte-svg > rect.carte-mer _(1366×768 normal)_
- **élément recouvert** — `/` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(6) — par div.conteneur.zone-grille > figure.carte > svg.carte-svg > rect.carte-mer _(1366×768 normal, 390×844 normal)_
- **élément recouvert** — `/contact` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(6) — par div.conteneur.secteur-grille > figure.carte > svg.carte-svg > rect.carte-mer _(390×844 normal, 1366×768 normal)_
- **élément recouvert** — `/contact` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(1) — par div.conteneur.secteur-grille > figure.carte > svg.carte-svg > rect.carte-mer _(1366×768 normal)_
- **élément recouvert** — `/contact` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(2) — par div.conteneur.secteur-grille > figure.carte > svg.carte-svg > path.carte-terre:nth-of-type(1) _(1366×768 normal)_
- **élément recouvert** — `/contact` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(3) — par div.conteneur.secteur-grille > figure.carte > svg.carte-svg > path.carte-terre:nth-of-type(1) _(1366×768 normal)_
- **élément recouvert** — `/contact` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(4) — par div.conteneur.secteur-grille > figure.carte > svg.carte-svg > rect.carte-mer _(1366×768 normal)_
- **élément recouvert** — `/contact` — figure.carte > svg.carte-svg > g.carte-villes:nth-of-type(1) > g.carte-ville:nth-of-type(5) — par div.conteneur.secteur-grille > figure.carte > svg.carte-svg > rect.carte-mer _(1366×768 normal)_
- **élément recouvert** — `/les-montures` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(2) > p.hero-info:nth-of-type(4) « Déplacement et devis gratuits » — par section#debut > div.ouv-badge.ouv-badge--verre:nth-of-type(3) > svg.soleil.ouv-badge-svg _(1366×768 normal)_

### accessibilité (axe) : color-contrast (4)

- **accessibilité (axe) : color-contrast** — `/` — .yoann-grille > div:nth-child(2) > .surtitre — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/contact` — .secteur-grille > div > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/le-service` — #lieux > .conteneur > .surtitre — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal, 390×844 normal)_
- **accessibilité (axe) : color-contrast** — `/qui-suis-je` — .parcours-grille > div > .surtitre — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### contraste sur image (6)

- **contraste sur image** — `/404` — div.conteneur.ouv-plein-texte:nth-of-type(1) > h1.titre.ouv-titre > span.hl:nth-of-type(2) > em.hero-ligne « n'est pas très nette » — 1.93:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(390×844 normal)_
- **contraste sur image** — `/le-service` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « LE SERVICE » — 4.31:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/le-service` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « LE SERVICE » — 3.08:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/les-montures` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « LES MONTURES » — 2.76:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/les-montures` — div.conteneur.ouv-plein-texte:nth-of-type(2) > h1.titre.ouv-titre > span.hl:nth-of-type(2) > em.hero-ligne « dans la mallette » — 2.28:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_
- **contraste sur image** — `/les-montures` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(2) > p.ouv-p.masque-ecran-tres-bas:nth-of-type(2) « Classiques, vintage, originales, éco-responsables  » — 3.25:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(1) > p.statut:nth-of-type(3) « Aujourd'hui, rendez-vous possibles jusqu'à 20 h » _(844×390 normal)_
- **premier écran : information clé hors de l’écran** — `/qui-suis-je` — section#debut > div.conteneur.ouv-portrait-grille > div.ouv-portrait-texte:nth-of-type(1) > p.hero-info:nth-of-type(4) « 06 61 53 30 74 · du lundi au samedi, 9 h – 20 h » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### grille : objet d’ouverture hors du premier écran (1)

- **grille : objet d’ouverture hors du premier écran** — `/` — 156 × 33 px visibles : l’intro et le voile s’ouvrent depuis le centre de l’écran à cette taille _(390×844)_

### texte de contenu sous 13 px (ordinateur) (12)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#lieux > div.conteneur.lieux-grille > figure.media.lieux-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/contact` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — li#etape-3 > figure.media.deroule-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — li#etape-4 > figure.media.deroule-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — ul.cartes-3.fx-fini > li.carte-lieu:nth-of-type(1) > figure.media.carte-lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — ul.cartes-3.fx-fini > li.carte-lieu:nth-of-type(2) > figure.media.carte-lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — ul.cartes-3.fx-fini > li.carte-lieu:nth-of-type(3) > figure.media.carte-lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — li#lunettes > figure.media.service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — li#lentilles > figure.media.service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-service` — li#basse-vision > figure.media.service-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (2)

- **section sans visuel** — `/` — section#avantages « LES CONDITIONS Les bons comptes, en clair 1 € La 2 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/le-service` — section#faq « QUESTIONS FRÉQUENTES Vos questions, nos réponses L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### typographie française (8)

- **typographie française** — `/` — div.conteneur.yoann-grille > div:nth-of-type(2) > blockquote.citation > p « « Un vrai service de proximité. » » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/` — div.conteneur.pied-grille:nth-of-type(2) > div:nth-of-type(1) > p:nth-of-type(3) > span.pied-libelle:nth-of-type(1) « E-mail : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/404` — div.conteneur.pied-grille:nth-of-type(2) > div:nth-of-type(1) > p:nth-of-type(3) > span.pied-libelle:nth-of-type(1) « E-mail : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/contact` — div.conteneur.pied-grille:nth-of-type(2) > div:nth-of-type(1) > p:nth-of-type(3) > span.pied-libelle:nth-of-type(1) « E-mail : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/le-service` — div.conteneur.pied-grille:nth-of-type(2) > div:nth-of-type(1) > p:nth-of-type(3) > span.pied-libelle:nth-of-type(1) « E-mail : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/les-montures` — div.conteneur.pied-grille:nth-of-type(2) > div:nth-of-type(1) > p:nth-of-type(3) > span.pied-libelle:nth-of-type(1) « E-mail : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_
- **typographie française** — `/qui-suis-je` — div.conteneur.heol-grille > div:nth-of-type(2) > blockquote.citation.citation--claire > p « « Un vrai service de proximité. » » — espace insécable manquante avant ou après « « » » _(1366×768 normal)_
- **typographie française** — `/qui-suis-je` — div.conteneur.pied-grille:nth-of-type(2) > div:nth-of-type(1) > p:nth-of-type(3) > span.pied-libelle:nth-of-type(1) « E-mail : » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### retour avant : changement brusque (3)

- **retour avant : changement brusque** — `/le-service` — à 89 ms (différence 49 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/le-service` — à 122 ms (différence 37 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/le-service` — à 70 ms (différence 57 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 66 ms (différence 45 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (3)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/les-montures` — écran différent à la même position après rechargement (5.0 %), voir comparaisons/rechargement-les-montures-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/qui-suis-je` — écran différent à la même position après rechargement (6.5 %), voir comparaisons/rechargement-qui-suis-je-*.png _(1366×768)_

### effet qui ne bouge pas au défilement (2)

- **effet qui ne bouge pas au défilement** — `/` — path — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_
- **effet qui ne bouge pas au défilement** — `/contact` — path — trace : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(1366×768 normal, 390×844 normal)_

## Non lancé

- **film de l'ouverture /contact 1366×768** : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page (3 tentatives)
- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 3 étape(s) notée(s), 32 min de travail pour 70 min de budget, 17 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /le-service, /les-montures, /qui-suis-je.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2762 ms depuis le premier octet
- Ouverture /le-service (1366×768) : 2777 ms depuis le premier octet
- Ouverture /les-montures (1366×768) : 2895 ms depuis le premier octet
- Ouverture /qui-suis-je (1366×768) : 2758 ms depuis le premier octet
- Ouverture / (390×844) : 2793 ms depuis le premier octet
- Ouverture /contact (390×844) : 2755 ms depuis le premier octet
- Ouverture /le-service (390×844) : 2760 ms depuis le premier octet
- Ouverture /les-montures (390×844) : 2909 ms depuis le premier octet
- film de l'ouverture /les-montures 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /qui-suis-je (390×844) : 2753 ms depuis le premier octet
- Bords de l’écran : 367 images d’intro, 20 de voile et 112 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /le-service : aucune section épinglée ou plein écran.
- Tient dans l'écran /qui-suis-je : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 383, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 187, tâche la plus longue 0 ms
- Fluidité /le-service 1366×768 (molette) : 0 % d'images lentes sur 391, tâche la plus longue 0 ms
- Fluidité /les-montures 1366×768 (molette) : 0 % d'images lentes sur 281, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 1366×768 (molette) : 0 % d'images lentes sur 230, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1428, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- Fluidité /le-service 390×844 (doigt) : 0 % d'images lentes sur 1338, tâche la plus longue 0 ms
- Fluidité /les-montures 390×844 (doigt) : 0 % d'images lentes sur 1343, tâche la plus longue 0 ms
- Fluidité /qui-suis-je 390×844 (doigt) : 0 % d'images lentes sur 1348, tâche la plus longue 0 ms
- Vitesse / : 0.56 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-service : 0.54 s de calcul au chargement (téléphone ralenti).
- Vitesse /les-montures : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /qui-suis-je : 0.39 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,films
```
