import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

export default function CryptoNativeProtocol() {
  const note = speakerNotes[8];
  return (
    <Slide index={8} noteTitle={note.title} noteText={note.text}>
      <div className="centered">
        <p className="subtitle">Grow in the bear. Multiply in the bull.</p>
        <h1 style={{ fontSize: 'clamp(36px,5vw,64px)' }}>The <span className="highlight">Crypto Native</span><br />Protocol</h1>
        <p style={{ marginTop: 4, color: 'rgba(255,255,255,0.5)', maxWidth: 550, marginLeft: 'auto', marginRight: 'auto' }}>One system. Three steps.</p>
        <div className="steps-overview" style={{ marginTop: 28 }}>
          {[
            { num: 1, name: 'Primary Market\nAccess' },
            { num: 2, name: 'Crypto Native\nResearch' },
            { num: 3, name: 'Crypto Native\nConsultant' },
          ].map((s) => (
            <div key={s.num} className="step-preview">
              <div className="step-num">{s.num}</div>
              <div className="step-name" style={{ whiteSpace: 'pre-line' }}>{s.name}</div>
            </div>
          ))}
        </div>
      </div>
    </Slide>
  );
}
