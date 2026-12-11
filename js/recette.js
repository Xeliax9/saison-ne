/* Saison NE · Recette de la semaine */
'use strict';

/* ---------------------------------------------------------------
   2. Recette
   --------------------------------------------------------------- */
let filtreIdees = 'tout';

const FILTRES_IDEES = [
  ['tout', 'Tout', () => true],
  ['rapide', '20 min ou moins', x => x.temps <= 20],
  ['sale', 'Salé', x => !x.sucre],
  ['sucre', 'Sucré', x => Boolean(x.sucre)],
];

function produitsRecette(recette) {
  const prods = [], vus = new Set();
  for (const ing of recette.ingredients) {
    if (ing.p && P[ing.p] && !vus.has(ing.p)) { vus.add(ing.p); prods.push(P[ing.p]); }
  }
  return prods;
}

function carteIdee(x, hebdo) {
  const estHebdo = x.id === hebdo.id && state.mois === MOIS_ACTUEL;
  const prods = produitsRecette(x);
  const apercu = prods.slice(0, 4);
  const reste = prods.length - apercu.length;
  const resume = apercu.map(p => p.nom).join(', ') + (reste > 0 ? ', …' : '') + (!x.vege ? ' · version végé' : '');

  return h('button', {
    type: 'button',
    class: 'idea-card' + (estHebdo ? ' hebdo' : ''),
    onclick: () => {
      state.recetteId = x.id;
      renderRecette(true);
      $('#recette').scrollIntoView({ behavior: REDUCE ? 'auto' : 'smooth' });
    },
  },
    h('span', { class: 'idea-top' },
      h('span', { class: 'idea-illus', 'aria-hidden': 'true' },
        apercu.map(p => illu(p, 'ill-idea')),
        reste > 0 ? h('span', { class: 'idea-plus' }, '+' + reste) : null),
      h('span', { class: 'idea-badges' },
        estHebdo ? h('span', { class: 'idea-tag hebdo' }, 'Cette semaine')
          : x.sucre ? h('span', { class: 'idea-tag sucre' }, 'Sucré') : null,
        h('span', { class: 'idea-temps' }, x.temps + ' min'))),
    h('span', { class: 'idea-corps' },
      h('span', { class: 'idea-nom' }, x.titre),
      h('span', { class: 'idea-bas' },
        h('span', { class: 'idea-prods' }, resume),
        h('span', { class: 'idea-fleche', 'aria-hidden': 'true' },
          s('svg', { viewBox: '0 0 24 24', width: '16', height: '16', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.4', 'stroke-linecap': 'round', 'stroke-linejoin': 'round' },
            s('path', { d: 'M5 12h14M13 6l6 6-6 6' }))))));
}

function construireAutres(autres, hebdo) {
  if (!autres.length) return null;
  const nomMois = MOIS[state.mois - 1];
  const dispo = autres.length >= 5
    ? FILTRES_IDEES
        .map(([id, label, fn]) => [id, label, fn, autres.filter(fn).length])
        .filter(([id, , , n]) => id === 'tout' || (n > 0 && n < autres.length))
    : [];
  if (!dispo.some(([id]) => id === filtreIdees)) filtreIdees = 'tout';

  const conteneur = h('div', { class: 'more', id: 'autres-idees' });
  const maj = () => {
    const fn = (FILTRES_IDEES.find(([id]) => id === filtreIdees) || FILTRES_IDEES[0])[2];
    const visibles = autres.filter(fn);
    conteneur.replaceChildren(
      h('div', { class: 'more-head' },
        h('div', { class: 'more-titles' },
          h('h3', { class: 'more-title' },
            `Autres idées pour ${nomMois}`,
            h('span', { class: 'more-count' }, String(autres.length))),
          h('p', { class: 'more-sub' }, 'Pas tenté par cette recette ? Choisissez-en une autre pour afficher ses ingrédients et sa préparation.')),
        dispo.length > 1 ? h('div', { class: 'chips', role: 'group', 'aria-label': 'Filtrer les autres idées' },
          dispo.map(([id, label, , n]) => h('button', {
            class: 'chip', type: 'button', 'aria-pressed': String(filtreIdees === id),
            onclick: () => { filtreIdees = id; maj(); },
          }, label, h('span', { class: 'n' }, String(n))))) : null),
      h('div', { class: 'idea-grid' }, visibles.map(x => carteIdee(x, hebdo))));
  };
  maj();
  return conteneur;
}

function renderRecette(transition) {
  const box = $('#recipe');
  const hebdo = recetteDeLaSemaine();
  const liste = recettesDuMois(state.mois);
  let r = RECETTES.find(x => x.id === state.recetteId);
  if (!r) r = state.mois === MOIS_ACTUEL ? hebdo : liste[0];
  const facteur = state.personnes / 2;
  const nomMois = MOIS[state.mois - 1];
  const deSaison = r.ingredients.filter(i => i.p && etat(P[i.p], state.mois)).length;
  const autres = liste.filter(x => x.id !== r.id);
  const estHebdoActif = r.id === hebdo.id && state.mois === MOIS_ACTUEL;

  const flecheBas = s('svg', { viewBox: '0 0 24 24', width: '15', height: '15', fill: 'none', stroke: 'currentColor', 'stroke-width': '2.5', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true' },
    s('path', { d: 'M12 5v14M6 13l6 6 6-6' }));

  const titre = h('div', { class: 'recipe-title' },
    h('div', null,
      h('div', { class: 'recipe-kicker' },
        h('span', { class: 'flag' }, estHebdoActif ? `Semaine ${SEMAINE}` : `Idée pour ${nomMois}`),
        autres.length ? h('a', { class: 'more-jump', href: '#autres-idees' },
          `${autres.length} autre${autres.length > 1 ? 's' : ''} idée${autres.length > 1 ? 's' : ''} pour ${nomMois}`, flecheBas) : null,
        !estHebdoActif && state.mois === MOIS_ACTUEL ? h('button', {
          type: 'button', class: 'more-jump ghost',
          onclick: () => { state.recetteId = null; renderRecette(true); },
        }, 'Recette de la semaine') : null),
      h('h3', null, r.titre),
      h('ul', { class: 'facts' },
        h('li', null, h('strong', null, r.temps + ' min')),
        h('li', null, r.budget),
        r.vege ? h('li', null, 'Végétarien') : h('li', null, 'Version végé possible'),
        h('li', null, `${deSaison} produit${deSaison > 1 ? 's' : ''} de saison en ${nomMois}`))),
    h('div', { class: 'portions', role: 'group', 'aria-label': 'Nombre de personnes' },
      [2, 4].map(n => h('button', {
        type: 'button', 'aria-pressed': String(state.personnes === n),
        onclick: () => { state.personnes = n; renderRecette(); },
      }, `${n} personnes`))));

  const ingredients = h('div', { class: 'recipe-body' },
    h('h4', null, 'Ingrédients'),
    h('ul', { class: 'ing' }, r.ingredients.map(ing => {
      const l = ligneIngredient(ing, facteur);
      const p = ing.p && P[ing.p];
      const e = p ? etat(p, state.mois) : undefined;
      return h('li', null,
        h('span', { class: 'q' }, l.q || ''),
        h('span', { class: 'name' }, p ? illu(p, 'ill-ing') : null,
          p ? h('button', { class: 'linkish', type: 'button', style: 'font-weight:500', onclick: ev => ouvrirFiche(p.id, ev.currentTarget) }, l.n) : l.n),
        p ? h('span', { class: 'state ' + (e || 'h') }, ETAT_TXT[e]) : h('span'));
    })));

  const etapes = h('div', { class: 'recipe-body' },
    h('h4', null, 'Préparation'),
    h('ol', { class: 'steps' }, r.etapes.map((t, i) => h('li', null, h('button', { type: 'button', class: 'step', 'aria-pressed': 'false', onclick: ev => cocher(ev.currentTarget) },
      h('span', { class: 'step-num', 'aria-hidden': 'true' }, String(i + 1)),
      h('span', { class: 'step-body' }, h('span', { class: 'step-txt' }, t)))))),
    h('p', { class: 'note' }, 'Cliquez sur une étape pour la barrer quand elle est faite.'),
    h('div', { class: 'tip' }, 'Conseil : ' + r.astuce),
    h('p', { style: 'margin:16px 0 0' }, h('a', { href: '#ou-acheter' }, 'Où trouver ces produits près de chez vous')));

  const plus = construireAutres(autres, hebdo);

  const remplir = () => box.replaceChildren(...[titre, ingredients, etapes, plus].filter(Boolean));
  if (transition && !REDUCE && box.firstChild && box.animate) {
    box.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: 'forwards' }).onfinish = function () {
      remplir(); this.cancel(); box.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, easing: 'ease-out' });
    };
  } else remplir();
}

function cocher(btn) {
  const fait = btn.getAttribute('aria-pressed') !== 'true';
  btn.setAttribute('aria-pressed', String(fait));
}
