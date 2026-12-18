# Contexte pour Claude — Saison NE

Lu automatiquement par Claude Code au début de chaque session. Le tenir à jour quand une décision change.

## Le projet
- TIP 2026-2027 du **groupe 11 au CPNE** (Neuchâtel). Problématique : comment inciter les gens à manger des produits locaux de saison ?
- Site « Saison NE » : ce qui pousse en Suisse ce mois-ci, une recette de saison par semaine, où acheter local dans le canton de Neuchâtel.
- Base des saisons : calendrier de l'Union maraîchère suisse (gemuese.ch/fr/calendrier-des-saisons).
- Le site sera hébergé sur **GitHub Pages** (branche `main`, racine).

## Règles techniques
- HTML/CSS/JS simples, **pas de framework, pas d'étape de compilation** : `index.html` doit s'ouvrir par double-clic.
- Scripts classiques (pas de modules ES), chargés dans l'ordre de `index.html` : données d'abord, puis `js/dessins.js` → `js/outils.js` → `accueil.js` → `recette.js` → `calendrier.js` → `fiche.js` → `carte.js` → `menu.js` → `app.js`. Ils partagent la portée globale.
- Chargement : police Archivo limitée aux graisses/largeurs utiles (`wdth 70..125`, `wght 400..900`, sans italique), calendrier et carte/lieux construits en différé (`preparerBas()` dans `js/app.js`) avec saut exact sur `#section`, vignettes 240 px en `loading="lazy"` (`photos/petites/<id>.jpg`, `VIGNETTES = true`).
- Navigation : un seul menu des sections (`#menu`, js/menu.js). À 1100 px et plus il est fixe à gauche et le contenu est décalé de `--rail` ; en dessous, il devient un tiroir ouvert par le bouton « Menu » de la barre du haut. La section en cours est suivie par `suivreSections()` (app.js).
- Les données restent en `.js` (pas de CSV/JSON chargés par fetch, qui casseraient l'ouverture par double-clic).
- Police : Archivo (Google Fonts, axe de largeur 70–125, graisses 400–900), à garder. Couleurs (jetons dans `:root` de css/style.css) : vert forêt #163C2B (texte, structure), blanc chaud #FFFEFA (fond), vert tendre lumineux #E3F1DB (haut de page et barre du haut), vert pâle #F3F7F0 (sections alternées), terracotta #C24625 (accents), vert potager #277D3B (« frais »), ambre doré #D4821A (« de garde », hachuré), framboise #B8253E (erreurs). Contraste WCAG AA vérifié (≥ 5:1) pour chaque paire texte/fond.
- Style : sobre et frais, légendes unifiées (`.legende`, mêmes pastilles en haut de page et dans le calendrier), en-têtes de section alignés à gauche (`.block-head` en une colonne), pas d'ombres ni de dégradés décoratifs (sauf ombre légère de la fiche ouverte, hachures « de garde »), pas d'émojis, textes simples.
- Recettes : colonne quantités large (`minmax(108px, auto)`), conversion auto `≥ 1000 g → kg` et `≥ 10 dl → l`, étapes cochables en cliquant sur toute la ligne (pastille numérotée incluse dans `<button class="step">`).
- Animations actives par défaut (beaucoup de PC Windows coupent les « effets d'animation », ce qui désactivait tout), mais seulement discrètes (≤ 250 ms, sans rebond ni cercle) : couleurs au survol, pastille des mois, fondus de la recette, du titre du mois et de la fiche, étape barrée. Bouton « Animations » en bas de page pour les couper (classe `calme` sur `<html>`).
- Forcer les couleurs claires (`color-scheme: light`) : en mode sombre, la fiche devenait illisible.
- Lieux de vente : carte seule, centrée (≤ 1100 px, carte + note ≤ 70 vh), non collante, au-dessus d'une liste en grille de 1/2/3 colonnes (≤ 700 px / ≥ 701 px / ≥ 1000 px). Un clic sur un point ou sur une ligne ouvre le panneau « lieu choisi » (`#lieu-choisi`, juste sous la carte : détail complet, bouton Fermer, focus sur son titre, `scrollIntoView` si besoin) ; plus d'accordéon dans la liste (`aria-expanded` + `aria-controls` sur la ligne). Carte zoomable : vue de départ 900 × 600 (téléphone 900 × 675, `cadreCarte()`), molette centrée sur le pointeur (hors limites la page défile), boutons + / − / Recentrer (`.zoom-ctrl`), glisser (seuil 5 px) et pincement, zoom jusqu'à ×6 par modification du viewBox, tailles des points et textes pilotées par `--z` (`appliquerVue()`), zoom conservé au re-rendu. 8 lieux au départ puis « Voir les autres », source commune affichée une fois sous la liste (une source différente reste dans le panneau).
- Photos : `photos/<id>.jpg` (principale, crédit dans `donnees/photos.js`), `photos/<id>-2.jpg`, `-3.jpg` (crédits dans `donnees/galerie.js`), et `photos/petites/<id>.jpg` (vignette 240×240). Navigation clavier `←` / `→` dans la galerie de la fiche et retour du focus à la fermeture. Sans photo, `js/dessins.js` dessine le produit en SVG.
- `outils/construire_artifact.py` assemble tout en une page pour l'aperçu Claude (artifact) ; inutile pour GitHub Pages.

## Ton et contenu
- Tout en français. Recettes au vouvoiement, quantités pour 2 personnes (basculables à 4 personnes), petit budget.
- Public visé : jeunes adultes et étudiants de la région.
- Toujours citer les sources (gemuese.ch, sites des producteurs, Wikimedia pour les photos) — utile aussi pour le rapport en APA.

## À vérifier / en cours
- Site en ligne : https://xeliax9.github.io/saison-ne/ (dépôt public github.com/Xeliax9/saison-ne). `docs/` (documents de cours) est exclu du dépôt.
- Photos (4.12.2026) : **refonte terminée** pour les 83 produits (231 photos naturelles Wikimedia Commons, 2 à 3 par produit, max 1200 px paysage, JPEG progressif qualité 78 sans métadonnées (≈ 200 Ko par photo), crédits complets dans `donnees/photos.js` et `donnees/galerie.js` + 83 vignettes 240 px dans `photos/petites/` avec `VIGNETTES = true`).
- Saisons des **fruits** indicatives : à vérifier avec le tableau SSN/WWF.
- Deux écarts relevés avec gemuese.ch : courge et pois mange-tout.
- Horaires des lieux de vente relevés les 6.11 et 4.12.2026 : à confirmer, notamment après la visite chez le maraîcher.

## Façon de travailler
- Une demande précise à la fois ; vérifier le site (ordinateur + téléphone, ouverture d'une fiche, console sans erreur) avant de dire que c'est fini.
- Un commit par changement, message clair en français.
