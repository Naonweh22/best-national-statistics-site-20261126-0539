// NusaStat — data.js
// Semua angka dari Badan Pusat Statistik (BPS) dan Bank Indonesia.
// Tahun acuan 2024 kecuali disebutkan lain. Jangan menambah angka baru
// tanpa sumber yang terverifikasi.

export const META = {
  name: 'NusaStat',
  tagline: 'Statistik Indonesia',
  updated: 'Data 2024 · Diperbarui November 2026',
};

export const POPULATION = {
  total2024: 281.6,
  total2025: 284.44,
  growthPct: 1.04,
  worldRank: 4,
  landAreaKm2: '1.890.179,78',
  islands: 17380,
  series: [
    { year: 2020, value: 270.2 },
    { year: 2021, value: 272.2 },
    { year: 2022, value: 275.8 },
    { year: 2023, value: 278.7 },
    { year: 2024, value: 281.6 },
  ],
  provinces: [
    { name: 'Jawa Barat', value: 50.35 },
    { name: 'Jawa Timur', value: 41.81 },
    { name: 'Jawa Tengah', value: 37.89 },
    { name: 'Sumatera Utara', value: 15.59 },
    { name: 'Banten', value: 12.43 },
  ],
};

export const ECONOMY = {
  gdpRpTrillion: '22.139,0',
  gdpGrowth2024: 5.03,
  gdpGrowth2023: 5.05,
  gdpPerCapitaRp: '78,6 juta',
  gdpPerCapitaUsd: '4.960,3',
  gdpUsdTrillion: 1.4,
  growthSeries: [
    { year: 2020, value: -2.07 },
    { year: 2021, value: 3.7 },
    { year: 2022, value: 5.31 },
    { year: 2023, value: 5.05 },
    { year: 2024, value: 5.03 },
  ],
  exportsUsdB: 264.7,
  importsUsdB: 233.66,
  surplusUsdB: 31.04,
  reservesUsdB: 155.7,
};

export const PRICES = {
  inflationDec2024: 1.57,
  biRateDec2024: 6.0,
  inflationSeries: [
    { year: 2020, value: 1.68 },
    { year: 2021, value: 1.87 },
    { year: 2022, value: 5.51 },
    { year: 2023, value: 2.61 },
    { year: 2024, value: 1.57 },
  ],
};

export const LABOUR = {
  tptAug2024: 4.91,
  tptAug2023: 5.32,
  unemployedMillions: 7.47,
  tpak: 70.63,
  workingAgeMillions: 215.37,
  avgWageRp: '3,27 juta',
  tptSeries: [
    { year: 2019, value: 5.23 },
    { year: 2020, value: 7.07 },
    { year: 2021, value: 6.49 },
    { year: 2022, value: 5.86 },
    { year: 2023, value: 5.32 },
    { year: 2024, value: 4.91 },
  ],
};

export const POVERTY = {
  sep2024: 8.57,
  mar2024: 9.03,
  extreme2024: 0.83,
  gini2024: 0.379,
  gini2023: 0.388,
  marchSeries: [
    { year: 2020, value: 9.78 },
    { year: 2021, value: 10.14 },
    { year: 2022, value: 9.54 },
    { year: 2023, value: 9.36 },
    { year: 2024, value: 9.03 },
  ],
};

export const SOURCES = {
  bps: 'Badan Pusat Statistik (BPS)',
  bi: 'Bank Indonesia',
  sakernas: 'BPS — Sakernas Agustus 2024',
};
