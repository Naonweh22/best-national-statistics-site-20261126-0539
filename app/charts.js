// NusaStat — charts.js
// Grafik SVG buatan tangan, tanpa pustaka. Dua jenis grafik:
// barChart (batang vertikal) dan lineChart (garis + titik).
// Keduanya mengembalikan string SVG yang aman disisipkan ke halaman.

function fmt(value) {
  return String(value).replace('.', ',');
}

function niceMax(values) {
  const max = Math.max(...values);
  if (max <= 0) return 1;
  const step = Math.pow(10, Math.floor(Math.log10(max)));
  return Math.ceil(max / step) * step;
}

export function barChart({ data, unit = '', color = '#0f766e', height = 220 }) {
  const w = 560;
  const h = height;
  const padL = 44;
  const padB = 30;
  const padT = 18;
  const max = niceMax(data.map((d) => d.value));
  const innerW = w - padL - 12;
  const innerH = h - padT - padB;
  const slot = innerW / data.length;
  const barW = Math.min(52, slot * 0.6);
  let bars = '';
  data.forEach((d, i) => {
    const bh = (d.value / max) * innerH;
    const x = padL + i * slot + (slot - barW) / 2;
    const y = padT + innerH - bh;
    bars += `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${bh.toFixed(1)}" rx="4" fill="${color}"><title>${d.label}: ${fmt(d.value)}${unit}</title></rect>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(y - 6).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#134e4a">${fmt(d.value)}</text>`;
    bars += `<text x="${(x + barW / 2).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#475569">${d.label}</text>`;
  });
  const grid = [0.5, 1].map((f) => {
    const y = padT + innerH * (1 - f);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - 12}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#94a3b8">${fmt((max * f).toFixed(1))}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik batang" style="width:100%;height:auto;display:block">${grid}<line x1="${padL}" y1="${padT + innerH}" x2="${w - 12}" y2="${padT + innerH}" stroke="#cbd5e1" stroke-width="1"/>${bars}</svg>`;
}

export function lineChart({ data, unit = '', color = '#b45309', height = 220 }) {
  const w = 560;
  const h = height;
  const padL = 44;
  const padB = 30;
  const padT = 22;
  const values = data.map((d) => d.value);
  let min = Math.min(...values);
  let max = Math.max(...values);
  if (max === min) { max += 1; min -= 1; }
  const pad = (max - min) * 0.15;
  min -= pad;
  max += pad;
  const innerW = w - padL - 16;
  const innerH = h - padT - padB;
  const xAt = (i) => padL + (i / (data.length - 1)) * innerW;
  const yAt = (v) => padT + innerH - ((v - min) / (max - min)) * innerH;
  const points = data.map((d, i) => `${xAt(i).toFixed(1)},${yAt(d.value).toFixed(1)}`).join(' ');
  const grid = [0.25, 0.5, 0.75].map((f) => {
    const v = min + (max - min) * f;
    const y = yAt(v);
    return `<line x1="${padL}" y1="${y.toFixed(1)}" x2="${w - 16}" y2="${y.toFixed(1)}" stroke="#e2e8f0" stroke-width="1"/><text x="${padL - 6}" y="${(y + 4).toFixed(1)}" text-anchor="end" font-size="11" fill="#94a3b8">${fmt(v.toFixed(2))}</text>`;
  }).join('');
  let dots = '';
  data.forEach((d, i) => {
    dots += `<circle cx="${xAt(i).toFixed(1)}" cy="${yAt(d.value).toFixed(1)}" r="4.5" fill="${color}" stroke="#fff" stroke-width="2"><title>${d.label}: ${fmt(d.value)}${unit}</title></circle>`;
    dots += `<text x="${xAt(i).toFixed(1)}" y="${(yAt(d.value) - 10).toFixed(1)}" text-anchor="middle" font-size="12" font-weight="600" fill="#134e4a">${fmt(d.value)}</text>`;
    dots += `<text x="${xAt(i).toFixed(1)}" y="${(h - 10).toFixed(1)}" text-anchor="middle" font-size="12" fill="#475569">${d.label}</text>`;
  });
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Grafik garis" style="width:100%;height:auto;display:block">${grid}<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>${dots}</svg>`;
}
