import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

export default function CryptoNativeResearch() {
  const note = speakerNotes[8];
  return (
    <Slide index={9} noteTitle={note.title} noteText={note.text}>
      <div className="wide-content">
        <div className="two-col">
          <div>
            <span className="step-badge">Step 2</span>
            <h2>Crypto Native Research</h2>
            <p style={{ marginBottom: 20, color: 'rgba(255,255,255,0.5)' }}>
              Responsible portfolio management requires staying properly informed and aware. We reduce{' '}
              <strong style={{ color: 'var(--white)' }}>18,000+ assets and 10,000+ yield products</strong>{' '}
              down to the best the primary markets have to offer.
            </p>
            <ul className="bullet-list">
              <li><span className="icon-check">&#10003;</span><span>Know <em>why</em> you hold what you hold</span></li>
              <li><span className="icon-check">&#10003;</span><span>20-person research team, 40+ hrs/week</span></li>
              <li><span className="icon-check">&#10003;</span><span>Take low-risk profits → roll into higher returns</span></li>
              <li><span className="icon-check">&#10003;</span><span>Sleep better knowing your portfolio inside out</span></li>
            </ul>
            <div style={{ marginTop: 22, padding: '18px 22px', borderRadius: 14, background: 'rgba(112,250,203,0.06)', border: '1px solid rgba(112,250,203,0.2)' }}>
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.85)', lineHeight: 1.6 }}>
                99% of the cognitive load and effort can be &quot;delegated&quot;, you&apos;ll operate like a hedge fund manager with a dedicated research arm.
              </p>
            </div>
          </div>
          <div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
              {[
                { label: 'Stablecoins (Cash)', value: '10 – 20% yield' },
                { label: 'Blue Chips (BTC, ETH, SOL, XRP)', value: 'Up to 70% yield' },
                { label: 'Low-Cap Gems (Crypto AI Sector)', value: 'Moonshot Potential' },
              ].map((c) => (
                <div key={c.label} className="card">
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginBottom: 4 }}>{c.label}</p>
                  <p style={{ fontWeight: 700, fontSize: 24, color: 'var(--bright-turquoise)' }}>{c.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
