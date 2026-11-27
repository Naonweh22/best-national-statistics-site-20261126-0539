# NusaStat — Statistik Indonesia

[![Bounty](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Naonweh22/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)
[![Reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Naonweh22/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539)

Situs statistik nasional tentang Indonesia, dibuat untuk [bounty make.fun “Make the best national statistics site”](https://make.fun/bounty/best-national-statistics-site-20261126-0539).

## Isi

NusaStat merangkum statistik resmi Indonesia 2024 dalam Bahasa Indonesia:

- **Beranda** — ringkasan enam angka utama dan tautan ke semua bagian.
- **Penduduk** — 281,6 juta jiwa, pertumbuhan 2020–2024, lima provinsi terpadat.
- **Ekonomi** — PDB Rp22.139,0 triliun, pertumbuhan 5,03%, perdagangan dan cadangan devisa.
- **Harga** — inflasi Desember 2020–2024 dan BI Rate 6,00%.
- **Ketenagakerjaan** — TPT 4,91%, TPAK 70,63%, upah rata-rata Rp3,27 juta/bulan.
- **Kemiskinan** — 8,57% (Sep 2024), kemiskinan ekstrem 0,83%, rasio Gini 0,379.
- **Tentang** — sumber data dan cara situs dibuat.

Setiap angka menampilkan sumber (BPS / Bank Indonesia) dan tahunnya.

## Cara menjalankan

Situs statis tanpa build step — cukup sajikan `app/` dengan server HTTP statis apa pun:

```sh
python3 -m http.server --directory app 8080
```

Lalu buka http://localhost:8080. Semua rute memakai hash (`#/penduduk`, `#/ekonomi`, dan seterusnya) dan bekerja di desktop maupun ponsel. Tidak ada permintaan jaringan.

## Struktur

- `app/index.html` — kerangka halaman dan navigasi
- `app/style.css` — tampilan (teal + amber, serif display)
- `app/data.js` — semua angka, dengan sumber dan tahun
- `app/charts.js` — grafik SVG buatan tangan (batang dan garis)
- `app/views.js` — template tiap halaman
- `app/app.js` — router hash dan boot
- `main.ts` — menyalin `app/` dan `screenshots/` ke output dan menulis `dossier.json`
- `vendor/makefun-frontend.ts` — pustaka dossier make.fun (tidak diubah)

## Lisensi

MIT — lihat `LICENSE`.
