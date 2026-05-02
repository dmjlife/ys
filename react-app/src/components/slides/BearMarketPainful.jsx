import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

const cards = [
  { emoji: '📉', title: 'Watch it bleed', desc: 'Portfolio grinds to ⅕ on exchanges. No way to grow.' },
  { emoji: '😣', title: 'Look away', desc: '~2% yield. Pain builds. Investors stop watching.' },
  { emoji: '🚀', title: 'Miss the bull', desc: 'Bull starts without them. Best assets multiply first.' },
  { emoji: '⏰', title: 'Enter 6–9 mo late', desc: 'Buy when VCs are selling. Miss the biggest gains.' },
];

export default function BearMarketPainful() {
  const note = speakerNotes[4];
  return (
    <Slide index={4} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: 860 }}>
        <p className="subtitle">The real reason investors miss every cycle</p>
        <h1>They didn&apos;t have the <span className="accent">tools to succeed.</span></h1>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 16, marginTop: 40 }}>
          {cards.map((c) => (
            <div key={c.title} style={{ textAlign: 'center', padding: '28px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,80,80,0.12)' }}>
              <div style={{ fontSize: 32, marginBottom: 12 }}>{c.emoji}</div>
              <p style={{ fontWeight: 600, fontSize: 15, color: 'rgba(255,255,255,0.7)', marginBottom: 6 }}>{c.title}</p>
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)' }}>{c.desc}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36, padding: '20px 36px', borderRadius: 14, background: 'rgba(112,250,203,0.04)', border: '1px solid rgba(112,250,203,0.15)' }}>
          <p style={{ fontSize: 17, color: 'rgba(255,255,255,0.7)', margin: 0 }}>
            <strong style={{ color: 'var(--white)' }}>Frank Hepworth, JD</strong> — our founder — saw this cycle repeat and{' '}
            <strong style={{ color: 'var(--bright-turquoise)' }}>built the solution.</strong>
          </p>
        </div>
      </div>
    </Slide>
  );
}
