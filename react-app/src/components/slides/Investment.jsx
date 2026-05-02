import { useEffect, useState } from 'react';
import Slide from '../Slide';
import PricingDots from '../PricingDots';
import { speakerNotes } from '../../data/speakerNotes';
import { useDeck } from '../../hooks/useDeck';
import { pricingData } from '../../data/priceData';
import yslNyImage from '../../assets/ysl-ny.jpg';
import nyTeamImage from '../../assets/ny-team.jpg';

const HNW_EVENT_IMAGES = [
  { src: yslNyImage, alt: 'Yieldschool NYC event dinner' },
  { src: nyTeamImage, alt: 'Yieldschool NYC team photo' },
];

function LineItem({ label, detail, border }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', borderBottom: border ? '1px solid rgba(255,255,255,0.06)' : 'none' }}>
      <span style={{ fontWeight: 400, fontSize: 15, color: 'rgba(255,255,255,0.8)' }}>{label}</span>
      <span style={{ fontWeight: 500, fontSize: 15, color: 'rgba(255,255,255,0.45)' }}>{detail}</span>
    </div>
  );
}

function Bullet({ children, accent }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 12, lineHeight: 1.5, color: accent ? 'var(--bright-turquoise)' : 'rgba(255,255,255,0.55)' }}>
      <span style={{ color: 'var(--bright-turquoise)', flexShrink: 0, marginTop: 1 }}>&#9679;</span>
      <span>{children}</span>
    </div>
  );
}

function SubBullet({ children }) {
  return (
    <div style={{ display: 'flex', gap: 8, alignItems: 'flex-start', fontSize: 11, lineHeight: 1.5, color: 'rgba(255,255,255,0.4)', paddingLeft: 16 }}>
      <span style={{ color: 'rgba(255,255,255,0.25)', flexShrink: 0, marginTop: 1 }}>&#9702;</span>
      <span>{children}</span>
    </div>
  );
}

function ConsultantAccordion({ detail }) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div
        onClick={() => setOpen(!open)}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', cursor: 'pointer', userSelect: 'none' }}
      >
        <span style={{ fontWeight: 400, fontSize: 15, color: 'rgba(255,255,255,0.8)' }}>Primary Market Consultant</span>
        <span style={{ fontWeight: 500, fontSize: 15, color: 'rgba(255,255,255,0.45)' }}>{detail}</span>
      </div>
      <div style={{
        maxHeight: open ? 300 : 0,
        overflow: 'hidden',
        transition: 'max-height 0.3s ease, opacity 0.25s ease',
        opacity: open ? 1 : 0,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, padding: '4px 0 14px 8px' }}>
          <Bullet>Regular consultant video calls</Bullet>
          <SubBullet>3 &#215; 50-min calls in the first two weeks</SubBullet>
          <SubBullet>1 &#215; 50-min call every week ongoing</SubBullet>
          <SubBullet>SMS & email access anytime</SubBullet>
          <Bullet>Weekly office hours session &mdash; Q&A, findings, ideas</Bullet>
          <Bullet>Weekly market intelligence summary (email + Loom)</Bullet>
        </div>
      </div>
    </div>
  );
}

function HnwInvestorAccordion({ detail }) {
  const [open, setOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  const handleToggle = () => {
    if (open) setIsModalOpen(false);
    setOpen(!open);
  };

  const handlePrev = () => {
    setActiveImage((curr) => (curr - 1 + HNW_EVENT_IMAGES.length) % HNW_EVENT_IMAGES.length);
  };

  const handleNext = () => {
    setActiveImage((curr) => (curr + 1) % HNW_EVENT_IMAGES.length);
  };

  return (
    <div style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
      <div
        onClick={handleToggle}
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 0', cursor: 'pointer', userSelect: 'none' }}
      >
        <span style={{ fontWeight: 400, fontSize: 15, color: 'rgba(255,255,255,0.8)' }}>HNW Crypto Investor Community</span>
        <span style={{ fontWeight: 500, fontSize: 15, color: 'rgba(255,255,255,0.45)' }}>{detail}</span>
      </div>
      <div
        style={{
          maxHeight: open ? 220 : 0,
          overflow: 'hidden',
          transition: 'max-height 0.3s ease, opacity 0.25s ease',
          opacity: open ? 1 : 0,
        }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 5, padding: '4px 0 14px 8px' }}>
          <Bullet>Messaging within platform or network directly.</Bullet>
          <Bullet>In-Person Events</Bullet>
          <div style={{ fontSize: 11, lineHeight: 1.5, color: 'rgba(255,255,255,0.4)', paddingLeft: 32 }}>
            - Most recent:{' '}
            <button
              type="button"
              onClick={() => {
                setActiveImage(0);
                setIsModalOpen(true);
              }}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                color: 'var(--bright-turquoise)',
                textDecoration: 'underline',
                cursor: 'pointer',
                font: 'inherit',
              }}
            >
              NYC event &amp; dinner
            </button>{' '}
            (19th March)
          </div>
        </div>
      </div>
      <EventCarouselModal
        open={isModalOpen}
        activeImage={activeImage}
        onClose={() => setIsModalOpen(false)}
        onPrev={handlePrev}
        onNext={handleNext}
        onSelect={(index) => setActiveImage(index)}
      />
    </div>
  );
}

function EventCarouselModal({ open, activeImage, onClose, onPrev, onNext, onSelect }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose, onPrev, onNext]);

  if (!open) return null;

  const current = HNW_EVENT_IMAGES[activeImage];

  return (
    <div className="bio-modal-overlay active" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div style={{
        background: '#0a1e2e',
        border: '1px solid rgba(112, 250, 203, 0.2)',
        borderRadius: 16,
        padding: '26px 18px 16px',
        width: 'min(920px, 92vw)',
        position: 'relative',
      }}>
        <button
          type="button"
          onClick={onClose}
          style={{
            position: 'absolute',
            top: 10,
            right: 14,
            background: 'none',
            border: 'none',
            color: 'rgba(255,255,255,0.45)',
            fontSize: 24,
            cursor: 'pointer',
            lineHeight: 1,
          }}
          aria-label="Close modal"
        >
          &times;
        </button>
        <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--white)', textAlign: 'center', marginBottom: 12 }}>
          NYC event &amp; dinner
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <button
            type="button"
            onClick={onPrev}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: 'var(--white)',
              borderRadius: 999,
              width: 34,
              height: 34,
              cursor: 'pointer',
              flexShrink: 0,
            }}
            aria-label="Previous image"
          >
            ‹
          </button>
          <div style={{
            flex: 1,
            borderRadius: 10,
            overflow: 'hidden',
            border: '1px solid rgba(255,255,255,0.12)',
            background: 'rgba(255,255,255,0.02)',
          }}>
            <img
              src={current.src}
              alt={current.alt}
              style={{
                width: '100%',
                maxHeight: '65vh',
                objectFit: 'contain',
                display: 'block',
              }}
            />
          </div>
          <button
            type="button"
            onClick={onNext}
            style={{
              background: 'rgba(255,255,255,0.06)',
              border: '1px solid rgba(255,255,255,0.16)',
              color: 'var(--white)',
              borderRadius: 999,
              width: 34,
              height: 34,
              cursor: 'pointer',
              flexShrink: 0,
            }}
            aria-label="Next image"
          >
            ›
          </button>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', gap: 8, marginTop: 12 }}>
          {HNW_EVENT_IMAGES.map((image, index) => (
            <button
              key={image.src}
              type="button"
              onClick={() => onSelect(index)}
              style={{
                width: 8,
                height: 8,
                borderRadius: 999,
                border: 'none',
                cursor: 'pointer',
                background: index === activeImage ? 'var(--bright-turquoise)' : 'rgba(255,255,255,0.3)',
                padding: 0,
              }}
              aria-label={`Show image ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function TierCard({ opt, highlight, showPrice }) {
  const d = pricingData[opt];
  const months = opt === 1 ? '3' : opt === 2 ? '6' : '12';
  return (
    <div style={{
      borderRadius: 16, padding: '32px 24px', textAlign: 'center',
      border: `1px solid ${highlight ? 'rgba(112,250,203,0.3)' : 'rgba(255,255,255,0.08)'}`,
      background: highlight ? 'rgba(112,250,203,0.04)' : 'rgba(255,255,255,0.03)',
    }}>
      <p style={{ fontSize: 13, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', marginBottom: 16 }}>{months} Month Consultant</p>
      <div style={{ fontWeight: 800, fontSize: 'clamp(28px,3.5vw,44px)', color: highlight ? 'var(--bright-turquoise)' : 'var(--white)', letterSpacing: '-0.02em' }}>
        {showPrice ? d.price : '\u00A0'}
      </div>
      <div style={{ marginTop: 16, fontSize: 14, color: 'rgba(255,255,255,0.45)' }}>{d.consultant}</div>
      <div style={{ marginTop: 8, fontSize: 13, color: 'rgba(255,255,255,0.35)' }}>+ 2yr platform, research, community, support</div>
    </div>
  );
}

function SinglePackage({ opt, showPrice, showPriceBox }) {
  const d = pricingData[opt];
  return (
    <>
      <h2 style={{ fontSize: 'clamp(22px, 2.5vw, 32px)', marginBottom: 4 }}>Everything we just covered.<br /><span className="accent">One simple package.</span></h2>
      <div className="divider" />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 0, marginTop: 20, textAlign: 'left', maxWidth: 560, marginLeft: 'auto', marginRight: 'auto' }}>
        <ConsultantAccordion detail={d.consultant} />
        <LineItem label="Full Membership Access" detail="2 years" border />
        <HnwInvestorAccordion detail="Included" />
        <LineItem label="Crypto Native Research" detail="Included" border />
        <LineItem label="12hr/day 7-Day Live Support" detail="Included" border />
        <LineItem label="Member Success Team" detail="Included" />
      </div>
      {showPrice && showPriceBox && (
        <div style={{ marginTop: 24, padding: '20px 36px', borderRadius: 16, background: 'rgba(112,250,203,0.06)', border: '1px solid rgba(112,250,203,0.2)', display: 'inline-block' }}>
          <p style={{ fontSize: 14, color: 'rgba(255,255,255,0.45)', marginBottom: 6 }}>Your investment</p>
          <span className="big-number accent" style={{ fontSize: 'clamp(40px,5vw,64px)' }}>{d.price}</span>
        </div>
      )}
    </>
  );
}

function AllThreePackages({ showPrice }) {
  return (
    <>
      <p className="subtitle">The investment</p>
      <h2>Choose your <span className="accent">level of support.</span></h2>
      <div className="divider" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20, marginTop: 32 }}>
        <TierCard opt={1} showPrice={showPrice} />
        <TierCard opt={2} highlight showPrice={showPrice} />
        <TierCard opt={3} showPrice={showPrice} />
      </div>
      <p style={{ marginTop: 24, fontSize: 14, color: 'rgba(255,255,255,0.35)' }}>
        All packages include full membership access, research, community, and support.
      </p>
    </>
  );
}

export function InvestmentHidden() {
  const note = speakerNotes[17];
  const { pricingOption } = useDeck();
  return (
    <Slide index={19} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: pricingOption === 4 ? 1000 : 800 }}>
        {pricingOption === 4
          ? <AllThreePackages showPrice={false} />
          : <SinglePackage opt={pricingOption} showPrice={false} showPriceBox={false} />
        }
      </div>
      <PricingDots />
    </Slide>
  );
}

function MarketJourney() {
  const boxStyle = {
    borderRadius: 14,
    padding: '10px 20px',
    textAlign: 'center',
    minWidth: 160,
  };
  const arrowStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: 6,
    color: 'var(--bright-turquoise)',
    fontSize: 22,
    fontWeight: 700,
  };
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 16, marginBottom: 24, flexWrap: 'wrap' }}>
      {/* Secondary Market */}
      <div style={{ ...boxStyle, border: '1px solid rgba(255,100,100,0.25)', background: 'rgba(255,100,100,0.06)', maxWidth: 200 }}>
        <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,100,100,0.7)', marginBottom: 4 }}>Where you are</p>
        <p style={{ fontSize: 17, fontWeight: 700, color: 'rgba(255,255,255,0.85)', margin: 0 }}>Secondary Market</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', margin: '4px 0 0' }}>Exchanges · Retail access</p>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: '8px 0 0', fontStyle: 'italic', lineHeight: 1.4 }}>"I know there's more out there, but I don't know how to reach it."</p>
      </div>

      {/* Arrow + Yieldschool badge */}
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
        <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.3)', margin: '0 0 6px', fontStyle: 'italic', maxWidth: 100, textAlign: 'center', lineHeight: 1.3 }}>Uncertain how to cross</p>
        <div style={arrowStyle}>
          <svg width="60" height="20" viewBox="0 0 60 20" fill="none">
            <line x1="0" y1="10" x2="48" y2="10" stroke="var(--bright-turquoise)" strokeWidth="2" strokeDasharray="4 3" />
            <polygon points="48,4 58,10 48,16" fill="var(--bright-turquoise)" />
          </svg>
        </div>
        <span style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.12em', color: 'var(--bright-turquoise)', opacity: 0.7 }}>We bridge the gap</span>
      </div>

      {/* Primary Market */}
      <div style={{ ...boxStyle, border: '1px solid rgba(112,250,203,0.3)', background: 'rgba(112,250,203,0.06)' }}>
        <p style={{ fontSize: 11, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--bright-turquoise)', marginBottom: 4, opacity: 0.8 }}>Where we take you</p>
        <p style={{ fontSize: 17, fontWeight: 700, color: 'rgba(255,255,255,0.95)', margin: 0 }}>Primary Market</p>
        <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', margin: '4px 0 0' }}>DeFi · Early access · Higher yield</p>
      </div>
    </div>
  );
}

export function InvestmentRevealed() {
  const note = speakerNotes[18];
  const { pricingOption } = useDeck();
  return (
    <Slide index={20} noteTitle={note.title} noteText={note.text}>
      <div className="centered" style={{ maxWidth: pricingOption === 4 ? 1000 : 800 }}>
        <MarketJourney />
        {pricingOption === 4
          ? <AllThreePackages showPrice />
          : <SinglePackage opt={pricingOption} showPrice showPriceBox />
        }
      </div>
      <PricingDots />
    </Slide>
  );
}
