/* Photos supplémentaires des produits (galerie de la fiche), Wikimedia Commons.
   photos/<id>-2.jpg et photos/<id>-3.jpg ; la photo principale et son crédit sont dans photos.js.
   Format : "carotte": [ { fichier: "carotte-2.jpg", auteur: "…", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:…", cadrage: "50% 60%" } ],
   (cadrage = facultatif, position CSS du produit dans la photo).
   VIGNETTES = true quand photos/petites/<id>.jpg existe pour tous les produits (pastilles légères). */
const GALERIE = {
  "abricot": [
    { fichier: "abricot-2.jpg", auteur: "jean-louis zimmermann", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Abricots_au_march%C3%A9_d%27Orange.jpg" },
    { fichier: "abricot-3.jpg", auteur: "Yves Jalabert", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Abricots_du_Barroux_au_march%C3%A9_de_Malauc%C3%A8ne.jpg" }
  ],
  "ail": [
    { fichier: "ail-2.jpg", auteur: "Matthew Pilachowski", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Garlic_Bulbs_(Unsplash).jpg" },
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
  "basilic": [
    { fichier: "basilic-2.jpg", auteur: "USDAgov", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:USDA_Farmers_Market_(20170526-AMS-LSC-0083).jpg" },
    { fichier: "basilic-3.jpg", auteur: "rajucreddy", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Verdant_Whispers_By_Raju_C_Reddy.jpg" }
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
  "celeri-branche": [
    { fichier: "celeri-branche-2.jpg", auteur: "Dinkum", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Au_march%C3%A9_-_c%C3%A9leri_en_branches.JPG" },
    { fichier: "celeri-branche-3.jpg", auteur: "Jeffery Martin", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Celery_bunches_stacked.jpg" }
  ],
  "celeri-rave": [
    { fichier: "celeri-rave-2.jpg", auteur: "Jamain", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Celeriac_J2.jpg" },
    { fichier: "celeri-rave-3.jpg", auteur: "DocteurCosmos", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:C%C3%A9leri-rave-fendu.jpg" }
  ],
  "cerise": [
    { fichier: "cerise-2.jpg", auteur: "Missvain", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Napa_Farmers_Market_-_June_2024_-_Sarah_Stierch_02.jpg" },
    { fichier: "cerise-3.jpg", auteur: "Joanbanjo", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Dues_cireres_a_Benimarfull.jpg" }
  ],
  "chataigne": [
    { fichier: "chataigne-2.jpg", auteur: "El Mono Español", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Variedades_de_casta%C3%B1a_francesas_(1).jpg" },
    { fichier: "chataigne-3.jpg", auteur: "El Mono Español", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Variedades_de_casta%C3%B1a_francesas_(2).jpg" }
  ],
  "chicoree": [
    { fichier: "chicoree-2.jpg", auteur: "Atilin", licence: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:Chicoree_frisee.jpg" }
  ],
  "chou-blanc": [
    { fichier: "chou-blanc-2.jpg", auteur: "Ariel Palmon", licence: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:%D7%9B%D7%A8%D7%95%D7%91.JPG" },
    { fichier: "chou-blanc-3.jpg", auteur: "E4024", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Kelem_or_beyaz_lahana.jpg" }
  ],
  "chou-chinois": [
    { fichier: "chou-chinois-2.jpg", auteur: "Judgefloro", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:6094Chicken_napa_cabbage_01.jpg" },
    { fichier: "chou-chinois-3.jpg", auteur: "Judgefloro", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:6094Chicken_napa_cabbage_02.jpg" }
  ],
  "chou-de-bruxelles": [
    { fichier: "chou-de-bruxelles-2.jpg", auteur: "Velvet", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Verlinghem_choux_de_bruxelles.JPG" },
    { fichier: "chou-de-bruxelles-3.jpg", auteur: "Xavier Caré", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Choux_de_Bruxelles_sur_plant.jpg" }
  ],
  "chou-fleur": [
    { fichier: "chou-fleur-2.jpg", auteur: "Sciencia58", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Blumenkohl_farbig_(Brassica_oleracea)_1.jpg" },
    { fichier: "chou-fleur-3.jpg", auteur: "DelwarHossain", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var_in_pabna,.jpg" }
  ],
  "chou-frise": [
    { fichier: "chou-frise-2.jpg", auteur: "Dinkum", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Au_march%C3%A9_-_chou_en_coupe.JPG" },
    { fichier: "chou-frise-3.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Wirsing_Guter_Bestand_im_Feld-Josef_Schlaghecken.jpg" }
  ],
  "chou-kale": [
    { fichier: "chou-kale-2.jpg", auteur: "Salicyna", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._sabellica_Scarlet_2023-04-21_3056.jpg" },
    { fichier: "chou-kale-3.jpg", auteur: "Salicyna", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._sabellica_Scarlet_2023-04-05_1919.jpg" }
  ],
  "chou-navet": [
    { fichier: "chou-navet-2.jpg", auteur: "Challiyan", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Shalgan.jpg" }
  ],
  "chou-rave": [
    { fichier: "chou-rave-2.jpg", auteur: "Σ64", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._gongylodes_01.jpg" },
    { fichier: "chou-rave-3.jpg", auteur: "Σ64", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Brassica_oleracea_var._gongylodes_02.jpg" }
  ],
  "chou-rouge": [
    { fichier: "chou-rouge-2.jpg", auteur: "Jamain", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Red_cabbage_J2.JPG" },
    { fichier: "chou-rouge-3.jpg", auteur: "cogdogblog", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:2013-365-219_New_Garden_Harvest_(9464324056).jpg" }
  ],
  "ciboulette": [
    { fichier: "ciboulette-2.jpg", auteur: "范皓程", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Allium_schoenoprasum%26Armoracia_rusticana.jpg" },
    { fichier: "ciboulette-3.jpg", auteur: "Martinus KE", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Schnittlauch_-_Oberopfingen_-_2026-05-19_-_939b.jpg" }
  ],
  "cicorino-rosso": [
    { fichier: "cicorino-rosso-2.jpg", auteur: "Simon Mannweiler", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Rote_Bete_%26_Radicchio_(2024-07-07)_01.jpg" },
    { fichier: "cicorino-rosso-3.jpg", auteur: "Kritzolina", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Market_at_Hildegardplatz_in_Kempten_05.jpg" }
  ],
  "coing": [
    { fichier: "coing-2.jpg", auteur: "SAplants", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Cydonia_oblonga_%27Portugal%27_5Dsr_2401.jpg" }
  ],
  "concombre": [
    { fichier: "concombre-2.jpg", auteur: "BorisAhonon", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:%C3%89tale_de_concombres_3.jpg" },
    { fichier: "concombre-3.jpg", auteur: "Kolforn", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:-2020-06-25_Two_harvested_Cucumbers_grown_in_Trimingham.JPG" }
  ],
  "coriandre": [
    { fichier: "coriandre-2.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Koriander_(Coriandrum_sativum)_Bl%C3%A4tter--_Josef_Schlaghecken.jpg" },
    { fichier: "coriandre-3.jpg", auteur: "Gilles Ayotte", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Coriandrum_sativum_15-p.bot-corian.sati-3.jpg" }
  ],
  "cotes-de-bettes": [
    { fichier: "cotes-de-bettes-2.jpg", auteur: "D. Brandsma", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:October_flair_(6304419532).jpg" },
    { fichier: "cotes-de-bettes-3.jpg", auteur: "mercedesfromtheeighties", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Chard_in_the_Victory_Garden.jpg" }
  ],
  "courge": [
    { fichier: "courge-2.jpg", auteur: "Tess Mattew", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2018.11.20_Two_Ribbed_Winter_Cucurbita_Squashes_Pumpkins_and_Lovage_Leaves_on_Gomel_Market.jpg" },
    { fichier: "courge-3.jpg", auteur: "PattayaPatrol", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:DFC_4374_Freshly_cut_kabocha_squash_revealing_its_vibrant_orange_flesh_and_seeds_ready_for_market_or_the_kitchen.jpg" }
  ],
  "courgette": [
    { fichier: "courgette-2.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Zucchini_Stiell%C3%A4nge_bei_Ernte-1-Josef_Schlaghecken.jpg" },
    { fichier: "courgette-3.jpg", auteur: "Diego Delso", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Calabac%C3%ADn,_M%C3%BAnich,_Alemania,_2013-03-30,_DD_01.JPG" }
  ],
  "cresson": [
    { fichier: "cresson-2.jpg", auteur: "Stefan.lefnaer", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Nasturtium_officinale_(s._str.)_sl102.jpg" },
    { fichier: "cresson-3.jpg", auteur: "Pangalau", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Jerudong_Market_13.jpg" }
  ],
  "echalote": [
    { fichier: "echalote-2.jpg", auteur: "Michael Gaylard", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Madeira_-_Funchal_-_Fruit_Market_SHallots_(53398159918).jpg" },
    { fichier: "echalote-3.jpg", auteur: "Tim Sackton", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Alliums,_2008.jpg" }
  ],
  "endive": [
    { fichier: "endive-2.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Zuckerhut_(Cichorium_intybus_var._foliosum)_unter_Schutznetz-1-Josef_Schlaghecken.jpg" }
  ],
  "epinards": [
    { fichier: "epinards-2.jpg", auteur: "Judgefloro", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:0251jfPanoramics_Pulilan_Fields_Plants_Philippinesfvf_30.JPG" },
    { fichier: "epinards-3.jpg", auteur: "Judgefloro", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:0251jfPanoramics_Pulilan_Fields_Plants_Philippinesfvf_31.JPG" }
  ],
  "fenouil": [
    { fichier: "fenouil-2.jpg", auteur: "Jeffery Martin", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Stack_of_fennel.jpg" },
    { fichier: "fenouil-3.jpg", auteur: "Daderot", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Fennel_bulbs_-_Wellington,_New_Zealand.jpg" }
  ],
  "feuille-de-chene": [
    { fichier: "feuille-de-chene-2.jpg", auteur: "Jamain", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Green_Oak_Leaf_lettuce_J1.jpg" }
  ],
  "fraise": [
    { fichier: "fraise-2.jpg", auteur: "Nielsoncaetanosalmeron", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Strawberries_at_a_local_farmers%27_market.jpg" },
    { fichier: "fraise-3.jpg", auteur: "Renhour48", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Fraises_sur_le_march%C3%A9_11.jpg" }
  ],
  "framboise": [
    { fichier: "framboise-2.jpg", auteur: "USDAgov", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Fruits_and_Vegetables_(20170526-AMS-LSC-0027).jpg" },
    { fichier: "framboise-3.jpg", auteur: "Jenna Post", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Berries_at_Arles_Market.jpg" }
  ],
  "groseille": [
    { fichier: "groseille-2.jpg", auteur: "Gerd Eichmann", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Rodalben-Garten-502-Johannisbeeren-2013-gje.jpg" },
    { fichier: "groseille-3.jpg", auteur: "Dinkum", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Groseilles_rouges_au_jardin.jpg" }
  ],
  "haricots": [
    { fichier: "haricots-2.jpg", auteur: "UWIMPUHWE Va", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Green_beans_farm.jpg" },
    { fichier: "haricots-3.jpg", auteur: "Ivykas", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Heaped_green_beans_and_carrots.jpg" }
  ],
  "iceberg": [
    { fichier: "iceberg-2.jpg", auteur: "Tarunpant", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Organically_grown_iceberg_lettuce_from_Gurgaon,_Haryana,_India.jpg" }
  ],
  "laitue-pommee": [
    { fichier: "laitue-pommee-2.jpg", auteur: "Dwight Sipler", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Lettuce_Mini_Heads_(7331119710).jpg" },
    { fichier: "laitue-pommee-3.jpg", auteur: "Prenn", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Lactuca_sativa_var._(2).jpg" }
  ],
  "lollo": [
    { fichier: "lollo-2.jpg", auteur: "Jamain", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Lollo_Bionda_lettuce_J1.jpg" },
    { fichier: "lollo-3.jpg", auteur: "4028mdk09", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Setzlinge_Lollo_bianco.JPG" }
  ],
  "mais-doux": [
    { fichier: "mais-doux-2.jpg", auteur: "Nutrition, Food Safety & Health", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Corn_on_the_cob_(sweet_corn).jpg" }
  ],
  "melon": [
    { fichier: "melon-2.jpg", auteur: "Giåm", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Melons_de_Cavaillon_au_march%C3%A9_d%27Apt.jpg" }
  ],
  "menthe": [
    { fichier: "menthe-2.jpg", auteur: "Commonists", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Mint_leaves_(Mentha_spicata).jpg" },
    { fichier: "menthe-3.jpg", auteur: "Simon Eugster", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Mentha_piperita_-_Pfefferminze.jpg" }
  ],
  "mirabelle": [
    { fichier: "mirabelle-2.jpg", auteur: "Maja Dumat", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Mirabelle_(Prunus_domestica_subsp._syriaca)_(21235838885).jpg" },
    { fichier: "mirabelle-3.jpg", auteur: "Maja Dumat", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Mirabelle_(Prunus_domestica_subsp._syriaca)_(21235863905).jpg" }
  ],
  "mure": [
    { fichier: "mure-2.jpg", auteur: "Lance Cheung, USDA", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:20180803-AMS-LSC-0095_(28954649377).jpg" },
    { fichier: "mure-3.jpg", auteur: "Acabashi", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Blackberries_at_Hatfield_Broad_Oak,_Essex,_England_03.jpg" }
  ],
  "myrtille": [
    { fichier: "myrtille-2.jpg", auteur: "CGP Grey", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:FI-18_-_Helsinki_-_Blue_-_Plantae_-_Angiosperms_-_Market_-_Ericales_(4891915428).jpg" },
    { fichier: "myrtille-3.jpg", auteur: "B.navez", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Vaccinium_myrtillus_RecolteAuPeigne.JPG" }
  ],
  "navet": [
    { fichier: "navet-2.jpg", auteur: "nola.agent", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Turnips_-_Gretna_Louisiana_Farmer%27s_Market_November_2008.jpg" }
  ],
  "noix": [
    { fichier: "noix-2.jpg", auteur: "Paul Asman and Jill Lenoble", licence: "CC BY 2.0", url: "https://commons.wikimedia.org/wiki/File:Walnuts_at_the_Edgar_Quinet_market.jpg" },
    { fichier: "noix-3.jpg", auteur: "George Chernilevsky", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:Juglans_regia_2009_G2.jpg" }
  ],
  "oignon": [
    { fichier: "oignon-2.jpg", auteur: "CHK46", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Zwiebeln_auf_Antigua.jpg" },
    { fichier: "oignon-3.jpg", auteur: "André Lage Freitas", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Cebolas_branca_e_roxa_no_March%C3%A9_des_Lices..jpg" }
  ],
  "oignons-bottes": [
    { fichier: "oignons-bottes-2.jpg", auteur: "Kritzolina", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Food_Market_in_Bizerte_03.jpg" }
  ],
  "pain-de-sucre": [
    { fichier: "pain-de-sucre-2.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Zuckerhut_(Cichorium_intybus_var._foliosum)_unter_Schutznetz-1-Josef_Schlaghecken.jpg" }
  ],
  "pak-choi": [
    { fichier: "pak-choi-2.jpg", auteur: "Peachyeung316", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:A_Box_of_Pak_Choi_in_the_mobile_market.jpg" },
    { fichier: "pak-choi-3.jpg", auteur: "JS and new VpuipV", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Bok_Choy.JPG" }
  ],
  "panais": [
    { fichier: "panais-2.jpg", auteur: "Dinkum", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Panais_au_march%C3%A9.jpg" }
  ],
  "patate-douce": [
    { fichier: "patate-douce-2.jpg", auteur: "LensLovinCristy", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Sweet_potato_165566975381631747.jpg" },
    { fichier: "patate-douce-3.jpg", auteur: "Filo gèn'", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Ipomoea_batatas_-_Tubers.jpg" }
  ],
  "persil": [
    { fichier: "persil-2.jpg", auteur: "MatthewHoobin", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Parsley_for_99_cents,_and_other_vegetables,_in_supermarket_in_Clearwater,_Florida,_US_on_25_September_2020.jpg" }
  ],
  "persil-tubereux": [
    { fichier: "persil-tubereux-2.jpg", auteur: "Frank C. Müller, Baden-Baden", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Petersilienwurzel_(fcm).jpg" }
  ],
  "petits-pois": [
    { fichier: "petits-pois-2.jpg", auteur: "Kolforn", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:-2022-06-13_Forming_garden_pea_pods_(Pisum_sativum),_Trimingham,_Norfolk.JPG" }
  ],
  "poire": [
    { fichier: "poire-2.jpg", auteur: "Farhaddastur", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:End_of_summer_pears_eff.jpg" },
    { fichier: "poire-3.jpg", auteur: "BorisAhonon", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Poires_expos%C3%A9s_dans_un_march%C3%A9_%C3%A0_Yamoussoukro_08.jpg" }
  ],
  "poireau": [
    { fichier: "poireau-2.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Porree_Ernte_von_Hand-3-Josef_Schlaghecken.jpg" }
  ],
  "pois-mange-tout": [
    { fichier: "pois-mange-tout-2.jpg", auteur: "Idéalités", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Sugar_snap_pea_%22Cascadia%22.jpg" },
    { fichier: "pois-mange-tout-3.jpg", auteur: "Dvortygirl", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Snap_pea_pods_on_cutting_board.JPG" }
  ],
  "poivron": [
    { fichier: "poivron-2.jpg", auteur: "Dinkum", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Au_march%C3%A9_-_poivrons_jaunes_et_verts.JPG" },
    { fichier: "poivron-3.jpg", auteur: "Dietmar Rabich", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:M%C3%BCnster,_Domplatz,_Wochenmarkt_--_2019_--_2665.jpg" }
  ],
  "pomme": [
    { fichier: "pomme-2.jpg", auteur: "Alex Zorach", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Rome_Apples,_Newark_Delaware_Farmer%27s_Market.jpg" },
    { fichier: "pomme-3.jpg", auteur: "Superbass", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2021-11-01-%C3%84pfel_nach_der_Ernte-6044.jpg" }
  ],
  "pommes-de-terre": [
    { fichier: "pommes-de-terre-2.jpg", auteur: "Renhour48", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Pommes_de_terre_grenailles_sur_le_march%C3%A9_10.jpg" },
    { fichier: "pommes-de-terre-3.jpg", auteur: "BorisAhonon", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Panier_de_pommes_de_terre_2.jpg" }
  ],
  "pruneau": [
    { fichier: "pruneau-2.jpg", auteur: "Missvain", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Napa_Farmers_Market_-_August_2023_-_Sarah_Stierch_10.jpg" },
    { fichier: "pruneau-3.jpg", auteur: "Keith Pomakis", licence: "CC BY-SA 2.5", url: "https://commons.wikimedia.org/wiki/File:Plums_at_a_fruit_stand.jpg" }
  ],
  "radis": [
    { fichier: "radis-2.jpg", auteur: "Ahmet Düz, Dreiländer- & Oberrheinfotograf", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:2025-04-30_Maimarkt_MA_016.jpg" },
    { fichier: "radis-3.jpg", auteur: "Kolforn", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:-2018-10-06_Radishes,_Trimingham.JPG" }
  ],
  "radis-long": [
    { fichier: "radis-long-2.jpg", auteur: "Salim_Khandoker", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Radish_of_Bangladesh_2.jpg" },
    { fichier: "radis-long-3.jpg", auteur: "Daderot", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Daikon_-_Harbourside_Market,_Wellington,_New_Zealand_-_DSC09775.jpg" }
  ],
  "raisin": [
    { fichier: "raisin-2.jpg", auteur: "Wilfredo Rodríguez", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Sa%C3%BAde_street_market_of_weekend,_S%C3%A3o_Paulo,_Brazil_2.jpg" },
    { fichier: "raisin-3.jpg", auteur: "PattayaPatrol", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:DZ3_0634_Sweet_sun-ripened_red_grapes_piled_high_at_a_bustling_night_market_in_Sattahip_Chon_Buri.jpg" }
  ],
  "rampon": [
    { fichier: "rampon-2.jpg", auteur: "Portfolio de Geo Ptws", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:M%C3%A2che_sauvage.jpg" },
    { fichier: "rampon-3.jpg", auteur: "Salicyna", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Valerianella_locusta_2019-03-24_7751.jpg" }
  ],
  "rave-d-automne": [
    { fichier: "rave-d-automne-2.jpg", auteur: "Peachyeung316", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Japanese_white_turnips_and_Italian_white_turnips.jpg" },
    { fichier: "rave-d-automne-3.jpg", auteur: "ProjectManhattan", licence: "CC BY-SA 3.0", url: "https://commons.wikimedia.org/wiki/File:Red_turnips.jpg" }
  ],
  "rhubarbe": [
    { fichier: "rhubarbe-2.jpg", auteur: "Mack Male", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:City_Market_Downtown_(4630079266).jpg" },
    { fichier: "rhubarbe-3.jpg", auteur: "Cory Doctorow", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Rhubarb_in_Borough_Market.jpg" }
  ],
  "romaine": [
    { fichier: "romaine-2.jpg", auteur: "Bazov", licence: "Public domain", url: "https://commons.wikimedia.org/wiki/File:%D0%9C%D0%B0%D1%80%D1%83%D0%BB%D1%8F_%D0%B2_%D0%B3%D1%80%D0%B0%D0%B4%D0%B8%D0%BD%D0%B0%D1%82%D0%B0.JPG" },
    { fichier: "romaine-3.jpg", auteur: "CNEcija12345", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Vegetables_freshly_harvested_CNE_08.jpg" }
  ],
  "romanesco": [
    { fichier: "romanesco-2.jpg", auteur: "Dinkum", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Au_march%C3%A9_-_chou_Romanesco.JPG" },
    { fichier: "romanesco-3.jpg", auteur: "Dietmar Rabich", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:M%C3%BCnster,_Domplatz,_Wochenmarkt_--_2019_--_2658.jpg" }
  ],
  "roquette": [
    { fichier: "roquette-2.jpg", auteur: "Peter Burka", licence: "CC BY-SA 2.0", url: "https://commons.wikimedia.org/wiki/File:Arugula_(51107429934).jpg" },
    { fichier: "roquette-3.jpg", auteur: "Schlaghecken Josef", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Rucola_Bodensencken_Problem-JS.jpg" }
  ],
  "salsifis": [
    { fichier: "salsifis-2.jpg", auteur: "Popo le Chien", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Salsify_2.jpg" }
  ],
  "thym": [
    { fichier: "thym-2.jpg", auteur: "Cesdeva", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:CommonThyme.jpg" },
    { fichier: "thym-3.jpg", auteur: "Salicyna", licence: "CC BY-SA 4.0", url: "https://commons.wikimedia.org/wiki/File:Matthiola_bicornis_2021-06-05_7990.jpg" }
  ],
  "tomate": [
    { fichier: "tomate-2.jpg", auteur: "domdomegg", licence: "CC BY 4.0", url: "https://commons.wikimedia.org/wiki/File:Grape_tomatoes_on_the_vine_at_Ljubljana_Central_Market.JPG" },
    { fichier: "tomate-3.jpg", auteur: "Renhour48", licence: "CC0", url: "https://commons.wikimedia.org/wiki/File:Tomates_sur_le_march%C3%A9_11.jpg" }
  ],
  "topinambour": [
    { fichier: "topinambour-2.jpg", auteur: "Ariel Palmon", licence: "CC BY 3.0", url: "https://commons.wikimedia.org/wiki/File:%D7%90%D7%A8%D7%98%D7%99%D7%A9%D7%95%D7%A7_%D7%99%D7%A8%D7%95%D7%A9%D7%9C%D7%9E%D7%992.JPG" }
  ],
};
const VIGNETTES = true;
