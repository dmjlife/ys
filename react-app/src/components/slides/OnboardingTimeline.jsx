import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

const steps = [
  { time: 'Day 1', title: 'Welcome Call', desc: 'Member Success onboards you & sets up platform access', highlight: true },
  { time: 'Day 2–3', title: 'Consultant Matched', desc: 'Paired with your crypto native consultant & first call booked. 10% stablecoin yield in place.' },
  { time: 'Week 1–2', title: '3 Consultant Calls', desc: 'Intensive ramp-up: wallet setup, first positions, yield strategy' },
  { time: 'Week 3–4', title: 'Weekly Cadence', desc: 'Weekly call + market intel digest + message anytime' },
  { time: 'Ongoing', title: 'Fully Operational', desc: 'Earning yield, accumulating assets, building toward the bull', isBlue: true },
];

export default function OnboardingTimeline() {
  const note = speakerNotes[15];
  return (
    <Slide index={17} noteTitle={note.title} noteText={note.text}>
      <div className="wide-content">
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <span className="step-badge">Your First 30 Days</span>
          <h2>Onboarding Timeline</h2>
          <p className="subtitle" style={{ marginBottom: 0 }}>From sign-up to fully operational in the primary markets.</p>
        </div>
        <div style={{ position: 'relative', maxWidth: 1000, margin: '0 auto' }}>
          <div style={{ position: 'absolute', top: 28, left: 60, right: 60, height: 3, background: 'linear-gradient(90deg, var(--bright-turquoise), var(--royal-blue))', borderRadius: 2 }} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: 12, position: 'relative' }}>
            {steps.map((s) => (
              <div key={s.time} style={{ textAlign: 'center' }}>
                <div style={{
                  width: s.highlight ? 16 : 12,
                  height: s.highlight ? 16 : 12,
                  background: s.isBlue ? 'var(--royal-blue)' : 'var(--bright-turquoise)',
                  borderRadius: '50%',
                  margin: `${s.highlight ? 20 : 22}px auto`,
                  position: 'relative',
                  zIndex: 2,
                  boxShadow: s.isBlue ? '0 0 10px rgba(0,80,233,0.5)' : `0 0 ${s.highlight ? 12 : 10}px rgba(112,250,203,${s.highlight ? 0.5 : 0.4})`,
                }} />
                <div style={{
                  background: s.isBlue ? 'rgba(0,80,233,0.08)' : (s.highlight ? 'rgba(112,250,203,0.08)' : 'rgba(255,255,255,0.03)'),
                  border: `1px solid ${s.isBlue ? 'rgba(0,80,233,0.25)' : (s.highlight ? 'rgba(112,250,203,0.2)' : 'rgba(255,255,255,0.08)')}`,
                  borderRadius: 12, padding: '20px 14px',
                }}>
                  <p style={{ fontWeight: 700, fontSize: 13, color: s.isBlue ? 'rgba(112,200,255,0.9)' : 'var(--bright-turquoise)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>{s.time}</p>
                  <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.8)', fontWeight: 500, marginBottom: 4 }}>{s.title}</p>
                  <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.45)', lineHeight: 1.5 }}>{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}
