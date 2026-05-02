import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

export default function PrimaryMarketAccess() {
  const note = speakerNotes[7];
  return (
    <Slide index={8} noteTitle={note.title} noteText={note.text}>
      <div className="wide-content">
        <div className="two-col">
          <div>
            <span className="step-badge">Step 1</span>
            <h2>Primary Market Access</h2>
            <p style={{ marginBottom: 20, color: 'rgba(255,255,255,0.5)' }}>
              <strong style={{ color: 'var(--white)' }}>Within 48 hours.</strong>
            </p>
            <p style={{ marginBottom: 20, fontSize: 15, color: 'rgba(255,255,255,0.55)' }}>
              It&apos;s only in decentralized finance you can grow in the bear and multiply in the bull.
            </p>
            <ul className="bullet-list">
              {[
                'Access to DeFi yield products',
                'Step-by-step platform instructions',
                'Wallet setup + first transactions',
                'Consultant check-in + 12hr/day, 7-day live support',
              ].map((t) => (
                <li key={t}><span className="icon-check">&#10003;</span><span>{t}</span></li>
              ))}
            </ul>
          </div>
          <div className="card" style={{ textAlign: 'center' }}>
            <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginBottom: 8 }}>By the end of Step 1</p>
            <div className="big-number accent">10%+</div>
            <p style={{ fontSize: 18, fontWeight: 500, marginTop: 8 }}>yield on stablecoins</p>
            <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginTop: 12 }}>Like holding cash. But on the blockchain, earning yield.</p>
          </div>
        </div>
      </div>
    </Slide>
  );
}
