/* Photos supplémentaires des produits (galerie de la fiche), Wikimedia Commons.
   photos/<id>-2.jpg et photos/<id>-3.jpg ; la photo principale et son crédit sont dans photos.js.
   Format : "carotte": [ { fichier: "carotte-2.jpg", auteur: "…", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:…", cadrage: "50% 60%" } ],
   (cadrage = facultatif, position CSS du produit dans la photo).
   VIGNETTES = true quand photos/petites/<id>.jpg existe pour tous les produits (pastilles légères). */
const GALERIE = {
  "ail": [
    { fichier: "ail-2.jpg", auteur: "Matthew Pilachowski matthewpilachowski", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Garlic_Bulbs_(Unsplash).jpg" },
    { fichier: "ail-3.jpg", auteur: "Kritzolina", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Food_Market_in_Bizerte_01.jpg" }
  ],
  "artichaut": [
    { fichier: "artichaut-2.jpg", auteur: "Hans Hillewaert", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Valencia_market_-_artichokes.jpg" },
    { fichier: "artichaut-3.jpg", auteur: "JLPC", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Pleubian_22_Artichauts_2010.jpg" }
  ],
  "asperge-blanche": [
    { fichier: "asperge-blanche-2.jpg", auteur: "Marianne Casamance", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Coustellet_-asperges.jpg" },
    { fichier: "asperge-blanche-3.jpg", auteur: "Marianne Casamance", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Asperges_blanches_March%C3%A9_de_Velleron_f%C3%A9vrier_2016.JPG" }
  ],
  "asperge-verte": [
    { fichier: "asperge-verte-2.jpg", auteur: "Emőke Dénes", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Asparagales_-_Asparagus_officinalis_-_1.jpg" },
    { fichier: "asperge-verte-3.jpg", auteur: "Bill Boaden", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Asparagus_growing_near_Sevenscore_-_geograph.org.uk_-_3092576.jpg" }
  ],
  "aubergine": [
    { fichier: "aubergine-2.jpg", auteur: "Koamivict", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Aubergine_fruit_et_plante_01.jpg" },
    { fichier: "aubergine-3.jpg", auteur: "Joydeep", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Solanum_melongena_24_08_2012_(1).JPG" }
  ],
  "batavia": [
    { fichier: "batavia-2.jpg", auteur: "CNEcija12345", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Vegetables_freshly_harvested_CNE_08.jpg" },
    { fichier: "batavia-3.jpg", auteur: "Juan Emilio Prades Bel", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Lechuga_Batavia_Roja_o_de_borde_rojo.jpg" }
  ],
  "betterave-rouge": [
    { fichier: "betterave-rouge-2.jpg", auteur: "Ella Olsson from Stockholm, Sweden", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Beets_at_farmers_market_(43110759774).jpg" },
    { fichier: "betterave-rouge-3.jpg", auteur: "Blossom Ozurumba", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Nigerian_Beetroot.jpg" }
  ],
  "brocoli": [
    { fichier: "brocoli-2.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brokkoli_Feld_mit_Erntegasse-Josef_Schlaghecken.jpg" },
    { fichier: "brocoli-3.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brokkoli_Feld-Josef-_Schlaghecken.jpg" }
  ],
  "carotte": [
    { fichier: "carotte-2.jpg", auteur: "domdomegg", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Carrots_at_Ljubljana_Central_Market.JPG" },
    { fichier: "carotte-3.jpg", auteur: "Tomascastelazo", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Carrots_in_market.jpg" }
  ],
  "chicoree": [
    { fichier: "chicoree-2.jpg", auteur: "Atilin", licence: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Chicoree_frisee.jpg" }
  ],
  "cicorino-rosso": [
    { fichier: "cicorino-rosso-2.jpg", auteur: "Simon Mannweiler", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Rote_Bete_%26_Radicchio_(2024-07-07)_01.jpg" },
    { fichier: "cicorino-rosso-3.jpg", auteur: "Kritzolina", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Market_at_Hildegardplatz_in_Kempten_05.jpg" }
  ],
  "fenouil": [
    { fichier: "fenouil-2.jpg", auteur: "Jeffery Martin", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Stack_of_fennel.jpg" },
    { fichier: "fenouil-3.jpg", auteur: "Daderot", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Fennel_bulbs_-_Wellington,_New_Zealand.jpg" }
  ],
  "haricots": [
    { fichier: "haricots-2.jpg", auteur: "UWIMPUHWE Va", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Green_beans_farm.jpg" },
    { fichier: "haricots-3.jpg", auteur: "Ivykas", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Heaped_green_beans_and_carrots.jpg" }
  ],
  "iceberg": [
    { fichier: "iceberg-2.jpg", auteur: "Tarunpant", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Organically_grown_iceberg_lettuce_from_Gurgaon,_Haryana,_India.jpg" }
  ],
  "mais-doux": [
    { fichier: "mais-doux-2.jpg", auteur: "Nutrition, Food Safety & Health", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Corn_on_the_cob_(sweet_corn).jpg" }
  ],
  "pain-de-sucre": [
    { fichier: "pain-de-sucre-2.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Zuckerhut_(Cichorium_intybus_var._foliosum)_unter_Schutznetz-1-Josef_Schlaghecken.jpg" }
  ],
};
const VIGNETTES = false;
