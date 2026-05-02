import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';
import { useDeck } from '../../hooks/useDeck';

export default function PrimaryMarketConsultant() {
  const note = speakerNotes[12];
  const { consultantMonths } = useDeck();

  return (
    <Slide index={14} noteTitle={note.title} noteText={note.text}>
      <div className="wide-content">
        <div className="two-col" style={{ alignItems: 'center' }}>
          <div>
            <span className="step-badge">Step 3</span>
            <h2>Primary Market Consultant</h2>
            <p style={{ marginBottom: 20, color: 'rgba(255,255,255,0.5)' }}>
              The <strong style={{ color: 'var(--white)' }}>big unlock</strong> for member results.
            </p>
            <ul className="bullet-list">
              <li><span className="icon-check">&#10003;</span><span>1-on-1 with a crypto native professional</span></li>
              <li><span className="icon-check">&#10003;</span><span>Personally recruited by Frank</span></li>
              <li><span className="icon-check">&#10003;</span><span>Real track records, real reputations</span></li>
            </ul>
            <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <p style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.35)', marginBottom: 10 }}>How it works</p>
              {['3 calls in your first 2 weeks', 'Weekly call thereafter', 'Message or email anytime', 'Weekly digest of market intelligence relevant to you'].map((t) => (
                <p key={t} style={{ fontSize: 14, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>&#10003; {t}</p>
              ))}
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
            <div className="card" style={{ textAlign: 'center' }}>
              <p style={{ color: 'rgba(255,255,255,0.45)', fontSize: 14, marginBottom: 12 }}>Your consultant works with you from</p>
              <div style={{ fontWeight: 700, fontSize: 28, marginBottom: 8 }}>Day 1 → Month {consultantMonths}</div>
              <div className="divider" style={{ margin: '16px auto' }} />
              <p style={{ fontSize: 15, color: 'rgba(255,255,255,0.6)' }}>From primary market access through to 50%+ yield on blue chips.</p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.72)', marginBottom: 2 }}>
                Your consultant knows your exact portfolio and helps you optimize in real time based on what the market is showing us, taking profits and reallocating when needed.
              </p>
              <p style={{ fontSize: 15 }}><span className="accent" style={{ fontWeight: 600 }}>What athlete</span> doesn&apos;t have a coach?</p>
              <p style={{ fontSize: 15 }}><span className="accent" style={{ fontWeight: 600 }}>What CEO</span> doesn&apos;t have a board?</p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
