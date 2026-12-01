# Rapport d’audit

Projet : `heoloptic-maquette` · 01/12/2026 17:41:22 · 3 min · 6 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/le-service,/les-montures,/qui-suis-je,/contact,/404 (étapes : fichiers, mesures, films)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261201-163804-rapide-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (36), films d’ouverture (10), films de transition (10)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-161932-rapide-cible | rapide | /,/le-service,/les-montures,/qui-suis-je,/contact,/404 | toutes | 49 | 37 | 2 | échecs |
| **20261201-163804-rapide-cible-partiel** (celle-ci) | rapide | /,/le-service,/les-montures,/qui-suis-je,/contact,/404 | fichiers, mesures, films | 2 | 5 | 0 | échecs |

## Échecs

### contraste sur image (2)

- **contraste sur image** — `/le-service` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « LE SERVICE » — 4.47:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/les-montures` — section#debut > div.conteneur.ouv-plein-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « LES MONTURES » — 4.20:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (2)

- **section sans visuel** — `/` — section#avantages « LES CONDITIONS Les bons comptes, en clair 1 € La 2 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/le-service` — section#faq « QUESTIONS FRÉQUENTES Vos questions, nos réponses L » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 80 ms (différence 38 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/le-service` — à 67 ms (différence 49 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 3 étape(s) notée(s), 32 min de travail pour 70 min de budget, 17 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /contact, /le-service, /les-montures, /qui-suis-je.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2772 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2731 ms depuis le premier octet
- Ouverture /le-service (1366×768) : 2741 ms depuis le premier octet
- Ouverture /les-montures (1366×768) : 2906 ms depuis le premier octet
- Ouverture /qui-suis-je (1366×768) : 2742 ms depuis le premier octet
- Ouverture / (390×844) : 2736 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /contact (390×844) : 2717 ms depuis le premier octet
- film de l'ouverture /contact 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /le-service (390×844) : 2768 ms depuis le premier octet
- film de l'ouverture /le-service 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /les-montures (390×844) : 2911 ms depuis le premier octet
- Ouverture /qui-suis-je (390×844) : 2720 ms depuis le premier octet

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/le-service,/les-montures --seulement=fichiers,mesures
```
