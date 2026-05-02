import { useEffect, useRef } from 'react';
import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';
import { useDeck } from '../../hooks/useDeck';
import { drawBTCChart } from '../../charts/btcChart';

export default function CryptoOnCycles() {
  const note = speakerNotes[3];
  const canvasRef = useRef(null);
  const { current } = useDeck();

  useEffect(() => {
    if (current === 4 && canvasRef.current) {
      drawBTCChart(canvasRef.current);
    }
  }, [current]);

  useEffect(() => {
    const handleResize = () => {
      if (current === 4 && canvasRef.current) drawBTCChart(canvasRef.current);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [current]);

  return (
    <Slide index={4} noteTitle={note.title} noteText={note.text}>
      <div className="slide-inner" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div className="centered" style={{ maxWidth: 900 }}>
          <p className="subtitle">A predictable pattern</p>
          <h1 style={{ fontSize: 40 }}>Crypto operates on <span className="accent">cycles.</span></h1>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <p style={{ marginTop: 0, textAlign: 'center', textWrap: 'balance' }}>
              Every bull run has been followed by a correction - which then comes back{' '}
              <span style={{ color: 'var(--bright-turquoise)' }}>higher than before</span>. Every four years,{' '}
              <span style={{ color: 'var(--bright-turquoise)' }}>like clockwork.</span>
            </p>
          </div>
          <div style={{ marginTop: 24 }}>
            <canvas ref={canvasRef} style={{ width: '100%', height: 'auto' }} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: 10, marginTop: 8 }}>
            {[
              { label: '2011→2013', mult: '575×' },
              { label: '2015→2017', mult: '100×' },
              { label: '2018→2021', mult: '21.6×' },
              { label: '2022→2025', mult: '8.0×' },
            ].map(({ label, mult }) => (
              <div key={label} style={{ padding: '8px 12px', borderRadius: 999, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)', fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.75)', letterSpacing: '0.02em' }}>
                {label}: <span style={{ color: 'var(--bright-turquoise)' }}>{mult}</span>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 36 }}>
            <div style={{ padding: '20px 30px', borderRadius: 14, background: 'rgba(112,250,203,0.04)', border: '1px solid rgba(112,250,203,0.15)', textAlign: 'center', width: 'fit-content' }}>
              <p style={{ margin: 0, fontSize: 20 }}>
                Our entire system is designed around this cycle.<br />
                <span style={{ color: 'var(--bright-turquoise)', fontWeight: 700 }}>Grow</span> your portfolio in the bear.{' '}
                <span style={{ color: 'var(--bright-turquoise)', fontWeight: 700 }}>Multiply</span> it in the bull.
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
