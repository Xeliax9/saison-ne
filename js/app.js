/* Saison NE · Démarrage du site et animations au défilement */
'use strict';

/* ---------------------------------------------------------------
   Navigation : section en cours dans la barre du haut
   --------------------------------------------------------------- */
function animerAuPassage() {
  if (!('IntersectionObserver' in window)) { calVu = carteVue = true; return; }
  const obs = new IntersectionObserver(entries => entries.forEach(en => {
    if (!en.isIntersecting) return;
    obs.unobserve(en.target);
    if (en.target.id === 'cal') { construireCalendrier(); calVu = true; pousserBarres(false); }
    if (en.target.id === 'map') { construireLieux(); carteVue = true; tomberEpingles(); }
    if (en.target.classList.contains('block-head')) en.target.classList.add('vu');
  }), { threshold: 0.2 });
  obs.observe($('#cal')); obs.observe($('#map'));
  document.querySelectorAll('.block-head').forEach(b => obs.observe(b));
}

function suivreProgression() {
  const barre = $('#progress');
  const maj = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    barre.style.transform = `scaleX(${max > 0 ? Math.min(1, scrollY / max) : 0})`;
  };
  addEventListener('scroll', maj, { passive: true }); addEventListener('resize', maj); maj();
}

function suivreSections() {
  if (!('IntersectionObserver' in window)) return;
  const liens = [...document.querySelectorAll('.nav a')];
  const obs = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      liens.forEach(a => a.setAttribute('aria-current', String(a.getAttribute('href') === '#' + en.target.id)));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  document.querySelectorAll('main section[id]').forEach(sec => obs.observe(sec));
}

/* ---------------------------------------------------------------
   Démarrage
   --------------------------------------------------------------- */
function brancherBoutonAnim() {
  const b = document.getElementById('anim-toggle'); if (!b) return;
  const maj = () => b.setAttribute('aria-pressed', String(!REDUCE));
  maj();
  b.addEventListener('click', () => {
    REDUCE = !REDUCE;
    try { localStorage.setItem('saison-anim', REDUCE ? 'off' : 'on'); } catch (e) {}
    document.documentElement.classList.toggle('anim', !REDUCE);
    document.documentElement.classList.toggle('calme', REDUCE);
    maj();
  });
}

/* Le bas de page (calendrier : ~1 000 cases ; carte et lieux) est construit après le haut,
   pour que la première image et les animations d'entrée ne soient pas ralenties. */
const bas = { cal: false, lieux: false };
function construireCalendrier() {
  if (bas.cal) return; bas.cal = true;
  renderChipsCalendrier(); renderCalendrier();
}
function construireLieux() {
  if (bas.lieux) return; bas.lieux = true;
  renderChipsLieux(); brancherCommune(); renderCarte(); renderListeLieux();
}
function construireBas() { construireCalendrier(); construireLieux(); }

function preparerBas() {
  // Lien vers une section (#calendrier, #ou-acheter…) : tout construire avant le saut
  document.addEventListener('click', ev => {
    const a = ev.target.closest && ev.target.closest('a[href^="#"]');
    if (a) construireBas();
  }, true);
  if (location.hash) {
    // Adresse avec #section : le navigateur a sauté vers la section avant que le contenu
    // au-dessus soit construit ; on y retourne une fois la page complète.
    construireBas();
    const cible = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (cible) requestAnimationFrame(() => cible.scrollIntoView({ behavior: 'instant' }));
    return;
  }
  // Sinon : à l'approche au défilement, ou quand le navigateur est libre après les animations d'entrée
  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(entries => entries.forEach(en => {
      if (!en.isIntersecting) return;
      obs.unobserve(en.target);
      if (en.target.id === 'calendrier') construireCalendrier(); else construireLieux();
    }), { rootMargin: '900px 0px' });
    obs.observe($('#calendrier')); obs.observe($('#ou-acheter'));
  }
  const libre = (fn, delai) => setTimeout(() => 'requestIdleCallback' in window ? requestIdleCallback(fn, { timeout: 1500 }) : fn(), delai);
  libre(construireCalendrier, REDUCE ? 200 : 1400);
  libre(construireLieux, REDUCE ? 400 : 1800);
}

function demarrer() {
  document.documentElement.classList.toggle('anim', !REDUCE);
  document.documentElement.classList.toggle('calme', REDUCE);
  brancherBoutonAnim();
  animerTitre(MOIS[state.mois - 1], true);
  renderSemaine(); renderChipsCategories(); renderAccroche(); renderPlanche(true); renderVedettes(true); renderRail();
  decalageEntree = 0;
  renderRecette();
  brancherDialogs(); suivreSections(); animerAuPassage(); suivreProgression();
  preparerBas();
  requestAnimationFrame(() => placerPastille(false));
  addEventListener('resize', () => placerPastille(false));

  let redim;
  window.addEventListener('resize', () => { clearTimeout(redim); redim = setTimeout(ajusterTitre, 100); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(ajusterTitre);
  $('#prev-month').addEventListener('click', () => setMois(state.mois === 1 ? 12 : state.mois - 1));
  $('#next-month').addEventListener('click', () => setMois(state.mois === 12 ? 1 : state.mois + 1));
  let attente;
  $('#cal-search').addEventListener('input', ev => {
    clearTimeout(attente);
    attente = setTimeout(() => { state.calRecherche = ev.target.value; renderCalendrier(); }, 120);
  });

}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', demarrer);
else demarrer();
