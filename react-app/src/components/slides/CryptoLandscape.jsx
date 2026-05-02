import Slide from "../Slide";
import { speakerNotes } from "../../data/speakerNotes";

export default function CryptoLandscape() {
  const note = speakerNotes[1];

  return (
    <Slide index={1} noteTitle={note.title} noteText={note.text}>
      <div className="slide-inner cage2-wrap">
        <div className="cage2-grid">
          <section className="cage2-copy">
            <h1 className="cage2-title">
              Most crypto
              <br />
              investors are
              <br />
              stuck in a cage.
            </h1>
            <p className="cage2-text">
              99% are exchange-only holders, and most assume that not much else
              exists outside the walls of Coinbase or Binance.
            </p>
            <p className="cage2-text">
              In reality, they are only scratching the surface. This ignorance
              is costing them dearly.
            </p>
            <div className="cage2-callout">
              ⚠ What&apos;s the impact of being cut off from the primary market?
            </div>
          </section>

          <section className="cage2-visual" aria-label="Primary vs Secondary">
            <div className="cage2-secondary">
              <p className="cage2-secondary-label">Secondary Market</p>
              <p className="cage2-secondary-value">300M</p>
            </div>

            <div className="cage2-primary-dot" />
            <p className="cage2-primary-label">Primary Market</p>
            <p className="cage2-primary-value">~1M</p>
            <p className="cage2-link">ⓘ Primary vs Secondary</p>
          </section>
        </div>
      </div>
    </Slide>
  );
}
