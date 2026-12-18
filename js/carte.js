/* Saison NE · Où acheter : carte du canton, choix de la commune, liste des lieux */
'use strict';

/* ---------------------------------------------------------------
   5. Carte et lieux
   --------------------------------------------------------------- */
const projeter = (lat, lon) => [(lon - MAP.proj.lon0) * MAP.proj.k * MAP.proj.s, (MAP.proj.lat1 - lat) * MAP.proj.s];


const SOURCE_LIEUX = 'Infos relevées le 6 novembre 2026 (loisirs.ch, sites des producteurs). À confirmer avec le lieu.';

/** « 2,3 km », « 12 km », « moins de 1 km » */
const kmTexte = km => km < 1 ? 'moins de 1 km' : (km < 10 ? (Math.round(km * 10) / 10) : Math.round(km)).toString().replace('.', ',') + ' km';

/** Temps de trajet très approximatif : la route fait environ 1,3 fois la distance à vol d'oiseau */
function tempsTexte(km) {
  const route = km * 1.3;
  const [vitesse, mode] = route <= 3 ? [4.5, 'à pied'] : route <= 15 ? [15, 'à vélo'] : [50, 'en voiture'];
  const min = Math.max(5, Math.round(route / vitesse * 60 / 5) * 5);
  return `env. ${min < 60 ? min + ' min' : Math.floor(min / 60) + ' h ' + String(min % 60).padStart(2, '0')} ${mode}`;
}
/** « 079 819 38 00 » → « tel:+41798193800 » */
const lienTel = t => 'tel:' + t.replace(/\s/g, '').replace(/^0/, '+41');

/** Distance à vol d'oiseau en km */
function distanceKm(a, b) {
  const R = 6371, rad = x => x * Math.PI / 180;
  const dLat = rad(b[0] - a[0]), dLon = rad(b[1] - a[1]);
  const q = Math.sin(dLat / 2) ** 2 + Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLon / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(q));
}
/** Point de départ des distances : la position du navigateur, la commune choisie, ou null */
function pointDepart() {
  if (state.position) return state.position;
  const l = LOCALITES.find(l => l[0] === state.commune);
  return l ? { nom: l[0], lat: l[1], lon: l[2] } : null;
}

/* Communes fusionnées, quartiers et noms courts → localité de la liste (distances depuis celle-ci) */
const ALIAS_COMMUNES = {
  'Milvignes': 'Colombier', 'Bôle': 'Colombier', 'Val-de-Ruz': 'Cernier', 'Val-de-Travers': 'Môtiers',
  'La Grande Béroche': 'Saint-Aubin-Sauges', 'Saint-Aubin': 'Saint-Aubin-Sauges', 'La Tène': 'Marin-Epagnier', 'Marin': 'Marin-Epagnier',
  'Corcelles': 'Corcelles-Cormondrèche', 'Cormondrèche': 'Corcelles-Cormondrèche', 'Chézard': 'Chézard-Saint-Martin',
  'Areuse': 'Boudry', 'Serrières': 'Neuchâtel', 'La Coudre': 'Neuchâtel', 'Chambrelien': 'Rochefort', 'Montézillon': 'Rochefort',
};
/** Clé de comparaison : sans accents, sans majuscules, tirets et apostrophes = espaces, « St » = « Saint » */
const cleCommune = t => normalise(t).replace(/[-'’.]/g, ' ').replace(/\bste?\b/g, m => m === 'st' ? 'saint' : 'sainte').replace(/\s+/g, ' ').trim();

/** Cherche une commune d'après ce qui a été tapé. Renvoie les localités possibles et le nom reconnu. */
function trouverCommune(texte) {
  const q = cleCommune(texte);
  if (!q) return { cibles: [], saisi: null };
  const tous = [...LOCALITES.map(l => l[0]), ...Object.keys(ALIAS_COMMUNES)];
  let r = tous.filter(n => cleCommune(n) === q);
  if (!r.length) r = tous.filter(n => cleCommune(n).startsWith(q));
  if (!r.length) r = tous.filter(n => cleCommune(n).split(' ').some(m => m.startsWith(q)));
  if (!r.length && q.length >= 4) r = tous.filter(n => cleCommune(n).includes(q));
  const cibles = [...new Set(r.map(n => ALIAS_COMMUNES[n] || n))];
  return { cibles, saisi: cibles.length === 1 ? r[0] : null };
}

function brancherCommune() {
  const champ = $('#commune'), effacer = $('#commune-effacer');
  const noms = [...LOCALITES.map(l => l[0]), ...Object.keys(ALIAS_COMMUNES)].sort((a, b) => a.localeCompare(b, 'fr'));
  $('#communes').replaceChildren(...noms.map(n => h('option', { value: n })));
  if (!LOCALITES.some(l => l[0] === state.commune)) state.commune = null;
  champ.value = state.commune || '';
  const majBouton = () => { effacer.hidden = !champ.value; };
  majBouton();

  const appliquer = (nom, note, erreur) => {
    const pareil = !state.position && nom === state.commune && note === state.communeNote && erreur === state.communeErreur;
    state.commune = nom; state.communeNote = note || null; state.communeErreur = erreur || null; state.position = null;
    champ.setAttribute('aria-invalid', String(!!erreur));
    if (pareil && !erreur) return;
    state.lieuActif = null; lieuxTous = false;
    lsSet('saison-ne.commune', nom);
    renderCarte(); renderListeLieux();
  };
  const valider = () => {
    const t = champ.value.trim();
    if (!t) { appliquer(null); return; }
    const { cibles, saisi } = trouverCommune(t);
    if (cibles.length === 1) {
      // commune fusionnée ou quartier : on garde le nom tapé et on précise d'où partent les distances
      const autreNom = saisi && ALIAS_COMMUNES[saisi] && !cleCommune(cibles[0]).startsWith(cleCommune(saisi));
      const note = autreNom ? `pour ${saisi}` : null;
      champ.value = autreNom ? saisi : cibles[0]; majBouton();
      appliquer(cibles[0], note);
    } else if (cibles.length > 1) {
      appliquer(null, null, `Plusieurs communes correspondent à « ${t} » : ${cibles.slice(0, 5).join(', ')}. Précisez votre choix.`);
    } else {
      appliquer(null, null, `« ${t} » ne figure pas dans la liste. Choisissez la commune la plus proche parmi les suggestions.`);
    }
  };
  champ.addEventListener('input', () => {
    majBouton();
    // choix dans les suggestions (ou nom tapé en entier) : on trie tout de suite
    const q = cleCommune(champ.value);
    if (q && noms.some(n => cleCommune(n) === q)) valider();
  });
  champ.addEventListener('change', valider);
  champ.addEventListener('keydown', ev => {
    if (ev.key === 'Enter') { ev.preventDefault(); valider(); }
    if (ev.key === 'Escape' && champ.value) { ev.preventDefault(); champ.value = ''; majBouton(); appliquer(null); }
  });
  effacer.addEventListener('click', () => { champ.value = ''; majBouton(); appliquer(null); champ.focus(); });
  brancherPosition(champ, majBouton);
}

/** Localité de la liste la plus proche d'un point, avec sa distance en km */
function localiteProche(lat, lon) {
  return LOCALITES.map(l => ({ nom: l[0], km: distanceKm([lat, lon], [l[1], l[2]]) })).sort((a, b) => a.km - b.km)[0];
}

/* « Utiliser ma position » : la position reste dans le navigateur (ni envoyée, ni enregistrée) */
function brancherPosition(champ, majBouton) {
  const bouton = $('#ma-position');
  if (!bouton || !('geolocation' in navigator)) return;
  bouton.hidden = false;
  const finir = () => { bouton.disabled = false; bouton.removeAttribute('aria-busy'); };
  bouton.addEventListener('click', () => {
    bouton.disabled = true; bouton.setAttribute('aria-busy', 'true');
    $('#place-status').classList.remove('erreur');
    $('#place-status').textContent = 'Recherche de votre position…';
    navigator.geolocation.getCurrentPosition(pos => {
      finir();
      const lat = pos.coords.latitude, lon = pos.coords.longitude, proche = localiteProche(lat, lon);
      state.position = { nom: 'votre position', lat, lon, ici: true };
      state.commune = null; state.communeErreur = null; state.lieuActif = null; lieuxTous = false;
      state.communeNote = proche.km > 25 ? 'vous semblez être hors du canton' : 'près de ' + proche.nom;
      lsSet('saison-ne.commune', null);
      champ.value = ''; champ.setAttribute('aria-invalid', 'false'); majBouton();
      renderCarte(); renderListeLieux();
    }, err => {
      finir();
      state.position = null;
      state.communeErreur = (err.code === 1
        ? 'Vous n’avez pas autorisé l’accès à votre position.'
        : 'Votre position n’a pas pu être trouvée.')
        + (state.commune ? ` Les lieux restent triés depuis ${state.commune}.` : ' Indiquez plutôt votre commune.');
      renderCarte(); renderListeLieux();
      champ.focus();
    }, { enableHighAccuracy: false, timeout: 12000, maximumAge: 600000 });
  });
}

/** Phrase lue par les lecteurs d'écran (et affichée) après chaque changement de commune ou de filtre */
function majStatutLieux(n) {
  const st = $('#place-status'), d = pointDepart();
  let txt;
  if (state.communeErreur) txt = state.communeErreur;
  else {
    const filtre = state.typeLieu === 'tout' ? '' : ` (${TYPES_LIEUX[state.typeLieu].nom.toLowerCase()})`;
    const nb = (n === 0 ? 'Aucun lieu' : n === 1 ? '1 lieu' : n + ' lieux') + filtre;
    txt = n === 0 ? `${nb} pour l’instant.`
      : !d ? `${nb}. Indiquez votre commune pour les trier du plus proche au plus loin.`
      : `${nb} ${n > 1 ? 'triés' : 'trié'} du plus proche au plus loin de ${d.nom}${state.communeNote ? ' (' + state.communeNote + ')' : ''}. Distances à vol d’oiseau.`
        + (d.ici ? ' Votre position reste sur cet appareil.' : '');
  }
  st.classList.toggle('erreur', !!state.communeErreur);
  if (st.textContent !== txt) st.textContent = txt;   // pas de nouvelle annonce si rien n'a changé
}

function tousLesLieux() {
  return LIEUX;
}

function positionsPins(lieux) {
  const pts = lieux.filter(l => l.lat).map(l => { const [x, y] = projeter(l.lat, l.lon); return { l, x, y }; });
  for (let it = 0; it < 30; it++) {          // écarte les points qui se chevauchent
    for (let i = 0; i < pts.length; i++) for (let j = i + 1; j < pts.length; j++) {
      const a = pts[i], b = pts[j], dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 0.01;
      if (d < 21) { const k = (21 - d) / 2 / d; a.x -= dx * k; a.y -= dy * k; b.x += dx * k; b.y += dy * k; }
    }
  }
  return pts;
}

// Cadrage de la carte : panoramique sur ordinateur (≈ 1,66:1), plus haut sur téléphone (4:3).
// Il couvre tout le canton et les points des lieux (x 183–758, y 152–539 dans le repère de MAP) en coupant les zones vides.
const CADRE_PHONE = window.matchMedia ? window.matchMedia('(max-width: 700px)') : null;
function cadreCarte() { return CADRE_PHONE && CADRE_PHONE.matches ? [30, 20, 830, 622] : [30, 100, 830, 500]; }
let cadreActuel = null;
if (CADRE_PHONE && CADRE_PHONE.addEventListener) CADRE_PHONE.addEventListener('change', () => { if (document.querySelector('#carte svg.map, .map-box svg.map')) renderCarte(); });

function renderCarte() {
  const [vx, vy, vw, vh] = cadreCarte();
  const lieux = tousLesLieux();
  const c = pointDepart();
  const nbVisibles = lieux.filter(l => l.lat && (state.typeLieu === 'tout' || state.typeLieu === l.type)).length;
  const svg = s('svg', {
    viewBox: `${vx} ${vy} ${vw} ${vh}`, class: 'map', role: 'group',
    'aria-label': `Carte du canton de Neuchâtel : ${nbVisibles} lieu${nbVisibles > 1 ? 'x' : ''} de vente. Chaque point affiche le lieu sous la carte.`,
  },
    s('rect', { x: vx - 50, y: vy - 50, width: vw + 100, height: vh + 100, fill: '#FFFEFA' }),
    s('path', { class: 'voisins', d: MAP.voisins }),
    s('path', { class: 'canton', d: MAP.canton }),
    s('path', { class: 'communes', d: MAP.communes }),
    s('path', { class: 'lacs', d: MAP.lacs }));
  const lac = projeter(46.905, 6.86);
  svg.append(s('text', { class: 'eau', x: lac[0], y: lac[1], 'text-anchor': 'middle', transform: `rotate(-38 ${lac[0]} ${lac[1]})`, text: 'Lac de Neuchâtel' }));
  [['France', 47.13, 6.53], ['Vaud', 46.84, 6.56], ['Berne', 47.165, 7.06]].forEach(([t, la, lo]) => {
    const [x, y] = projeter(la, lo);
    if (x < vx + 30 || x > vx + vw - 30 || y < vy + 14 || y > vy + vh - 6) return;   // hors cadre : pas d'étiquette coupée
    svg.append(s('text', { class: 'pays', x, y, 'text-anchor': 'middle', text: t, 'aria-hidden': 'true' }));
  });
  VILLES.forEach(v => {
    const [x, y] = projeter(v.lat, v.lon);
    svg.append(s('circle', { class: 'ville-dot', cx: x, cy: y, r: v.rang === 1 ? 3.5 : 2.5 }));
    svg.append(s('text', { class: 'ville' + (v.rang === 1 ? '' : ' r2'), x: x + v.dx, y: y + v.dy, 'text-anchor': v.ancre, text: v.nom }));
  });
  const [mx, my] = c ? projeter(c.lat, c.lon) : [0, 0];
  const surCarte = c && mx > vx && mx < vx + vw && my > vy && my < vy + vh;   // une position hors du canton n'est pas dessinée
  if (surCarte) {
    svg.append(s('g', { class: 'moi', transform: `translate(${mx.toFixed(1)} ${my.toFixed(1)})` },
      s('circle', { r: 16, class: 'moi-halo' }), s('circle', { r: 5, class: 'moi-core' }),
      s('text', { x: 0, y: 32, 'text-anchor': 'middle', text: c.ici ? 'Vous' : c.nom, 'aria-hidden': 'true' })));
  }
  const pins = s('g', { class: 'pins' });
  positionsPins(lieux).forEach(({ l, x, y }) => {
    const visible = state.typeLieu === 'tout' || state.typeLieu === l.type;
    const km = c ? ', à ' + kmTexte(distanceKm([c.lat, c.lon], [l.lat, l.lon])) : '';
    // nom accessible : « Marché de Neuchâtel, marché, Neuchâtel, à 2,3 km » ; les points filtrés sont cachés aux lecteurs d'écran
    const g = s('g', {
      class: 'pin' + (state.lieuActif === l.id ? ' on' : '') + (visible ? '' : ' dim'), transform: `translate(${x.toFixed(1)} ${y.toFixed(1)})`,
      tabindex: visible ? '0' : '-1', role: 'button', 'aria-pressed': String(state.lieuActif === l.id), 'aria-hidden': visible ? null : 'true',
      'aria-label': `${l.nom}, ${TYPES_LIEUX[l.type].un.toLowerCase()}, ${l.localite}${km}`, 'data-id': l.id,
    },
      s('circle', { class: 'cible', r: 22 }),     // zone de clic plus grande que le point (doigts)
      s('circle', { class: 'halo', r: 13 }),
      s('circle', { class: 'core', r: 8, fill: TYPES_LIEUX[l.type].c }),
      s('text', { x: x > MAP.w * 0.72 ? -14 : 14, y: 5, 'text-anchor': x > MAP.w * 0.72 ? 'end' : 'start', text: l.nom }));
    const choisir = () => choisirLieu(l.id, true);
    g.addEventListener('click', choisir);
    g.addEventListener('keydown', ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); choisir(); } });
    pins.append(g);
  });
  // le lieu actif passe au-dessus des autres
  const actif = pins.querySelector('.pin.on'); if (actif) pins.append(actif);
  svg.append(pins);
  if (surCarte) {   // traits vers les 3 lieux les plus proches
    const cx = mx, cy = my;
    const proches = positionsPins(lieux).filter(p => state.typeLieu === 'tout' || p.l.type === state.typeLieu)
      .sort((a, b) => Math.hypot(a.x - cx, a.y - cy) - Math.hypot(b.x - cx, b.y - cy)).slice(0, 3);
    const g = s('g', { class: 'liens' });
    proches.forEach((p, i) => {
      const l = s('line', { x1: cx, y1: cy, x2: p.x, y2: p.y, style: `--d:${Math.hypot(p.x - cx, p.y - cy).toFixed(0)};animation-delay:${i * 120}ms` });
      g.append(l);
    });
    svg.insertBefore(g, pins);
  }
  $('#map').replaceChildren(svg);
  brancherSynchro();
}
let carteVue = false;

/* Survol ou focus d'un lieu dans la liste → son point s'allume sur la carte, et inversement */
let synchroBranchee = false;
function brancherSynchro() {
  if (synchroBranchee) return;
  synchroBranchee = true;
  const marquer = (id, on) => {
    if (!id) return;
    document.querySelector(`#map .pin[data-id="${CSS.escape(id)}"]`)?.classList.toggle('survol', on);
    document.getElementById('lieu-' + id)?.classList.toggle('survol', on);
  };
  const suivre = (conteneur, idDe) => {
    let actuel = null;
    const poser = id => { marquer(actuel, false); actuel = id; marquer(id, true); };
    conteneur.addEventListener('mouseover', ev => poser(idDe(ev.target)));
    conteneur.addEventListener('mouseleave', () => poser(null));
    conteneur.addEventListener('focusin', ev => poser(idDe(ev.target)));
    conteneur.addEventListener('focusout', ev => { if (!conteneur.contains(ev.relatedTarget)) poser(null); });
  };
  suivre($('#place-list'), el => el.closest('.place')?.id.replace(/^lieu-/, '') || null);
  suivre($('#map'), el => el.closest('.pin:not(.dim)')?.dataset.id || null);
}
/** Les épingles ne « tombent » plus (animation retirée pour un site plus calme) */
function tomberEpingles() {}

/** Nombre de lieux montrés au départ ; le bouton « Voir les autres » montre le reste */
const LIEUX_DEPART = 8;
let lieuxTous = false;

function choisirLieu(id, depuisCarte) {
  state.lieuActif = state.lieuActif === id && !depuisCarte ? null : id;
  renderCarte(); renderListeLieux();
  const panneau = $('#lieu-choisi');
  if (!state.lieuActif) { document.getElementById('lieu-' + id)?.querySelector('.place-tete')?.focus({ preventScroll: true }); return; }
  // le détail s'affiche juste sous la carte : on le met à l'écran et on y place le focus (le titre est annoncé)
  panneau.scrollIntoView({ block: 'nearest', behavior: REDUCE ? 'auto' : 'smooth' });
  $('#lieu-choisi-h')?.focus({ preventScroll: true });
}

/** Ferme le panneau « lieu choisi » et rend le focus au point de la carte */
function fermerLieu() {
  const id = state.lieuActif;
  state.lieuActif = null;
  renderCarte(); renderListeLieux();
  (document.querySelector(`#map .pin[data-id="${CSS.escape(id || '')}"]`) || $('#map .pin'))?.focus({ preventScroll: true });
}

/** Panneau « lieu choisi », entre la carte et la liste */
function renderLieuChoisi(l, km) {
  const panneau = $('#lieu-choisi');
  if (!l) { panneau.hidden = true; panneau.replaceChildren(); return; }
  const t = TYPES_LIEUX[l.type], badge = badgeJour(l);
  const itin = l.adresse ? 'https://www.google.com/maps/dir/?api=1&destination=' + encodeURIComponent(l.nom + ', ' + l.adresse) : null;
  const so = l.source || SOURCE_LIEUX;
  panneau.replaceChildren(
    h('div', { class: 'lieu-tete' },
      h('span', { class: 'point', style: `--c:${t.c}`, 'aria-hidden': 'true' }),
      h('div', { class: 'lieu-titre' },
        h('h3', { id: 'lieu-choisi-h', tabindex: '-1' }, l.nom),
        h('p', { class: 'sous' }, t.un, ' · ' + l.localite)),
      badge,
      h('button', { type: 'button', class: 'lieu-fermer', 'aria-label': 'Fermer le détail de ' + l.nom, onclick: fermerLieu },
        s('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.6', 'stroke-linecap': 'round', 'aria-hidden': 'true' }, s('path', { d: 'M6 6l12 12M18 6L6 18' })))),
    h('div', { class: 'lieu-corps' },
      h('div', { class: 'lieu-infos' },
        km !== null && km !== undefined ? h('p', { class: 'temps' }, 'À vol d’oiseau : ' + kmTexte(km) + ', ' + tempsTexte(km) + '.') : null,
        l.adresse ? h('p', null, l.adresse) : null,
        l.horaires ? h('p', null, l.horaires) : null,
        l.produits ? h('p', { class: 'produits' }, l.produits) : null,
        so !== sourceCommuneLieux ? h('p', { class: 'src' }, so) : null),
      h('div', { class: 'links' },
        itin ? h('a', { class: 'action principale', href: itin, target: '_blank', rel: 'noopener', 'aria-label': `Itinéraire vers ${l.nom} (Google Maps, nouvel onglet)` }, 'Itinéraire') : null,
        l.site ? h('a', { class: 'action', href: l.site, target: '_blank', rel: 'noopener', 'aria-label': `Site web de ${l.nom} (nouvel onglet)` }, 'Site web') : null,
        l.tel ? h('a', { class: 'action', href: lienTel(l.tel), 'aria-label': `Appeler ${l.nom} au ${l.tel}` }, 'Tél. ' + l.tel) : null)));
  panneau.hidden = false;
}
let sourceCommuneLieux = SOURCE_LIEUX;

function badgeJour(l) {
  if (!l.jours) return null;
  const j = NOW.getDay();
  if (l.jours.length === 7) return h('span', { class: 'today-badge' }, 'Tous les jours');
  if (l.jours.includes(j)) {
    if (l.heures && NOW.getHours() >= l.heures[1]) return h('span', { class: 'today-badge closed' }, 'Fini pour aujourd’hui');
    return h('span', { class: 'today-badge' }, l.type === 'marche' ? 'Marché aujourd’hui' : 'Ouvert aujourd’hui');
  }
  for (let k = 1; k < 7; k++) {
    const jj = (j + k) % 7;
    if (l.jours.includes(jj)) return h('span', { class: 'today-badge closed' }, (k === 1 ? 'Demain' : 'Prochain : ' + JOURS[jj]));
  }
  return null;
}

function renderChipsLieux() {
  const lieux = tousLesLieux();
  const options = [['tout', 'Tout', lieux.length], ...Object.entries(TYPES_LIEUX).map(([id, t]) => [id, t.nom, lieux.filter(l => l.type === id).length])];
  $('#place-chips').replaceChildren(...options.filter(o => o[2]).map(([id, label, n]) => h('button', {
    class: 'chip', type: 'button', 'aria-pressed': String(state.typeLieu === id), 'data-type': id,
    onclick: () => filtrerLieux(id, true),
  }, id !== 'tout' ? h('span', { class: 'dot', style: `--c:${TYPES_LIEUX[id].c};width:10px;height:10px;align-self:center` }) : null, label, h('span', { class: 'n' }, n))));
}

function filtrerLieux(id, garderFocus) {
  // un message d'erreur de position ne reste pas affiché ; celui d'une commune inconnue, si (le champ est encore faux)
  if ($('#commune').getAttribute('aria-invalid') !== 'true') state.communeErreur = null;
  state.typeLieu = id; state.lieuActif = null; lieuxTous = false;
  renderChipsLieux(); renderCarte(); renderListeLieux();
  // les boutons sont recréés : on remet le focus sur le même filtre pour ne pas perdre la place au clavier
  if (garderFocus) $(`#place-chips [data-type="${id}"]`)?.focus();
}

function renderListeLieux() {
  const c = pointDepart();
  let lieux = tousLesLieux().filter(l => state.typeLieu === 'tout' || state.typeLieu === l.type)
    .map(l => ({ ...l, km: c && l.lat ? distanceKm([c.lat, c.lon], [l.lat, l.lon]) : null }));
  if (c) lieux = lieux.sort((a, b) => (a.km ?? 999) - (b.km ?? 999));
  if (!lieux.length) {
    const t = TYPES_LIEUX[state.typeLieu];
    $('#place-list').replaceChildren(h('li', { class: 'place-vide' },
      h('p', null, `Aucun lieu « ${t ? t.nom.toLowerCase() : state.typeLieu} » pour l’instant.`),
      h('button', { type: 'button', class: 'chip', onclick: () => filtrerLieux('tout', false) }, 'Voir tous les lieux')));
    renderLieuChoisi(null);
    majStatutLieux(0);
    return;
  }
  // source la plus fréquente : affichée une seule fois sous la liste ; une source différente reste dans le détail du lieu
  const sources = {};
  lieux.forEach(l => { const so = l.source || SOURCE_LIEUX; sources[so] = (sources[so] || 0) + 1; });
  const sourceCommune = Object.keys(sources).sort((a, b) => sources[b] - sources[a])[0];
  let nbMontres = lieuxTous || lieux.length <= LIEUX_DEPART + 2 ? lieux.length : LIEUX_DEPART;
  nbMontres = Math.max(nbMontres, lieux.findIndex(l => l.id === state.lieuActif) + 1);   // un lieu choisi sur la carte doit être dans la liste
  sourceCommuneLieux = sourceCommune;
  renderLieuChoisi(lieux.find(l => l.id === state.lieuActif), lieux.find(l => l.id === state.lieuActif)?.km);
  const lignes = lieux.slice(0, nbMontres).map(l => {
    const t = TYPES_LIEUX[l.type], choisi = state.lieuActif === l.id;
    const badge = badgeJour(l);
    return h('li', { class: 'place' + (choisi ? ' on' : ''), id: 'lieu-' + l.id },
      h('h3', null, h('button', { type: 'button', class: 'place-tete', 'aria-expanded': String(choisi), 'aria-controls': 'lieu-choisi', onclick: () => choisirLieu(l.id, false) },
        h('span', { class: 'point', style: `--c:${t.c}`, 'aria-hidden': 'true' }),
        h('span', { class: 'tete-texte' },
          h('span', { class: 'nom' }, l.nom),
          h('span', { class: 'sous' }, t.un, ' · ' + l.localite,
            l.km !== null && l.km !== undefined ? h('span', { class: 'dist' }, ' · ' + kmTexte(l.km), h('span', { class: 'visually-hidden' }, ' à vol d’oiseau')) : null)),
        badge)));
  });
  if (nbMontres < lieux.length) {
    const reste = lieux.length - nbMontres;
    lignes.push(h('li', { class: 'place-plus' }, h('button', { type: 'button', class: 'chip', onclick: () => {
      lieuxTous = true; renderListeLieux(); document.getElementById('lieu-' + lieux[nbMontres].id)?.querySelector('.place-tete')?.focus({ preventScroll: true });
    } }, `Voir les ${reste} autre${reste > 1 ? 's' : ''} lieu${reste > 1 ? 'x' : ''}`)));
  }
  lignes.push(h('li', { class: 'place-source' }, h('p', { class: 'src' }, sourceCommune)));
  $('#place-list').replaceChildren(...lignes);
  majStatutLieux(lieux.length);
}
