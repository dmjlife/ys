import { fmt } from '../utils';

export function drawGrowthChart(canvas, capital, yieldPct, multiple) {
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const rect = canvas.parentElement.getBoundingClientRect();
  canvas.width = (rect.width - 80) * 2;
  canvas.height = (rect.height - 60) * 2;
  ctx.scale(2, 2);
  const W = canvas.width / 2, H = canvas.height / 2;

  const monthlyRate = yieldPct / 100 / 12;
  const totalMonths = 30, bearMonths = 24;
  const nativeData = [capital], tradData = [capital];
  let np = capital, totalYieldEarned = 0;

  for (let m = 1; m <= bearMonths; m++) {
    const yld = np * monthlyRate;
    totalYieldEarned += yld;
    np += yld;
    nativeData.push(np);
    tradData.push(capital);
  }

  const tradEffMult = 1 + (multiple - 1) * 0.5;
  const nativeFinal = np * multiple;
  const tradFinal = capital * tradEffMult;
  for (let m = 1; m <= 6; m++) {
    const t = m / 6, ease = t * t * (3 - 2 * t);
    nativeData.push(np + (nativeFinal - np) * ease);
    tradData.push(capital + (tradFinal - capital) * ease);
  }

  const maxVal = nativeFinal * 1.1;
  const padL = 0, padR = 10, padT = 10, padB = 10;
  const chartW = W - padL - padR, chartH = H - padT - padB;
  function x(i) { return padL + (i / totalMonths) * chartW; }
  function y(v) { return padT + chartH - (v / maxVal) * chartH; }

  ctx.clearRect(0, 0, W, H);

  // Bear/bull divider
  const divX = x(bearMonths);
  ctx.strokeStyle = 'rgba(255,255,255,0.06)';
  ctx.setLineDash([4, 4]);
  ctx.beginPath(); ctx.moveTo(divX, padT); ctx.lineTo(divX, H - padB); ctx.stroke();
  ctx.setLineDash([]);

  // Y-axis grid
  ctx.strokeStyle = 'rgba(255,255,255,0.04)'; ctx.lineWidth = 1;
  ctx.font = '10px Inter'; ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.textAlign = 'right';
  for (let i = 0; i <= 5; i++) {
    const val = (maxVal / 5) * i, yy = y(val);
    ctx.beginPath(); ctx.moveTo(padL, yy); ctx.lineTo(W - padR, yy); ctx.stroke();
    ctx.fillText(fmt(val), padL - 4, yy + 3);
  }

  // Gap fill
  ctx.beginPath();
  ctx.moveTo(x(0), y(nativeData[0]));
  for (let i = 1; i < nativeData.length; i++) ctx.lineTo(x(i), y(nativeData[i]));
  for (let i = tradData.length - 1; i >= 0; i--) ctx.lineTo(x(i), y(tradData[i]));
  ctx.closePath();
  const gapGrad = ctx.createLinearGradient(0, 0, W, 0);
  gapGrad.addColorStop(0, 'rgba(112,250,203,0.04)');
  gapGrad.addColorStop(0.75, 'rgba(112,250,203,0.08)');
  gapGrad.addColorStop(1, 'rgba(112,250,203,0.18)');
  ctx.fillStyle = gapGrad;
  ctx.fill();

  // Traditional line
  ctx.beginPath();
  ctx.moveTo(x(0), y(tradData[0]));
  for (let i = 1; i < tradData.length; i++) ctx.lineTo(x(i), y(tradData[i]));
  ctx.strokeStyle = 'rgba(255,255,255,0.2)'; ctx.lineWidth = 2; ctx.stroke();

  // Native line (glow + solid)
  ctx.beginPath();
  ctx.moveTo(x(0), y(nativeData[0]));
  for (let i = 1; i < nativeData.length; i++) ctx.lineTo(x(i), y(nativeData[i]));
  ctx.strokeStyle = 'rgba(112,250,203,0.2)'; ctx.lineWidth = 8; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x(0), y(nativeData[0]));
  for (let i = 1; i < nativeData.length; i++) ctx.lineTo(x(i), y(nativeData[i]));
  ctx.strokeStyle = '#70FACB'; ctx.lineWidth = 3; ctx.stroke();

  // Advantage bracket
  const endX = x(totalMonths) + 4;
  const yTop = y(nativeFinal), yBot = y(tradFinal);
  ctx.strokeStyle = 'rgba(112,250,203,0.4)'; ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(endX, yTop + 6); ctx.lineTo(endX, yBot - 6);
  ctx.moveTo(endX - 4, yTop + 6); ctx.lineTo(endX + 4, yTop + 6);
  ctx.moveTo(endX - 4, yBot - 6); ctx.lineTo(endX + 4, yBot - 6);
  ctx.stroke();
  ctx.save();
  ctx.translate(endX + 6, (yTop + yBot) / 2);
  ctx.rotate(-Math.PI / 2);
  ctx.font = 'bold 11px Inter'; ctx.fillStyle = '#70FACB'; ctx.textAlign = 'center';
  ctx.fillText('+ ' + fmt(nativeFinal - tradFinal), 0, 0);
  ctx.restore();

  // End value labels
  ctx.font = 'bold 14px Inter'; ctx.textAlign = 'right';
  ctx.fillStyle = '#70FACB';
  ctx.fillText(fmt(nativeFinal), x(totalMonths) - 8, y(nativeFinal) - 12);
  ctx.fillStyle = 'rgba(255,255,255,0.35)'; ctx.font = 'bold 12px Inter';
  ctx.fillText(fmt(tradFinal), x(totalMonths) - 8, y(tradFinal) + 20);

  // Start label
  ctx.fillStyle = 'rgba(255,255,255,0.4)'; ctx.font = '11px Inter'; ctx.textAlign = 'left';
  ctx.fillText(fmt(capital) + ' start', x(0) + 6, y(capital) - 10);

  // Endpoint dots
  ctx.beginPath(); ctx.arc(x(totalMonths), y(nativeFinal), 6, 0, Math.PI * 2);
  ctx.fillStyle = '#70FACB'; ctx.fill();
  ctx.beginPath(); ctx.arc(x(totalMonths), y(nativeFinal), 10, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(112,250,203,0.3)'; ctx.lineWidth = 2; ctx.stroke();
  ctx.beginPath(); ctx.arc(x(totalMonths), y(tradFinal), 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill();
  ctx.beginPath(); ctx.arc(x(0), y(capital), 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fill();

  // "Doing nothing" annotation
  ctx.font = 'italic 10px Inter'; ctx.fillStyle = 'rgba(255,255,255,0.2)'; ctx.textAlign = 'center';
  ctx.fillText('doing nothing...', x(12), y(capital) + 16);

  return { totalYieldEarned, nativePortfolio: np, nativeFinal, tradFinal, divX, W, padR };
}
