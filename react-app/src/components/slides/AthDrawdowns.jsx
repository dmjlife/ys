import { useState } from 'react';
import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';
import { athAssets } from '../../data/priceData';
import { fmtFull } from '../../utils';

export default function AthDrawdowns() {
  const note = speakerNotes[5];
  const [invest, setInvest] = useState(100000);
  const [scenario, setScenario] = useState('ath');
  const isAth = scenario === 'ath';

  return (
    <Slide index={5} noteTitle={note.title} noteText={note.text}>
      <div className="slide-inner" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="centered" style={{ maxWidth: 1100 }}>
          <p className="subtitle">Current drawdowns from ATH</p>
          <h2>Where could we return to?</h2>
          <div className="card" style={{ marginTop: 24, padding: '22px 20px' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '90px 150px 110px 170px 170px 1fr', gap: 10, alignItems: 'center', fontSize: 12, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', fontWeight: 600, paddingBottom: 12, borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
              <div>Asset</div>
              <div>% Below ATH</div>
              <div>To ATH</div>
              <div>Prev Cycle (bottom→peak)</div>
              <div>{isAth ? 'Value @ ATH' : 'Value @ Cycle'}</div>
              <div>Growth</div>
            </div>
            {athAssets.map((a, idx) => {
              const mult = isAth ? a.multipleToAth : a.prevCycleMultiple;
              const out = invest * mult;
              const growth = out - invest;
              const pct = (mult - 1) * 100;
              const pctText = (pct >= 10 ? Math.round(pct) : pct.toFixed(1)) + '%';
              return (
                <div key={a.asset} style={{ display: 'grid', gridTemplateColumns: '90px 150px 110px 170px 170px 1fr', gap: 10, alignItems: 'center', padding: '14px 0', borderBottom: idx < athAssets.length - 1 ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
                  <div style={{ fontWeight: 700 }}>{a.asset}</div>
                  <div style={{ color: 'rgba(255,100,100,0.85)', fontWeight: 700 }}>-{a.belowAthPct}%</div>
                  <div>{a.multipleToAth.toFixed(2)}×</div>
                  <div>{a.prevCycleMultiple % 1 === 0 ? a.prevCycleMultiple.toFixed(0) : a.prevCycleMultiple.toFixed(1)}×</div>
                  <div style={{ fontWeight: 700 }}>{fmtFull(out)}</div>
                  <div className="ath-green">+{fmtFull(growth)} ({pctText})</div>
                </div>
              );
            })}
          </div>
          <div className="calc1-slider-row" style={{ marginTop: 18, maxWidth: 560 }}>
            <label>Investment Today</label>
            <input type="range" min="10000" max="1000000" step="10000" value={invest} onChange={(e) => setInvest(parseFloat(e.target.value))} />
            <span className="calc1-val">{fmtFull(invest)}</span>
          </div>
          <div className="ath-toggle-row">
            <button className={`ath-toggle-btn ${isAth ? 'active' : ''}`} onClick={() => setScenario('ath')}>Return to ATH</button>
            <button className={`ath-toggle-btn ${!isAth ? 'active' : ''}`} onClick={() => setScenario('cycle')}>Repeat Previous Cycle</button>
          </div>
          <p style={{ marginTop: 10, color: 'rgba(255,255,255,0.5)', fontSize: 15 }}>
            {isAth ? 'Return to ATH' : 'Repeat Previous Cycle'} · {fmtFull(invest)} invested today
          </p>
          <p style={{ marginTop: 8, color: 'rgba(255,255,255,0.4)', fontSize: 13 }}>
            Prev cycle multiple = bear market bottom → bull market peak.
          </p>
        </div>
      </div>
    </Slide>
  );
}
