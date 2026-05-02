import { useEffect, useRef } from 'react';
import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';
import { useCalc2 } from '../../hooks/useCalc2';
import { useDeck } from '../../hooks/useDeck';
import { drawGrowthChart } from '../../charts/growthChart';
import { fmt } from '../../utils';

export default function PortfolioGrowthChart() {
  const note = speakerNotes[11];
  const canvasRef = useRef(null);
  const { current } = useDeck();
  const { capital, yieldPct, multiple, totalYieldEarned, nativePortfolio, nativePostBull, tradPostBull } = useCalc2();

  useEffect(() => {
    if (current === 13 && canvasRef.current) {
      const result = drawGrowthChart(canvasRef.current, capital, yieldPct, multiple);
      if (result) {
        const bearLabel = document.getElementById('chartBearLabel');
        const bullLabel = document.getElementById('chartBullLabel');
        if (bearLabel) bearLabel.style.left = (60 + result.divX / 2 - 80) + 'px';
        if (bullLabel) { bullLabel.style.right = 'auto'; bullLabel.style.left = (60 + result.divX + (result.W - result.divX - result.padR) / 2 - 40) + 'px'; }
      }
    }
  }, [current, capital, yieldPct, multiple]);

  return (
    <Slide index={13} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: 940, width: '100%' }}>
        <p className="subtitle" style={{ textAlign: 'center', marginBottom: 6 }}>Same starting capital. Two very different outcomes.</p>
        <h2 style={{ textAlign: 'center', marginBottom: 6 }}>What Happens to <span className="accent">Your Money</span></h2>
        <p style={{ textAlign: 'center', marginBottom: 24, fontSize: 14, color: 'rgba(255,255,255,0.4)' }}>
          {fmt(capital)} starting capital · {yieldPct}% annual yield · {multiple}× bull multiple
        </p>
        <div style={{ position: 'relative', width: '100%', height: 380, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 16, padding: '20px 20px 40px 60px' }}>
          <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />
          <div style={{ position: 'absolute', left: 8, top: '50%', transform: 'rotate(-90deg) translateX(-50%)', transformOrigin: '0 0', fontSize: 11, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Portfolio Value</div>
          <div style={{ position: 'absolute', top: 16, right: 24, display: 'flex', gap: 20 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 12, height: 3, background: 'var(--bright-turquoise)', borderRadius: 2 }} />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Crypto Native</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 12, height: 3, background: 'rgba(255,255,255,0.25)', borderRadius: 2 }} />
              <span style={{ fontSize: 12, color: 'rgba(255,255,255,0.5)' }}>Traditional (Hold on Exchange)</span>
            </div>
          </div>
          <div id="chartBearLabel" style={{ position: 'absolute', bottom: 8, fontSize: 11, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Bear Market — Earning Yield</div>
          <div id="chartBullLabel" style={{ position: 'absolute', bottom: 8, right: 24, fontSize: 11, color: 'rgba(255,255,255,0.3)', textTransform: 'uppercase', letterSpacing: '0.06em' }}>Bull Market</div>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16, marginTop: 20 }}>
          <div style={{ textAlign: 'center', padding: 14, background: 'rgba(112,250,203,0.06)', border: '1px solid rgba(112,250,203,0.15)', borderRadius: 10 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Bear Market Yield</p>
            <p style={{ fontWeight: 700, fontSize: 20, color: 'var(--bright-turquoise)' }}>{fmt(totalYieldEarned)}</p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>while others earned $0</p>
          </div>
          <div style={{ textAlign: 'center', padding: 14, background: 'rgba(112,250,203,0.06)', border: '1px solid rgba(112,250,203,0.15)', borderRadius: 10 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Larger Base Entering Bull</p>
            <p style={{ fontWeight: 700, fontSize: 20, color: 'var(--bright-turquoise)' }}>{fmt(nativePortfolio)}</p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>{fmt(nativePortfolio - capital)} ahead before the bull</p>
          </div>
          <div style={{ textAlign: 'center', padding: 14, background: 'rgba(112,250,203,0.10)', border: '1px solid rgba(112,250,203,0.25)', borderRadius: 10 }}>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.4)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 4 }}>Final Advantage</p>
            <p style={{ fontWeight: 700, fontSize: 20, color: 'var(--bright-turquoise)' }}>+ {fmt(nativePostBull - tradPostBull)}</p>
            <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.35)', marginTop: 2 }}>more in your pocket</p>
          </div>
        </div>
      </div>
    </Slide>
  );
}
