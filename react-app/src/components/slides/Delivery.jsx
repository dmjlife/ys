import Slide from '../Slide';
import PricingDots from '../PricingDots';
import { speakerNotes } from '../../data/speakerNotes';
import { useDeck } from '../../hooks/useDeck';

export default function Delivery() {
  const note = speakerNotes[16];
  const { consultantMonths } = useDeck();

  return (
    <Slide index={18} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: 1000 }}>
        <p className="subtitle">How it all comes together</p>
        <h2>Three Touch Points</h2>
        <div className="delivery-grid">
          <div className="delivery-card">
            <div className="icon">⚡</div>
            <h3>The Platform</h3>
            <p style={{ color: 'var(--bright-turquoise)', fontWeight: 600, fontSize: 15, marginBottom: 8 }}>Immediate Access · 2 Years</p>
            <p>System, research, 12hr/day 7-days-a-week live support, and the HNW membership community.</p>
          </div>
          <div className="delivery-card">
            <div className="icon">👨‍💼</div>
            <h3>Your Consultant</h3>
            <p style={{ color: 'var(--bright-turquoise)', fontWeight: 600, fontSize: 15, marginBottom: 8 }}>Onboarded Immediately · {consultantMonths} Months</p>
            <p>1-on-1 with a crypto native professional.</p>
          </div>
          <div className="delivery-card">
            <div className="icon">📞</div>
            <h3>Member Success</h3>
            <p style={{ color: 'var(--bright-turquoise)', fontWeight: 600, fontSize: 15, marginBottom: 8 }}>Welcome Call · Ongoing</p>
            <p>Making sure you don&apos;t let this opportunity pass you by.</p>
          </div>
        </div>
        <p style={{ marginTop: 24, color: 'rgba(255,255,255,0.45)', fontSize: 14 }}>
          Within 48 hours, you&apos;re on a call with your consultant to map out your implementation pathway.
        </p>
        <PricingDots />
      </div>
    </Slide>
  );
}
