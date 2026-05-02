import { useEffect, useState } from 'react';
import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';
import { useDeck } from '../../hooks/useDeck';
import nobodyLeavesHereVideo from '../../assets/videos/Nobody-Leaves-Here.mp4';

export default function CryptoNativeResearchV2() {
  const note = speakerNotes[8];
  const { current } = useDeck();
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    if (current !== 9) setVideoOpen(false);
  }, [current]);

  useEffect(() => {
    if (!videoOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setVideoOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [videoOpen]);

  return (
    <Slide index={10} noteTitle={note.title} noteText={note.text}>
      <div className="wide-content research9-layout">
        <div className="research9-left">
          <p className="research9-kicker">Your own dedicated research arm</p>
          <h2>Market Research &amp; Intelligence</h2>
          <p className="research9-lead">
            Operate like a hedge fund owner with a team doing due-diligence and deep market research on your behalf.
          </p>
          <button
            type="button"
            className="research9-video-btn"
            onClick={() => setVideoOpen(true)}
          >
            Watch: Nobody Leaves Here
          </button>
        </div>

        <div className="research9-right">
          <div className="research9-card">
            <p className="research9-card-label">Coverage</p>
            <p className="research9-card-title">From 18,000+ assets and 10,000+ yield products to a focused shortlist.</p>
          </div>
          <div className="research9-grid">
            <div className="research9-mini-card">
              <p className="research9-mini-title">Due-Diligence</p>
              <p>Protocol risk, liquidity depth, tokenomics, and execution windows.</p>
            </div>
            <div className="research9-mini-card">
              <p className="research9-mini-title">Actionable Intelligence</p>
              <p>Clear entries, exits, and rotations instead of noisy social media narratives.</p>
            </div>
            <div className="research9-mini-card">
              <p className="research9-mini-title">Portfolio Ops</p>
              <p>Structured decisions that help preserve downside and compound upside.</p>
            </div>
            <div className="research9-mini-card research9-mini-card-accent">
              <p className="research9-mini-title">Operating Model</p>
              <p>You lead allocation. Your research arm does the heavy lifting.</p>
            </div>
          </div>
        </div>
      </div>

      {videoOpen && (
        <div className="research9-modal-overlay" onClick={() => setVideoOpen(false)}>
          <div className="research9-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="research9-modal-close"
              onClick={() => setVideoOpen(false)}
              aria-label="Close video modal"
            >
              &times;
            </button>
            <p className="research9-modal-title">Nobody Leaves Here</p>
            <video
              src={nobodyLeavesHereVideo}
              controls
              autoPlay
              playsInline
              className="research9-video"
            />
          </div>
        </div>
      )}
    </Slide>
  );
}
