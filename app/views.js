// NusaStat — views.js
// Template tiap halaman. Setiap halaman mengembalikan HTML lengkap
// untuk disisipkan ke <main id="view"> oleh router di app.js.

import { POPULATION, ECONOMY, PRICES, LABOUR, POVERTY, SOURCES } from './data.js';
import { barChart, lineChart } from './charts.js';

function srcLine(source, year) {
  return `<p class="sumber">Sumber: ${source}, ${year}</p>`;
}

function statCard(value, label, note) {
  return `<article class="card"><div class="angka">${value}</div><div class="label">${label}</div><div class="catatan">${note}</div></article>`;
}

function section(title, intro, body, source, year) {
  return `<section class="halaman"><h1>${title}</h1><p class="intro">${intro}</p>${body}${srcLine(source, year)}</section>`;
}

export function viewBeranda() {
  const cards = [
    statCard('281,6 jt', 'Penduduk 2024', 'Tumbuh 1,04% · peringkat 4 dunia'),
    statCard('Rp22.139 T', 'PDB 2024', 'Tumbuh 5,03% dari 2023'),
    statCard('1,57%', 'Inflasi Des 2024 (yoy)', 'Turun dari 2,61% pada Des 2023'),
    statCard('4,91%', 'Pengangguran Agu 2024', 'Turun dari 5,32% pada Agu 2023'),
    statCard('8,57%', 'Kemiskinan Sep 2024', 'Turun dari 9,03% pada Mar 2024'),
    statCard('US$31,04 M', 'Surplus Perdagangan 2024', 'Ekspor US$264,70 M · Impor US$233,66 M'),
  ].join('');
  const links = [
    ['#/penduduk', 'Penduduk', '281,6 juta jiwa dan sebarannya'],
    ['#/ekonomi', 'Ekonomi', 'PDB, perdagangan, dan cadangan devisa'],
    ['#/harga', 'Harga', 'Inflasi dan suku bunga acuan'],
    ['#/kerja', 'Ketenagakerjaan', 'Pengangguran, partisipasi, dan upah'],
    ['#/kemiskinan', 'Kemiskinan', 'Tingkat kemiskinan, ekstrem, dan Gini'],
  ].map(([href, t, d]) => `<a class="tautan" href="${href}"><strong>${t}</strong><span>${d}</span><span class="panah">→</span></a>`).join('');
  return `<section class="hero">
    <p class="kicker">Badan Pusat Statistik · Data 2024</p>
    <h1>Indonesia dalam angka.</h1>
    <p class="intro">NusaStat merangkum statistik resmi Indonesia — penduduk, ekonomi, harga, pekerjaan, dan kemiskinan — dalam satu tempat yang cepat dibaca di desktop maupun ponsel.</p>
    <p class="hero-meta">17.380 pulau · Luas daratan 1.890.179,78 km² · PDB per kapita Rp78,6 juta</p>
  </section>
  <section class="grid">${cards}</section>
  <section class="jelajah"><h2>Jelajahi statistik</h2><div class="daftar-tautan">${links}</div></section>
  <p class="sumber">Sumber: ${SOURCES.bps}, 2024; cadangan devisa: ${SOURCES.bi}, akhir 2024.</p>`;
}

export function viewPenduduk() {
  const series = POPULATION.series.map((d) => ({ label: String(d.year), value: d.value }));
  const short = { 'Jawa Barat': 'Jabar', 'Jawa Timur': 'Jatim', 'Jawa Tengah': 'Jateng', 'Sumatera Utara': 'Sumut', 'Banten': 'Banten' };
  const prov = POPULATION.provinces.map((d) => ({ label: short[d.name] || d.name, value: d.value }));
  const rows = POPULATION.provinces.map((p) => `<tr><td>${p.name}</td><td class="num">${p.value.toLocaleString('id-ID')}</td></tr>`).join('');
  const body = `
    <div class="grid">${statCard('281,6 jt', 'Penduduk 2024', 'Naik 1,04% dari 2023')}
    ${statCard('284,44 jt', 'Penduduk 2025', 'Proyeksi BPS')}
    ${statCard('4', 'Terbesar di dunia', 'Setelah India, Tiongkok, dan AS')}
    ${statCard('17.380', 'Pulau', 'Luas daratan 1.890.179,78 km²')}</div>
    <h2>Pertumbuhan penduduk 2020–2024</h2>
    <div class="grafik">${lineChart({ data: series, unit: ' jt' })}</div>
    <h2>Provinsi terpadat 2024 (juta jiwa)</h2>
    <div class="grafik">${barChart({ data: prov, unit: ' jt' })}</div>
    <table class="tabel"><thead><tr><th>Provinsi</th><th>Jiwa (juta)</th></tr></thead><tbody>${rows}</tbody></table>
    <p class="catatan">Tiga provinsi di Pulau Jawa — Jawa Barat, Jawa Timur, dan Jawa Tengah — menampung lebih dari 130 juta jiwa, hampir separuh penduduk Indonesia.</p>`;
  return section('Penduduk', 'Indonesia berpenduduk 281,6 juta jiwa pada 2024 dan menjadi negara terpadat keempat di dunia.', body, SOURCES.bps, '2024');
}

export function viewEkonomi() {
  const series = ECONOMY.growthSeries.map((d) => ({ label: String(d.year), value: d.value }));
  const body = `
    <div class="grid">${statCard('Rp22.139 T', 'PDB 2024', 'Sekitar US$1,40 triliun')}
    ${statCard('5,03%', 'Pertumbuhan 2024', '2023: 5,05%')}
    ${statCard('Rp78,6 jt', 'PDB per kapita', 'US$4.960,3')}
    ${statCard('US$31,04 M', 'Surplus dagang', 'Ekspor US$264,70 M')}</div>
    <h2>Pertumbuhan ekonomi 2020–2024 (%)</h2>
    <div class="grafik">${lineChart({ data: series, unit: '%' })}</div>
    <h2>Perdagangan luar negeri 2024</h2>
    <table class="tabel"><thead><tr><th>Indikator</th><th>Nilai</th></tr></thead><tbody>
    <tr><td>Ekspor</td><td class="num">US$264,70 miliar</td></tr>
    <tr><td>Impor</td><td class="num">US$233,66 miliar</td></tr>
    <tr><td>Surplus perdagangan</td><td class="num">US$31,04 miliar</td></tr>
    <tr><td>Cadangan devisa (akhir 2024)</td><td class="num">US$155,7 miliar</td></tr>
    </tbody></table>
    <p class="catatan">Cadangan devisa dicatat Bank Indonesia pada akhir 2024; angka perdagangan dari BPS.</p>`;
  return section('Ekonomi', 'Perekonomian Indonesia tumbuh 5,03% pada 2024 dengan PDB Rp22.139,0 triliun.', body, `${SOURCES.bps}; ${SOURCES.bi}`, '2024');
}

export function viewHarga() {
  const series = PRICES.inflationSeries.map((d) => ({ label: String(d.year), value: d.value }));
  const body = `
    <div class="grid">${statCard('1,57%', 'Inflasi Des 2024 (yoy)', 'Des 2023: 2,61%')}
    ${statCard('5,51%', 'Inflasi tertinggi 2022', 'Puncak seri Desember 2020–2024')}
    ${statCard('6,00%', 'BI Rate Des 2024', 'Suku bunga acuan Bank Indonesia')}</div>
    <h2>Inflasi Desember (yoy) 2020–2024 (%)</h2>
    <div class="grafik">${lineChart({ data: series, unit: '%' })}</div>
    <p class="catatan">Inflasi Desember 2024 sebesar 1,57% adalah yang terendah dalam lima tahun terakhir, turun tajam dari 5,51% pada Desember 2022.</p>`;
  return section('Harga', 'Harga-harga relatif stabil: inflasi Desember 2024 tercatat 1,57% year-on-year.', body, `${SOURCES.bps}; ${SOURCES.bi}`, '2024');
}

export function viewKerja() {
  const series = LABOUR.tptSeries.map((d) => ({ label: String(d.year), value: d.value }));
  const body = `
    <div class="grid">${statCard('4,91%', 'TPT Agu 2024', 'Turun dari 5,32% pada Agu 2023')}
    ${statCard('7,47 jt', 'Penganggur', 'Dari 215,37 jt penduduk usia kerja')}
    ${statCard('70,63%', 'TPAK', 'Tingkat partisipasi angkatan kerja')}
    ${statCard('Rp3,27 jt', 'Upah rata-rata/bulan', 'Buruh/karyawan/pegawai')}</div>
    <h2>Tingkat pengangguran terbuka, Agustus 2019–2024 (%)</h2>
    <div class="grafik">${lineChart({ data: series, unit: '%' })}</div>
    <p class="catatan">Pengangguran melonjak ke 7,07% pada Agustus 2020 di masa pandemi, lalu turun setiap tahun hingga 4,91% pada Agustus 2024 — terendah dalam seri ini.</p>`;
  return section('Ketenagakerjaan', 'Pasar kerja membaik: tingkat pengangguran terbuka 4,91% pada Agustus 2024.', body, SOURCES.sakernas, '2024');
}

export function viewKemiskinan() {
  const series = POVERTY.marchSeries.map((d) => ({ label: String(d.year), value: d.value }));
  const body = `
    <div class="grid">${statCard('8,57%', 'Kemiskinan Sep 2024', 'Mar 2024: 9,03%')}
    ${statCard('0,83%', 'Kemiskinan ekstrem 2024', 'Di bawah 1% penduduk')}
    ${statCard('0,379', 'Rasio Gini 2024', 'Membaik dari 0,388 pada 2023')}</div>
    <h2>Kemiskinan Maret 2020–2024 (%)</h2>
    <div class="grafik">${lineChart({ data: series, unit: '%' })}</div>
    <p class="catatan">Tingkat kemiskinan sempat naik ke 10,14% pada Maret 2021, lalu turun bertahap hingga 8,57% pada September 2024. Ketimpangan pendapatan juga membaik, dengan rasio Gini turun ke 0,379.</p>`;
  return section('Kemiskinan', 'Sebanyak 8,57% penduduk hidup di bawah garis kemiskinan pada September 2024.', body, SOURCES.bps, '2024');
}

export function viewTentang() {
  const body = `
    <h2>Apa itu NusaStat?</h2>
    <p>NusaStat adalah situs statistik nasional tentang Indonesia yang dibuat untuk bounty make.fun. Situs ini menyajikan angka-angka resmi dalam Bahasa Indonesia, dengan grafik yang digambar langsung dari data dan tautan yang jelas ke setiap bagian.</p>
    <h2>Dari mana datanya?</h2>
    <p>Semua angka berasal dari Badan Pusat Statistik (BPS) — Statistik Indonesia dan Survei Angkatan Kerja Nasional (Sakernas) Agustus 2024 — serta Bank Indonesia untuk cadangan devisa dan BI Rate. Setiap angka menampilkan sumber dan tahunnya di halaman masing-masing.</p>
    <h2>Bagaimana situs ini dibuat?</h2>
    <p>Situs statis tanpa build step: HTML, CSS, dan JavaScript murni di bawah <code>app/</code>. Grafik digambar sebagai SVG oleh <code>charts.js</code>, data disimpan di <code>data.js</code>, template halaman di <code>views.js</code>, dan routing hash di <code>app.js</code>. Tidak ada permintaan jaringan sama sekali.</p>
    <h2>Kontak</h2>
    <p>Dibuat oleh <strong>@naonweh22</strong> untuk bounty “Make the best national statistics site” di make.fun.</p>`;
  return section('Tentang NusaStat', 'Tentang situs ini, sumber datanya, dan cara kerjanya.', body, SOURCES.bps, '2024');
}
