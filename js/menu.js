/* Saison NE · Menu des sections
   Ordinateur (1100 px et plus) : menu fixe à gauche, toujours visible.
   Tablette et téléphone : le même menu devient un tiroir, ouvert par le bouton « Menu ».
   La section en cours (aria-current) est mise à jour par suivreSections() dans app.js. */
'use strict';

const MENU_LARGE = window.matchMedia('(min-width: 1100px)');
let menuOuvert = false;

/** Fait glisser la marque jaune à côté du lien de la section en cours. */
function placerMarque() {
  const marque = document.getElementById('menu-marque');
  if (!marque) return;
  const actif = document.querySelector('.menu-nav a[aria-current="true"]');
  if (!actif || !actif.offsetParent) { marque.style.opacity = '0'; return; }
  const haut = actif.getBoundingClientRect().top - marque.parentNode.getBoundingClientRect().top;
  marque.style.opacity = '1';
  marque.style.height = actif.offsetHeight + 'px';
  marque.style.transform = `translateY(${haut}px)`;
}

function focusablesDuMenu(menu) {
  return [...menu.querySelectorAll('a[href], button:not([disabled])')].filter(el => el.offsetParent !== null);
}

function ouvrirMenu() {
  if (menuOuvert || MENU_LARGE.matches) return;
  const menu = document.getElementById('menu');
  const fond = document.getElementById('menu-fond');
  menuOuvert = true;
  menu.setAttribute('role', 'dialog');
  menu.setAttribute('aria-modal', 'true');
  menu.setAttribute('aria-label', 'Menu des sections');
  fond.hidden = false;
  document.documentElement.classList.add('menu-ouvert');   // bloque le défilement de la page derrière
  document.getElementById('menu-btn').setAttribute('aria-expanded', 'true');
  menu.classList.add('ouvert');
  requestAnimationFrame(() => fond.classList.add('ouvert'));
  const actif = menu.querySelector('.menu-nav a[aria-current="true"]') || menu.querySelector('.menu-nav a');
  actif.focus({ preventScroll: true });
  placerMarque();
}

/** rendreFocus = false quand on ferme en suivant un lien : le focus va alors à la section visée. */
function fermerMenu(rendreFocus = true) {
  if (!menuOuvert) return;
  const menu = document.getElementById('menu');
  const fond = document.getElementById('menu-fond');
  menuOuvert = false;
  menu.classList.remove('ouvert');
  menu.removeAttribute('role'); menu.removeAttribute('aria-modal'); menu.removeAttribute('aria-label');
  fond.classList.remove('ouvert');
  setTimeout(() => { if (!menuOuvert) fond.hidden = true; }, REDUCE ? 0 : 300);
  document.documentElement.classList.remove('menu-ouvert');
  const bouton = document.getElementById('menu-btn');
  bouton.setAttribute('aria-expanded', 'false');
  if (rendreFocus) bouton.focus();
}

function brancherMenu() {
  const menu = document.getElementById('menu');
  const bouton = document.getElementById('menu-btn');
  if (!menu || !bouton) return;

  bouton.addEventListener('click', () => (menuOuvert ? fermerMenu() : ouvrirMenu()));
  document.getElementById('menu-fermer').addEventListener('click', () => fermerMenu());
  document.getElementById('menu-fond').addEventListener('click', () => fermerMenu());

  // Un lien choisi dans le tiroir : on ferme, puis le navigateur suit l'ancre (scroll-padding-top respecté).
  menu.querySelectorAll('.menu-nav a').forEach(a => a.addEventListener('click', () => {
    if (!menuOuvert) return;
    fermerMenu(false);
    const cible = document.querySelector(a.getAttribute('href'));
    if (!cible) return;
    if (!cible.hasAttribute('tabindex')) cible.setAttribute('tabindex', '-1');
    setTimeout(() => cible.focus({ preventScroll: true }), 0);
  }));

  // Échap ferme ; Tab tourne dans le tiroir tant qu'il est ouvert.
  document.addEventListener('keydown', ev => {
    if (!menuOuvert) return;
    if (ev.key === 'Escape') { ev.preventDefault(); fermerMenu(); return; }
    if (ev.key !== 'Tab') return;
    const f = focusablesDuMenu(menu);
    if (!f.length) return;
    const premier = f[0], dernier = f[f.length - 1];
    if (!menu.contains(document.activeElement)) { ev.preventDefault(); premier.focus(); }
    else if (ev.shiftKey && document.activeElement === premier) { ev.preventDefault(); dernier.focus(); }
    else if (!ev.shiftKey && document.activeElement === dernier) { ev.preventDefault(); premier.focus(); }
  });

  // Fenêtre agrandie avec le tiroir ouvert : on le referme, le menu fixe prend le relais.
  const auChangement = () => { if (MENU_LARGE.matches) fermerMenu(false); placerMarque(); };
  if (MENU_LARGE.addEventListener) MENU_LARGE.addEventListener('change', auChangement);
  else if (MENU_LARGE.addListener) MENU_LARGE.addListener(auChangement);
  addEventListener('resize', placerMarque);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(placerMarque);
}
