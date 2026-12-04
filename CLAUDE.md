# Contexte pour Claude — Saison NE

Lu automatiquement par Claude Code au début de chaque session. Le tenir à jour quand une décision change.

## Le projet
- TIP 2026-2027 du **groupe 11 au CPNE** (Neuchâtel). Problématique : comment inciter les gens à manger des produits locaux de saison ?
- Site « Saison NE » : ce qui pousse en Suisse ce mois-ci, une recette de saison par semaine, où acheter local dans le canton de Neuchâtel.
- Base des saisons : calendrier de l'Union maraîchère suisse (gemuese.ch/fr/calendrier-des-saisons).
- Le site sera hébergé sur **GitHub Pages** (branche `main`, racine).

## Règles techniques
- HTML/CSS/JS simples, **pas de framework, pas d'étape de compilation** : `index.html` doit s'ouvrir par double-clic.
- Scripts classiques (pas de modules ES), chargés dans l'ordre de `index.html` : données d'abord, puis `js/outils.js` → `accueil.js` → `recette.js` → `calendrier.js` → `fiche.js` → `carte.js` → `menu.js` → `app.js`. Ils partagent la portée globale.
- Navigation : un seul menu des sections (`#menu`, js/menu.js). À 1100 px et plus il est fixe à gauche et le contenu est décalé de `--rail` ; en dessous, il devient un tiroir ouvert par le bouton « Menu » de la barre du haut. La section en cours est suivie par `suivreSections()` (app.js).
- Les données restent en `.js` (pas de CSV/JSON chargés par fetch, qui casseraient l'ouverture par double-clic).
- Police : Archivo (Google Fonts, axe de largeur 62–125), à garder. Couleurs (jetons dans `:root` de css/style.css) : vert sapin #1F3A2B (texte, structure), crème #FFFDF7 (fond), crème lin #F3ECDC (haut de page), lin #F4EEE1 (sections alternées), terre #7A5230 (accents, en petites touches), vert de saison #3B7232 (« récolté »), ocre #9A6B2E (« de garde », hachuré), betterave #9B2740 (erreurs). Pas de jaune vif en grand fond. Contraste AA vérifié pour chaque paire texte/fond.
- Style : sobre, pas d'ombres ni de dégradés décoratifs (sauf ombre légère de la fiche ouverte, hachures « de garde »), pas d'émojis, textes simples.
- Animations actives par défaut (beaucoup de PC Windows coupent les « effets d'animation », ce qui désactivait tout), mais seulement discrètes (≤ 250 ms, sans rebond ni cercle) : couleurs au survol, pastille des mois, fondus de la recette, du titre du mois et de la fiche, étape barrée. Bouton « Animations » en bas de page pour les couper (classe `calme` sur `<html>`).
- Forcer les couleurs claires (`color-scheme: light`) : en mode sombre, la fiche devenait illisible.
- Photos : `photos/<id>.jpg` + crédit (auteur, licence, url) dans `donnees/photos.js`. Sans photo, `js/dessins.js` dessine le produit en SVG.
- `outils/construire_artifact.py` assemble tout en une page pour l'aperçu Claude (artifact) ; inutile pour GitHub Pages.

## Ton et contenu
- Tout en français. Recettes au vouvoiement, quantités pour 2 personnes, petit budget.
- Public visé : jeunes adultes et étudiants de la région.
- Toujours citer les sources (gemuese.ch, sites des producteurs, Wikimedia pour les photos) — utile aussi pour le rapport en APA.

## À vérifier / en cours
- Site en ligne : https://xeliax9.github.io/saison-ne/ (dépôt public github.com/Xeliax9/saison-ne). `docs/` (documents de cours) est exclu du dépôt.
- Photos (27.11.2026) : les 83 photos importées (560 px, vieilles photos d'amateur) sont jugées **trop mauvaises** par le groupe. À refaire :
  - 2 à 3 photos par produit (**minimum 2**, qui défilent dans la fiche), de Wikimedia Commons, en privilégiant les catégories « Quality images », « Featured pictures » et « Valued images ». L'original doit faire 2000 px ou plus ; on télécharge la miniature de 1600 px, en paysage, au style photo de marché ou de cuisine, appétissante et nette.
  - Fichiers : `photos/<id>.jpg` (principale, crédit dans `donnees/photos.js`), `photos/<id>-2.jpg`, `-3.jpg` (crédits dans `donnees/galerie.js`, objet `GALERIE`), `photos/petites/<id>.jpg` (240 px pour les pastilles, puis mettre `VIGNETTES = true` dans galerie.js). Champ facultatif `cadrage` (object-position CSS) si le produit n'est pas centré.
  - Le code de la galerie (flèches, points, glisser au doigt, crédit qui suit la photo) et le bandeau 3:2 sont déjà en place.
  - Un premier essai a filtré les candidats (≥ 2000 px, licence libre) pour les 83 produits mais le tri visuel n'a pas été fait. Les fichiers étaient dans un dossier temporaire, à refaire si perdus.
- Saisons des **fruits** indicatives : à vérifier avec le tableau SSN/WWF.
- Deux écarts relevés avec gemuese.ch : courge et pois mange-tout.
- Horaires des lieux de vente relevés le 6.11.2026 : à confirmer, notamment après la visite chez le maraîcher (pas encore faite fin novembre).

## Façon de travailler
- Une demande précise à la fois ; vérifier le site (ordinateur + téléphone, ouverture d'une fiche, console sans erreur) avant de dire que c'est fini.
- Un commit par changement, message clair en français.
