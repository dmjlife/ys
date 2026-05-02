import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';
import { useCalc2 } from '../../hooks/useCalc2';
import { fmt } from '../../utils';

export default function Calc2Inputs() {
  const note = speakerNotes[13];
  const { capital, setCapital, yieldPct, setYieldPct, multiple, setMultiple } = useCalc2();

  return (
    <Slide index={11} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: 700 }}>
        <h2>Your <span className="accent">Crypto Native</span> Portfolio</h2>
        <p className="subtitle">Adjust to match your situation.</p>

        <div className="calc2-inputs">
          <div className="c2-input-group">
            <label>Starting Capital</label>
            <div className="c2-slider-wrap">
              <input
                type="range"
                min="10000"
                max="1000000"
                step="10000"
                value={capital}
                onChange={(e) => setCapital(parseFloat(e.target.value))}
              />
              <span className="c2-val">{fmt(capital)}</span>
            </div>
          </div>

          <div className="c2-input-group">
            <label>Annual Yield (Bear Market)</label>
            <div className="c2-slider-wrap">
              <input
                type="range"
                min="5"
                max="70"
                step="1"
                value={yieldPct}
                onChange={(e) => setYieldPct(parseFloat(e.target.value))}
              />
              <span className="c2-val">{yieldPct}%</span>
            </div>
          </div>

          <div className="c2-input-group">
            <label>Bull Market Multiple</label>
            <div className="c2-slider-wrap">
              <input
                type="range"
                min="2"
                max="15"
                step="0.5"
                value={multiple}
                onChange={(e) => setMultiple(parseFloat(e.target.value))}
              />
              <span className="c2-val">{multiple}x</span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
