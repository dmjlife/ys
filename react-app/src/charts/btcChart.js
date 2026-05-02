import { btcPriceData, cycleBands, cycles } from '../data/priceData';
import { fmt } from '../utils';

export function drawBTCChart(canvas) {
  if (!canvas) return;
  const dpr = window.devicePixelRatio || 1;
  const container = canvas.parentElement;
  const W = Math.min(container.clientWidth, 1100) || 1060;
  const H = Math.round(W * 0.50);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  const pad = { top: 30, right: 60, bottom: 70, left: 80 };
  const cW = W - pad.left - pad.right;
  const cH = H - pad.top - pad.bottom;
  const startDate = new Date(2009, 6);
  const endDate = new Date(2027, 0);
  const totalMs = endDate - startDate;
  const maxPrice = 150000;
  const pw = 0.3;
  const maxPow = Math.pow(maxPrice, pw);

  function dateToX(y, m) { return pad.left + ((new Date(y, m) - startDate) / totalMs) * cW; }
  function priceToY(p) { return pad.top + cH - (Math.pow(Math.max(p, 0.001), pw) / maxPow) * cH; }

  // Cycle bands
  cycleBands.forEach(b => {
    const x1 = dateToX(b.s[0], b.s[1]), x2 = dateToX(b.e[0], b.e[1]);
    ctx.fillStyle = b.t === 'bull' ? 'rgba(112,250,203,0.06)' : 'rgba(255,80,80,0.05)';
    ctx.fillRect(x1, pad.top, x2 - x1, cH);
  });

  // Grid lines
  [1, 100, 1000, 10000, 50000, 100000, 150000].forEach(p => {
    const y = priceToY(p);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(pad.left, y); ctx.lineTo(pad.left + cW, y); ctx.stroke();
    ctx.font = '12px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.45)'; ctx.textAlign = 'right';
    const label = p < 1000 ? '$' + p : '$' + (p / 1000) + 'K';
    ctx.fillText(label, pad.left - 10, y + 4);
  });

  // Year labels
  ctx.textAlign = 'center'; ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.font = '13px Inter, sans-serif';
  for (let yr = 2010; yr <= 2026; yr++) {
    const x = dateToX(yr, 0);
    ctx.fillText(yr.toString(), x, pad.top + cH + 20);
    ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, pad.top); ctx.lineTo(x, pad.top + cH); ctx.stroke();
  }

  // Glow
  ctx.beginPath(); ctx.lineWidth = 10; ctx.strokeStyle = 'rgba(112,250,203,0.10)';
  btcPriceData.forEach((d, i) => { const x = dateToX(d[0], d[1]), y = priceToY(d[2]); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
  ctx.stroke();

  // Price line
  ctx.beginPath(); ctx.lineWidth = 2.5;
  const grad = ctx.createLinearGradient(pad.left, 0, pad.left + cW, 0);
  grad.addColorStop(0, '#0050E9'); grad.addColorStop(0.5, '#70FACB'); grad.addColorStop(1, '#70FACB');
  ctx.strokeStyle = grad;
  btcPriceData.forEach((d, i) => { const x = dateToX(d[0], d[1]), y = priceToY(d[2]); i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); });
  ctx.stroke();

  // Cycle peaks & bottoms
  const cycleMonths = [
    { bearM: 11, bullM: 11 },
    { bearM: 1, bullM: 11 },
    { bearM: 11, bullM: 10 },
    { bearM: 11, bullM: 10 },
  ];

  const cyclePeaks = cycles.slice(0, 4).map((c, i) => ({
    y: c.bullYear, m: cycleMonths[i].bullM, p: c.bull, l: fmt(c.bull),
  }));
  const cycleBottoms = cycles.slice(0, 4).map((c, i) => ({
    y: c.bearYear, m: cycleMonths[i].bearM, p: c.bear, l: fmt(c.bear),
  }));

  cyclePeaks.forEach((pk) => {
    const x = dateToX(pk.y, pk.m), y = priceToY(pk.p);
    ctx.beginPath(); ctx.arc(x, y, 5, 0, Math.PI * 2); ctx.fillStyle = '#70FACB'; ctx.fill();
    ctx.beginPath(); ctx.arc(x, y, 8, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(112,250,203,0.3)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.font = '700 13px Inter, sans-serif'; ctx.fillStyle = '#70FACB'; ctx.textAlign = 'center';
    ctx.fillText(pk.l, x, y - 16);
  });

  cycleBottoms.forEach(pk => {
    const x = dateToX(pk.y, pk.m), y = priceToY(pk.p);
    ctx.beginPath(); ctx.arc(x, y, 4, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,100,100,0.7)'; ctx.fill();
    ctx.font = '600 11px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,100,100,0.7)'; ctx.textAlign = 'center';
    ctx.fillText(pk.l, x, y + 18);
  });

  // NOW marker
  const nowX = dateToX(2026, 2), nowY = priceToY(60000);
  ctx.strokeStyle = 'rgba(255,255,255,0.25)'; ctx.lineWidth = 1; ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(nowX, pad.top); ctx.lineTo(nowX, pad.top + cH); ctx.stroke();
  ctx.setLineDash([]);
  ctx.font = '700 12px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,150,50,0.8)'; ctx.textAlign = 'center';
  ctx.fillText('$60K', nowX, nowY - 14);
  ctx.beginPath(); ctx.arc(nowX, nowY, 5, 0, Math.PI * 2); ctx.fillStyle = 'rgba(255,150,50,0.8)'; ctx.fill();
  ctx.beginPath(); ctx.arc(nowX, nowY, 9, 0, Math.PI * 2); ctx.strokeStyle = 'rgba(255,150,50,0.3)'; ctx.lineWidth = 2; ctx.stroke();

  // Prediction dashed line
  ctx.beginPath(); ctx.setLineDash([6, 4]); ctx.lineWidth = 2; ctx.strokeStyle = 'rgba(255,255,255,0.15)';
  ctx.moveTo(nowX, nowY);
  [[2026, 4, 50000], [2026, 6, 42000], [2026, 9, 38000]].forEach(d => ctx.lineTo(dateToX(d[0], d[1]), priceToY(d[2])));
  ctx.stroke(); ctx.setLineDash([]);
  ctx.font = '600 11px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,150,50,0.7)'; ctx.textAlign = 'center';
  ctx.fillText('YOU ARE HERE', nowX, nowY + 22);

  // 4-year brackets
  ctx.font = '600 12px Inter, sans-serif'; ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.textAlign = 'center';
  [{ s: [2011, 0], e: [2014, 11] }, { s: [2015, 0], e: [2018, 11] }, { s: [2019, 0], e: [2022, 11] }, { s: [2023, 0], e: [2026, 11] }].forEach(b => {
    const x1 = dateToX(b.s[0], b.s[1]), x2 = dateToX(b.e[0], b.e[1]), yB = pad.top + cH + 55;
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x1, yB - 4); ctx.lineTo(x1, yB); ctx.lineTo(x2, yB); ctx.lineTo(x2, yB - 4); ctx.stroke();
    ctx.fillText('~4 yrs', (x1 + x2) / 2, yB - 8);
  });
}
