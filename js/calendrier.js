/* Saison NE · Calendrier des saisons (tableau) */
'use strict';

/* ---------------------------------------------------------------
   3. Calendrier
   --------------------------------------------------------------- */
function renderChipsCalendrier() {
  const options = [['tout', 'Tout'], ...ORDRE_CAT.map(c => [c, CATEGORIES[c].nom])];
  $('#cal-chips').replaceChildren(...options.map(([id, label]) => h('button', {
    class: 'chip', type: 'button', 'aria-pressed': String(state.calCat === id),
    onclick: () => { state.calCat = id; renderChipsCalendrier(); renderCalendrier(); },
  }, label)));
}

let calVu = false;
function pousserBarres(seulementColonne) {
  if (REDUCE) return;
  const lignes = [...document.querySelectorAll('#cal tbody tr[data-id]')];
  lignes.forEach((tr, i) => {
    const barres = seulementColonne ? tr.querySelectorAll('td.col-now .c') : tr.querySelectorAll('.c');
    barres.forEach(b => {
      const col = b.parentElement.cellIndex;
      b.animate([{ transform: 'scaleX(0)', opacity: 0.3 }, { transform: 'scaleX(1)', opacity: 1 }],
        { duration: seulementColonne ? 380 : 520, delay: seulementColonne ? Math.min(i * 8, 300) : Math.min(i * 10, 500) + col * 22, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' });
    });
  });
}

/** Périodes d'une liste de mois, en tenant compte du passage décembre → janvier */
function plagesMois(mois) {
  if (!mois.length) return [];
  if (mois.length >= 12) return ['toute l’année'];
  const dans = m => mois.includes(m);
  const suivant = m => m % 12 + 1;
  const res = [];
  for (let m = 1; m <= 12; m++) {
    if (!dans(m) || dans(m === 1 ? 12 : m - 1)) continue;   // pas un début de période
    let fin = m;
    while (dans(suivant(fin))) fin = suivant(fin);
    res.push(fin === m ? 'en ' + MOIS[m - 1] : deMois(m) + ' à ' + MOIS[fin - 1]);
  }
  return res;
}
/** Texte pour lecteurs d'écran, ex. « frais de juillet à août » */
function resumeSaison(p) {
  const morceaux = [];
  if (p.f.length) morceaux.push('frais ' + plagesMois(p.f).join(' et '));
  if (p.s.length) morceaux.push('de garde ' + plagesMois(p.s).join(' et '));
  return morceaux.length ? morceaux.join(' ; ') : 'pas de production suisse';
}

/** Catégories repliées par le visiteur (bouton dans l'en-tête de catégorie) */
const calReplie = new Set();

function enTeteCategorie(cat, items, peutReplier, replie) {
  const n = items.length;
  const dispo = items.filter(p => etat(p, state.mois)).length;
  const contenu = [
    h('span', { class: 'g-nom' }, CATEGORIES[cat].nom),
    h('span', { class: 'g-n' }, `${n} produit${n > 1 ? 's' : ''} · ${dispo} en ${MOIS[state.mois - 1]}`),
  ];
  const cellule = peutReplier
    ? h('button', {
      class: 'g-btn', type: 'button', 'aria-expanded': String(!replie),
      onclick: () => {
        if (calReplie.has(cat)) calReplie.delete(cat); else calReplie.add(cat);
        renderCalendrier();
        const btn = $(`#cal tbody[data-cat="${cat}"] .g-btn`);
        if (btn) btn.focus();
      },
    }, h('span', { class: 'g-chevron', 'aria-hidden': 'true' }), contenu)
    : h('span', { class: 'g-btn' }, contenu);
  return h('tr', { class: 'group' }, h('th', { colspan: '13', scope: 'rowgroup' }, cellule));
}

function renderCalendrier(changementMois) {
  const table = $('#cal');
  table.style.setProperty('--m', state.mois);
  if (!table.querySelector('colgroup')) {
    table.tHead.before(h('colgroup', null, h('col', { class: 'c-nom' }), MOIS.map(() => h('col'))));
  }
  table.tHead.replaceChildren(h('tr', null,
    h('th', { scope: 'col' }, 'Produit'),
    // Abréviation à l'écran (initiale sur téléphone), nom complet pour les lecteurs d'écran
    MOIS_COURT.map((m, i) => h('th', { scope: 'col', abbr: MOIS[i], class: i + 1 === state.mois ? 'col-now' : null },
      h('span', { class: 'm3', 'aria-hidden': 'true' }, m),
      h('span', { class: 'm1', 'aria-hidden': 'true' }, m[0].toUpperCase()),
      h('span', { class: 'visually-hidden' }, MOIS[i])))));

  const q = normalise(state.calRecherche.trim());
  const groupes = [];
  for (const cat of ORDRE_CAT) {
    if (state.calCat !== 'tout' && state.calCat !== cat) continue;
    const items = PRODUITS.filter(p => p.cat === cat && (!q || normalise(p.nom).includes(q)))
      .sort((a, b) => a.nom.localeCompare(b.nom, 'fr'));
    if (!items.length) continue;
    // Replier n'a de sens que si plusieurs catégories sont affichées, sans recherche en cours
    const peutReplier = state.calCat === 'tout' && !q;
    const replie = peutReplier && calReplie.has(cat);
    const lignes = items.map(p => {
      const ouvrir = ev => ouvrirFiche(p.id, ev && ev.currentTarget);
      return h('tr', {
        tabindex: '0', 'data-id': p.id, onclick: ouvrir, hidden: replie,
        onkeydown: ev => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); ouvrir(); } },
      },
        h('th', { scope: 'row' }, h('span', { class: 'p-nom' }, illu(p, 'ill-row'), p.nom,
          h('span', { class: 'visually-hidden' }, ' : ' + resumeSaison(p)))),
        MOIS.map((nom, i) => {
          const e = etat(p, i + 1);
          // Mois consécutifs dans le même état : une seule barre continue (arrondie au début et à la fin)
          const bord = e ? [i === 0 || etat(p, i) !== e ? 'deb' : '', i === 11 || etat(p, i + 2) !== e ? 'fin' : ''].join(' ') : '';
          return h('td', { class: i + 1 === state.mois ? 'col-now' : null },
            e ? h('span', { class: `c ${e} ${bord}` }) : null,
            h('span', { class: 'visually-hidden' }, e ? (e === 'f' ? 'frais' : 'de garde') : 'pas de production suisse'));
        }));
    });
    groupes.push(h('tbody', { 'data-cat': cat }, enTeteCategorie(cat, items, peutReplier, replie), lignes));
  }
  if (!groupes.length) {
    const toutAfficher = () => {
      state.calRecherche = ''; state.calCat = 'tout';
      $('#cal-search').value = '';
      renderChipsCalendrier(); renderCalendrier();
      $('#cal-search').focus();
    };
    const quoi = state.calRecherche.trim() ? `à « ${state.calRecherche.trim()} »` : 'à ce filtre';
    groupes.push(h('tbody', null, h('tr', null, h('td', { colspan: '13', class: 'cal-empty' },
      h('p', null, `Aucun produit ne correspond ${quoi}${state.calCat !== 'tout' ? ' dans les ' + CATEGORIES[state.calCat].nom.toLowerCase() : ''}.`),
      h('button', { class: 'btn ghost', type: 'button', onclick: toutAfficher }, 'Tout afficher')))));
  }
  table.querySelectorAll('tbody').forEach(tb => tb.remove());
  table.append(...groupes);
  if (changementMois && calVu) pousserBarres(true);
}
