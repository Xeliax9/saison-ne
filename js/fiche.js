/* Saison NE · Fiche produit qui s'ouvre au clic + animations d'ouverture/fermeture */
'use strict';

/* ---------------------------------------------------------------
   4. Fiche produit
   --------------------------------------------------------------- */
let origineFiche = null;

/** Photos d'un produit : la principale (photos.js) puis celles de la galerie (galerie.js) */
function photosDe(p) {
  if (typeof PHOTOS === 'undefined' || !PHOTOS.has(p.id)) return [];
  const extra = (typeof GALERIE !== 'undefined' && GALERIE[p.id]) || [];
  return [{ src: 'photos/' + p.id + '.jpg', ...CREDITS[p.id] },
    ...extra.map(g => ({ src: 'photos/' + g.fichier, ...g }))];
}

/** Ligne de crédit d'une photo (obligatoire pour les licences Wikimedia) */
const creditPhoto = ph => ['Photo : ', h('a', { href: ph.url }, ph.auteur || 'Wikimedia Commons'),
  ', ' + (ph.licence || 'licence libre') + ', Wikimedia Commons'];

/** Galerie : les photos défilent au doigt (scroll-snap), avec flèches, points et touches ← / → */
let galerieAller = null;
function galerieFiche(p, photos, credit) {
  const piste = h('div', { class: 'piste' }, photos.map((ph, k) =>
    h('img', { src: ph.src, alt: k ? `${p.nom}, photo ${k + 1}` : '', decoding: 'async', draggable: 'false',
      fetchpriority: k ? 'low' : 'high',
      style: ph.cadrage ? 'object-position:' + ph.cadrage : null,
      onload: ev => ev.currentTarget.classList.add('pret') })));
  // Photo déjà en cache (préchargée) : visible tout de suite, sans fondu
  piste.querySelectorAll('img').forEach(im => { if (im.complete && im.naturalWidth) im.classList.add('pret', 'deja'); });
  const points = photos.map((_, k) => h('button', {
    type: 'button', class: k ? null : 'actif', 'aria-current': k ? null : 'true',
    'aria-label': `Photo ${k + 1} sur ${photos.length}`, onclick: () => aller(k),
  }));
  let i = 0;
  function aller(k) {
    k = (k + photos.length) % photos.length;
    piste.scrollTo({ left: k * piste.clientWidth, behavior: REDUCE ? 'auto' : 'smooth' });
  }
  galerieAller = delta => aller(i + delta);
  piste.addEventListener('scroll', () => {
    const k = Math.round(piste.scrollLeft / Math.max(1, piste.clientWidth));
    if (k === i || !photos[k]) return;
    i = k;
    points.forEach((b, j) => {
      b.classList.toggle('actif', j === k);
      if (j === k) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
    });
    credit.replaceChildren(...creditPhoto(photos[k]));
  }, { passive: true });
  const fleche = (sens, d) => h('button', { type: 'button', class: 'gal-fleche ' + sens, 'aria-label': sens === 'prec' ? 'Photo précédente' : 'Photo suivante', onclick: () => aller(i + (sens === 'prec' ? -1 : 1)) },
    s('svg', { viewBox: '0 0 24 24', width: '18', height: '18', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.6', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' }, s('path', { d })));
  return [h('span', { class: 'ill ill-fiche photo galerie', style: `--vignette:url("${new URL('photos/petites/' + p.id + '.jpg', document.baseURI).href}")` }, piste),
    fleche('prec', 'M15 6l-6 6 6 6'), fleche('suiv', 'M9 6l6 6-6 6'),
    h('div', { class: 'gal-points' }, points)];
}

/** Préchargement : au survol ou au focus d'un produit, on récupère sa photo principale (une fois) */
const photoPrechargee = new Set();
function precharger(ev) {
  const el = ev.target.closest && ev.target.closest('[data-id]');
  const id = el && el.dataset.id;
  if (!id || photoPrechargee.has(id) || !P[id] || typeof PHOTOS === 'undefined' || !PHOTOS.has(id)) return;
  photoPrechargee.add(id);
  new Image().src = 'photos/' + id + '.jpg';
}
document.addEventListener('pointerover', precharger, { passive: true });
document.addEventListener('focusin', precharger);

function ouvrirFiche(id, origine) {
  const p = P[id]; if (!p) return;
  const dlg = $('#fiche'), body = $('#fiche-body');
  const e = etat(p, state.mois);
  const recettes = RECETTES.filter(r => r.ingredients.some(i => i.p === id));
  const phrase = [];
  if (p.f.length) phrase.push(`Récolté en Suisse ${periode(p.f)}.`);
  if (p.s.length) phrase.push(`De garde ${periode(p.s)}.`);
  const statut = e === 'f' ? `Récolté en ${MOIS[state.mois - 1]}` : e === 's' ? `De garde en ${MOIS[state.mois - 1]}` : `Pas de production suisse en ${MOIS[state.mois - 1]}`;
  galerieAller = null;
  const photos = photosDe(p);
  const credit = photos.length ? h('p', { class: 'credit' }, creditPhoto(photos[0])) : null;
  const image = photos.length > 1 ? galerieFiche(p, photos, credit) : illu(p, 'ill-fiche');
  body.replaceChildren(
    h('button', { class: 'close', type: 'button', 'aria-label': 'Fermer', onclick: () => fermerFiche() },
      s('svg', { viewBox: '0 0 24 24', width: '18', height: '18', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'aria-hidden': 'true' }, s('path', { d: 'M6 6l12 12M18 6L6 18' }))),
    h('div', { class: 'fiche-tete', style: `--c:${p.c};--fond:${ILLUS.nuance(p.c, 0.8)}` }, image),
    h('div', { class: 'fiche-corps' },
      h('p', { class: 'kind' }, CATEGORIES[p.cat].un),
      h('h2', { id: 'fiche-title', class: 'fiche-nom' }, p.nom),
      h('span', { class: 'statut ' + (e || 'h') }, h('i'), statut),
      h('div', { class: 'yearbar', role: 'img', 'aria-label': phrase.join(' ') },
        MOIS_COURT.map((m, i) => h('div', { class: i + 1 === state.mois ? 'now' : null }, h('span', { class: etat(p, i + 1) || '' }), m))),
      h('p', { class: 'say' }, phrase.join(' ')),
      recettes.length ? h('h4', null, 'Recettes avec ce produit') : null,
      recettes.length ? h('ul', { class: 'fiche-recettes' }, recettes.map(r => h('li', null, h('button', {
        type: 'button', onclick: () => fermerFiche(() => {
          if (!r.mois.includes(state.mois)) setMois(r.mois[0]);
          state.recetteId = r.id; renderRecette(true);
          $('#recette').scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
        }),
      }, h('strong', null, r.titre), h('span', null, `${r.temps} min, ${periode(r.mois)}`))))) : null,
      h('p', { class: 'src' }, p.slug ? h('a', { href: 'https://www.gemuese.ch/fr/especes-de-legumes/' + p.slug }, 'Fiche complète sur gemuese.ch') : 'Période indicative, à confirmer.'),
      credit));

  origineFiche = origine && origine.isConnected ? origine : null;
  if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  dlg.scrollTop = 0;
  if (REDUCE || !dlg.animate) return;
  // simple fondu, la fiche monte de quelques pixels
  dlg.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], { duration: 180, easing: 'ease-out' });
}

let fermeture = false;
function fermerFiche(ensuite) {
  const dlg = $('#fiche');
  if (!dlg.open || fermeture) return;
  const finir = () => {
    fermeture = false; galerieAller = null; dlg.close();
    if (ensuite) ensuite();
    else if (origineFiche && origineFiche.isConnected) origineFiche.focus({ preventScroll: true });
    origineFiche = null;
  };
  if (REDUCE || !dlg.animate) { finir(); return; }
  fermeture = true;
  dlg.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 150, easing: 'ease-in', fill: 'forwards' })
    .onfinish = function () { finir(); this.cancel(); };
}

function brancherDialogs() {
  const dlg = $('#fiche');
  dlg.addEventListener('click', ev => { if (ev.target === dlg) fermerFiche(); });
  dlg.addEventListener('cancel', ev => { ev.preventDefault(); fermerFiche(); });
  dlg.addEventListener('keydown', ev => {
    if (!galerieAller) return;
    if (ev.key === 'ArrowLeft') { ev.preventDefault(); galerieAller(-1); }
    else if (ev.key === 'ArrowRight') { ev.preventDefault(); galerieAller(1); }
  });
}
