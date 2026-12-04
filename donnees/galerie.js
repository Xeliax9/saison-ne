/* Photos supplémentaires des produits (galerie de la fiche), Wikimedia Commons.
   photos/<id>-2.jpg et photos/<id>-3.jpg ; la photo principale et son crédit sont dans photos.js.
   Format : "carotte": [ { fichier: "carotte-2.jpg", auteur: "…", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:…", cadrage: "50% 60%" } ],
   (cadrage = facultatif, position CSS du produit dans la photo).
   VIGNETTES = true quand photos/petites/<id>.jpg existe pour tous les produits (pastilles légères).
   Refaire une vignette (240 px, carrée) avec ffmpeg, depuis le dossier photos :
   ffmpeg -i carotte.jpg -vf "scale=240:240:force_original_aspect_ratio=increase,crop=240:240" -q:v 4 petites/carotte.jpg */
const GALERIE = {};
const VIGNETTES = true;
