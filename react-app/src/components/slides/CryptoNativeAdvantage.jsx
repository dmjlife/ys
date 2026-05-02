import Slide from '../Slide';
import PricingDots from '../PricingDots';
import { speakerNotes } from '../../data/speakerNotes';
import { useCalc2 } from '../../hooks/useCalc2';
import { fmt } from '../../utils';

export default function CryptoNativeAdvantage() {
  const note = speakerNotes[10];
  const { capital, yieldPct, multiple, nativeMonthlyIncome, totalYieldEarned, nativePortfolio, nativePostBull, tradEffectiveMultiple, tradPostBull } = useCalc2();

  return (
    <Slide index={12} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: 800 }}>
        <h2>The <span className="accent">Crypto Native</span> Advantage</h2>
        <p className="subtitle">{fmt(capital)} · {yieldPct}% yield · {multiple}× bull multiple</p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 20 }}>
          <div className="scenario-box native">
            <div className="scenario-title">Crypto Native Path</div>
            <div className="metric"><div className="m-label">Monthly Cash Flow (Bear)</div><div className="m-value">{fmt(nativeMonthlyIncome)}/mo</div></div>
            <div className="metric"><div className="m-label">Total Yield Earned (2-Year Bear)</div><div className="m-value">{fmt(totalYieldEarned)}</div></div>
            <div className="metric"><div className="m-label">Portfolio Entering Bull</div><div className="m-value">{fmt(nativePortfolio)}</div></div>
            <div className="final-value metric"><div className="m-label">After Bull Market ({multiple}×)</div><div className="m-value" style={{ color: 'var(--bright-turquoise)' }}>{fmt(nativePostBull)}</div></div>
          </div>
          <div className="scenario-box traditional">
            <div className="scenario-title">Traditional Investor</div>
            <div className="metric"><div className="m-label">Monthly Cash Flow (Bear)</div><div className="m-value">$0/mo</div></div>
            <div className="metric"><div className="m-label">Total Yield Earned (2-Year Bear)</div><div className="m-value">$0</div></div>
            <div className="metric"><div className="m-label">Portfolio Entering Bull</div><div className="m-value">{fmt(capital)}</div></div>
            <div className="final-value metric"><div className="m-label">After Bull Market (enters late, ~{tradEffectiveMultiple.toFixed(1)}×)</div><div className="m-value">{fmt(tradPostBull)}</div></div>
          </div>
        </div>
        <div className="advantage-bar">
          <div className="adv-label">The Crypto Native Advantage</div>
          <div className="adv-value">+ {fmt(nativePostBull - tradPostBull)}</div>
        </div>
        <PricingDots />
      </div>
    </Slide>
  );
}
