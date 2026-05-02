import { useState } from 'react';
import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';
import { cycles } from '../../data/priceData';
import { fmt } from '../../utils';

export default function CyclicalProfits() {
  const note = speakerNotes[3];
  const [selectedCycle, setSelectedCycle] = useState(3);
  const [capital, setCapital] = useState(100000);

  const c = cycles[selectedCycle];
  const nativeMultiple = c.bull / c.bear;
  const nativeValue = capital * nativeMultiple;
  const tradEntry = c.bear + (c.bull - c.bear) * 0.5;
  const tradExit = c.bull * 0.8;
  const tradMultiple = tradExit / tradEntry;
  const tradValue = capital * tradMultiple;

  return (
    <Slide index={3} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: 800 }}>
        <h2>Cyclical Profits <span className="accent">Since 2009</span></h2>
        <p className="subtitle">Select a bear market entry point.</p>
        <div className="cycle-btn-row">
          {[
            { i: 0, yr: '2011', range: '→ 2013 Bull' },
            { i: 1, yr: '2015', range: '→ 2017 Bull' },
            { i: 2, yr: '2019', range: '→ 2021 Bull' },
            { i: 3, yr: '2023', range: '→ 2025 Bull' },
          ].map(({ i, yr, range }) => (
            <div key={i} className={`cycle-btn ${selectedCycle === i ? 'active' : ''}`} onClick={() => setSelectedCycle(i)}>
              <span className="yr">{yr}</span>
              <span className="range">{range}</span>
            </div>
          ))}
        </div>
        <div className="calc1-slider-row">
          <label>Starting Investment</label>
          <input type="range" min="25000" max="1000000" step="25000" value={capital} onChange={(e) => setCapital(parseFloat(e.target.value))} />
          <span className="calc1-val">{fmt(capital)}</span>
        </div>
        <div className="calc1-result">
          <div className="calc1-box native">
            <div className="box-label">Invested at the Bear Bottom</div>
            <div className="box-val">{fmt(nativeValue)}</div>
            <div className="box-sub">{nativeMultiple.toFixed(1)}× returns · {c.bearYear}–{c.bullYear}</div>
          </div>
          <div className="calc1-box trad">
            <div className="box-label">Waited for the Bull Market</div>
            <div className="box-val">{fmt(tradValue)}</div>
            <div className="box-sub">{tradMultiple.toFixed(1)}× returns · entered late</div>
          </div>
        </div>
        <div className="opportunity-cost">
          <div className="oc-label">Opportunity cost of not investing in the bear</div>
          <div className="oc-value">{fmt(nativeValue - tradValue)} left on the table</div>
        </div>
      </div>
    </Slide>
  );
}
