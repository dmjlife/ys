import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

export default function FrankOrigin() {
  const note = speakerNotes[5];
  return (
    <Slide index={6} noteTitle={note.title} noteText={note.text}>
      <div className="wide-content" style={{ maxWidth: 1100, margin: '0 auto', padding: '40px 20px', boxSizing: 'border-box' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 420px', gap: 80, alignItems: 'start' }}>
          {/* Left */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 25 }}>
            <div style={{ display: 'inline-flex', alignSelf: 'flex-start', alignItems: 'center', gap: 8, padding: '10px 15px', borderRadius: 100, background: 'rgba(112,250,203,0.08)', border: '1px solid rgba(112,250,203,0.2)' }}>
              <div style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--bright-turquoise)', boxShadow: '0 0 8px var(--bright-turquoise)' }} />
              <span style={{ fontSize: 14, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--bright-turquoise)' }}>Why Yieldschool Exists</span>
            </div>
            <div>
              <h1 style={{ margin: 0, lineHeight: '1.4em', fontSize: 'clamp(36px,4vw,38px)', fontWeight: 700 }}>Frank Hepworth, JD</h1>
              <p style={{ margin: '8px 0 0 0', fontSize: 22, lineHeight: '1em', color: 'rgba(231,231,231,0.5)' }}>Regulatory Crypto Attorney.</p>
            </div>
            <div style={{ position: 'relative', padding: '30px', borderRadius: 20, background: 'linear-gradient(145deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)', border: '1px solid rgba(255,255,255,0.08)', boxShadow: '0 16px 40px rgba(0,0,0,0.2)', backdropFilter: 'blur(10px)' }}>
              <p style={{ margin: 0, fontSize: 18, lineHeight: '1.6em', color: 'rgba(255,255,255,0.75)' }}>
                Advised the world&apos;s largest crypto exchanges on legal product structuring. Instrumental in launching the first-ever crypto ETFs and shaped digital asset policy directly alongside government regulators.
              </p>
              <div style={{ width: '100%', height: 1, background: 'linear-gradient(90deg, rgba(255,255,255,0.219) 0%, transparent 100%)', margin: '20px 0' }} />
              <p style={{ margin: 0, fontSize: 18, lineHeight: '1.6em', color: 'rgba(255,255,255,0.75)' }}>
                During this time he saw VCs skip exchanges and go straight into the primary market and decided,{' '}
                <span style={{ color: 'var(--white)', fontWeight: 600 }}>why not do the same?</span>
              </p>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '24px 20px', borderRadius: 12, background: 'rgba(112,250,203,0.04)', border: '1px solid rgba(112,250,203,0.1)', borderLeft: '3px solid var(--bright-turquoise)', width: 'fit-content' }}>
              <span style={{ fontSize: 16, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--bright-turquoise)', opacity: 0.8 }}>The Result?</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <span style={{ fontSize: 26, fontWeight: 700, color: '#ffffffde' }}>$105K</span>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', width: 22, height: 22, borderRadius: '50%', background: 'rgba(112,250,203,0.1)' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="var(--bright-turquoise)"><path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" /></svg>
                </div>
                <span style={{ fontSize: 26, fontWeight: 700, color: 'var(--bright-turquoise)' }}>$1.15M</span>
              </div>
              <span style={{ fontSize: 15, fontWeight: 400 }}>Entering previous cycle at bottom</span>
            </div>
          </div>
          {/* Right */}
          <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div style={{ position: 'absolute', top: '40%', left: '50%', transform: 'translate(-50%, -50%)', width: 340, height: 440, background: 'var(--bright-turquoise)', filter: 'blur(90px)', opacity: 0.18, pointerEvents: 'none', zIndex: 0 }} />
            <div style={{ position: 'relative', zIndex: 1, padding: 10, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.08)', borderRadius: 24, boxShadow: '0 30px 60px rgba(0,0,0,0.6)' }}>
              <img src="/YS-consultants/frank-hepworth.webp" alt="Frank Hepworth" style={{ width: 380, height: 440, objectFit: 'cover', borderRadius: 16, display: 'block' }} />
              <div style={{ position: 'absolute', bottom: -16, left: '50%', transform: 'translateX(-50%)', padding: '10px 24px', borderRadius: 100, background: '#0B0E14', border: '1px solid rgba(112,250,203,0.3)', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 10px 20px rgba(0,0,0,0.4)', whiteSpace: 'nowrap' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="var(--bright-turquoise)"><path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 2.18l7 3.12v4.7c0 4.67-3.13 8.89-7 10.02-3.87-1.13-7-5.35-7-10.02V6.3l7-3.12zm-2 10.82l-3-3 1.41-1.41 1.59 1.59 4.59-4.59 1.41 1.41-6 6z" /></svg>
                <span style={{ fontSize: 13, fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--white)' }}>Our Founder</span>
              </div>
            </div>
            <div style={{ marginTop: 32, padding: '16px 20px', borderRadius: 16, background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.05)', textAlign: 'center' }}>
              <p style={{ margin: 0, fontSize: 15, lineHeight: '1.6em', color: 'rgba(255,255,255,0.8)' }}>
                Soon after in 2022, he founded Yieldschool to help investors properly capitalise on the DeFi opportunities that the{' '}
                <span style={{ color: 'var(--white)', fontWeight: 600 }}>big exchanges don&apos;t provide.</span>
              </p>
            </div>
            <div style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 14, marginTop: 20, zIndex: 1 }}>
              <div style={{ width: 4, height: 24, borderRadius: 2, background: 'var(--bright-turquoise)', boxShadow: '0 0 8px var(--bright-turquoise)' }} />
              <span style={{ fontWeight: 800, fontSize: 22, color: 'var(--bright-turquoise)', letterSpacing: '-0.02em' }}>
                3 years later. <span style={{ color: 'var(--white)', fontWeight: 600 }}>1,600+ clients.</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
