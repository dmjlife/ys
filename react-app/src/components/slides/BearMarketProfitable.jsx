import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

const steps = [
  { icon: <svg width="36" height="36" viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" fill="none" stroke="rgba(112,250,203,0.4)" strokeWidth="1.5"/><path d="M12 18 L18 12 L24 18 M18 12 L18 26" fill="none" stroke="#70FACB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: 'Enter DeFi', desc: 'Access primary markets and yield products unavailable on Coinbase or Kraken.' },
  { icon: <svg width="36" height="36" viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" fill="none" stroke="rgba(112,250,203,0.4)" strokeWidth="1.5"/><path d="M10 24 L16 16 L22 20 L28 10" fill="none" stroke="#70FACB" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>, title: 'Earn Yield', desc: 'Grow your portfolio while prices are low. Bear market becomes profitable.', highlight: true },
  { icon: <svg width="36" height="36" viewBox="0 0 36 36"><circle cx="18" cy="18" r="17" fill="none" stroke="rgba(112,250,203,0.4)" strokeWidth="1.5"/><circle cx="18" cy="18" r="4" fill="none" stroke="#70FACB" strokeWidth="2"/><circle cx="18" cy="18" r="10" fill="none" stroke="#70FACB" strokeWidth="1.5" opacity="0.4"/></svg>, title: 'Position for the Bull', desc: 'Take yield and buy assets poised for high multiples in the next bull run.' },
];

export default function BearMarketProfitable() {
  const note = speakerNotes[6];
  return (
    <Slide index={7} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: 900 }}>
        <p className="subtitle">The system he built</p>
        <h1>Makes the bear market <span className="accent">profitable.</span></h1>
        <div className="delivery-grid" style={{ marginTop: 40 }}>
          {steps.map((s) => (
            <div key={s.title} className="delivery-card" style={s.highlight ? { borderColor: 'rgba(112,250,203,0.2)', background: 'rgba(112,250,203,0.03)' } : {}}>
              <div style={{ marginBottom: 14 }}>{s.icon}</div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
        <div
          style={{
            marginTop: 70,
            textAlign: 'left',
          }}
        >
          <p style={{ margin: '0 0 10px', fontSize: 18, lineHeight: 1.3, fontWeight: 700, color: 'rgba(255,255,255,0.9)' }}>
            Additional Growth Factors
          </p>
          <p style={{ margin: '0 0 12px', fontSize: 14, lineHeight: 1.45, color: 'rgba(255,255,255,0.62)' }}>
            While growing what you already have to its best potential, we assist you making additional moves to amplify
            ultimate outcome.
          </p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <p style={{ margin: '0 0 6px', fontSize: 16, lineHeight: 1.3, fontWeight: 650, color: 'rgba(255,255,255,0.9)' }}>
                Smart Exits
              </p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: 'rgba(255,255,255,0.64)' }}>
                Reduce unnecessary capital depletion and preserve more for the next leg up. February crash was forecasted
                by us in November. Mitigate losses, then buy back at a discount.
              </p>
            </div>
            <div
              style={{
                padding: '14px 16px',
                borderRadius: 12,
                border: '1px solid rgba(255,255,255,0.12)',
                background: 'rgba(255,255,255,0.03)',
              }}
            >
              <p style={{ margin: '0 0 6px', fontSize: 16, lineHeight: 1.3, fontWeight: 650, color: 'rgba(255,255,255,0.9)' }}>
                Acquiring Early Coins (Pre-Bull)
              </p>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.45, color: 'rgba(255,255,255,0.64)' }}>
                Build positions before momentum returns to capture stronger upside in the bull run. Capable of 20-100x
                price increases pulled up in the rising tide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
