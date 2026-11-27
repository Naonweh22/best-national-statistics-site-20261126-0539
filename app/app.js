// NusaStat — app.js
// Router hash + boot. Rute: #/ beranda, #/penduduk, #/ekonomi,
// #/harga, #/kerja, #/kemiskinan, #/tentang. Setiap rute dirender
// dari views.js ke <main id="view"> dan menandai tautan aktif.

import { viewBeranda, viewPenduduk, viewEkonomi, viewHarga, viewKerja, viewKemiskinan, viewTentang } from './views.js';

const ROUTES = {
  '': { render: viewBeranda, title: 'NusaStat — Statistik Indonesia' },
  '/penduduk': { render: viewPenduduk, title: 'Penduduk — NusaStat' },
  '/ekonomi': { render: viewEkonomi, title: 'Ekonomi — NusaStat' },
  '/harga': { render: viewHarga, title: 'Harga — NusaStat' },
  '/kerja': { render: viewKerja, title: 'Ketenagakerjaan — NusaStat' },
  '/kemiskinan': { render: viewKemiskinan, title: 'Kemiskinan — NusaStat' },
  '/tentang': { render: viewTentang, title: 'Tentang — NusaStat' },
};

function currentRoute() {
  const hash = window.location.hash || '#/';
  const path = hash.slice(1);
  return ROUTES[path] ? path : '';
}

export function render() {
  const path = currentRoute();
  const route = ROUTES[path];
  const view = document.getElementById('view');
  view.innerHTML = route.render();
  document.title = route.title;
  document.querySelectorAll('nav a').forEach((a) => {
    const href = a.getAttribute('href');
    a.classList.toggle('aktif', href === `#${path}` || (path === '' && href === '#/'));
    if (a.classList.contains('aktif')) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', render);
render();
