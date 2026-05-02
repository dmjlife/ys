import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

const PAIN_POINTS = [
  {
    title: 'Restricted Yield Options',
    text: 'Poor returns (2-4%)',
  },
  {
    title: 'No Bear Market Resistance',
    text: '',
  },
  {
    title: 'Enter Bull Market With Less',
    text: '(often late)',
  },
  {
    title: 'No Early Project Access',
    text: '',
  },
  {
    title: 'Security, Privacy, Custody Issues',
    text: '',
  },
];

export default function SecondarySlowLane() {
  const note = speakerNotes[1];

  return (
    <Slide index={2} noteTitle={note?.title} noteText={note?.text}>
      <div
        className="slide-inner"
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '34px 56px',
        }}
      >
        <div style={{ maxWidth: 1120, width: '100%' }}>
          <p
            className="subtitle"
            style={{
              marginBottom: 8,
              color: 'rgba(142, 242, 209, 0.86)',
              letterSpacing: '0.12em',
            }}
          >
            Secondary Market Limitations
          </p>
          <h1
            style={{
              fontSize: 'clamp(34px, 4vw, 58px)',
              lineHeight: 1.08,
              fontWeight: 850,
              margin: '0 0 14px',
              color: '#fff',
              maxWidth: 860,
            }}
          >
            Why The Slow Lane{' '}
            <span
              style={{
                color: '#74f0d0',
                textShadow: '0 0 26px rgba(116, 240, 208, 0.2)',
              }}
            >
              Costs You
            </span>
          </h1>
          <p
            style={{
              margin: '0 0 22px',
              fontSize: 'clamp(15px, 1.25vw, 19px)',
              color: 'rgba(255,255,255,0.7)',
              lineHeight: 1.45,
              maxWidth: 760,
            }}
          >
            Most exchange-only portfolios are locked into low yield strategies and reduced market access.
          </p>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(12, minmax(0, 1fr))',
              gap: 14,
            }}
          >
            {PAIN_POINTS.map((item, idx) => (
              <div
                key={item.title}
                style={{
                  gridColumn: idx === 4 ? 'span 12' : 'span 6',
                  padding: idx === 4 ? '24px 26px' : '22px 24px',
                  borderRadius: 16,
                  border: `1px solid ${
                    idx === 4 ? 'rgba(116,240,208,0.34)' : 'rgba(255,255,255,0.14)'
                  }`,
                  background:
                    idx === 4
                      ? 'linear-gradient(140deg, rgba(116,240,208,0.18), rgba(50,99,123,0.14) 60%, rgba(17,34,44,0.36))'
                      : 'linear-gradient(140deg, rgba(255,255,255,0.08), rgba(255,255,255,0.02))',
                  minHeight: idx === 4 ? 130 : 120,
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'center',
                  boxShadow:
                    idx === 4
                      ? '0 14px 35px rgba(10, 18, 28, 0.38), inset 0 0 0 1px rgba(116,240,208,0.08)'
                      : '0 10px 28px rgba(8, 14, 24, 0.32)',
                  position: 'relative',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    width: '100%',
                    height: 3,
                    background:
                      idx === 4
                        ? 'linear-gradient(90deg, rgba(116,240,208,0.95), rgba(145,255,232,0.45))'
                        : 'linear-gradient(90deg, rgba(255,255,255,0.3), rgba(255,255,255,0.04))',
                  }}
                />
                <p
                  style={{
                    margin: 0,
                    fontSize: 'clamp(23px, 2.25vw, 34px)',
                    lineHeight: 1.15,
                    fontWeight: 760,
                    color: idx === 4 ? 'rgba(220,255,248,0.98)' : 'rgba(255,255,255,0.96)',
                  }}
                >
                  {item.title}
                </p>
                {!!item.text && (
                  <p
                    style={{
                      margin: '7px 0 0',
                      fontSize: 'clamp(16px, 1.2vw, 20px)',
                      lineHeight: 1.2,
                      fontWeight: 580,
                      color: idx === 4 ? 'rgba(206,246,238,0.78)' : 'rgba(255,255,255,0.68)',
                    }}
                  >
                    {item.text}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </Slide>
  );
}
