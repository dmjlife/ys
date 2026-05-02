import Slide from "../Slide";
import { speakerNotes } from "../../data/speakerNotes";

export default function TwoPaths() {
  return (
    <Slide
      index={3}
      noteTitle={speakerNotes[2]?.title}
      noteText={speakerNotes[2]?.text}
    >
      <div className="tp-grid">
        <section className="tp-panel tp-left">
          <div className="tp-content tp-content-left">
            <h2 className="tp-title tp-title-left">Secondary Market Returns</h2>
            <p className="tp-kicker tp-kicker-left">Coinbase, Binance & similar</p>

            <div className="tp-card tp-card-left">
              <p className="tp-section tp-section-left">Financial</p>
              <p className="tp-subsection tp-subsection-left">Yield</p>
              <ul className="tp-list tp-list-left">
                <li>
                  <span className="tp-strong">Stablecoins</span> (e.g. USDC):
                  3.5%
                </li>
                <li>
                  <span className="tp-strong">Crypto</span> (e.g. ETH): 2%
                </li>
                <li>
                  <span className="tp-strong">Yield Options</span>: Staking
                </li>
              </ul>
            </div>

            <div className="tp-card tp-card-left">
              <p className="tp-section tp-section-left">Main Points</p>
              <ul className="tp-list tp-list-left">
                <li>Convenient to swap between crypto and fiat.</li>
                <li>Cannot access new, early projects.</li>
                <li>
                  No self-custody - assets legally owned by platform, you are
                  creditor (like traditional bank).
                </li>
                <li>
                  No privacy as KYC Mandatory with full identity verification
                  required.
                </li>
                <li>Low yield means maximum exposure to bear markets..</li>
              </ul>
            </div>
          </div>
        </section>

        <div className="tp-divider" />

        <section className="tp-panel tp-right">
          <div className="tp-content tp-content-right">
            <h2 className="tp-title tp-title-right">Primary Market Returns</h2>
            <p className="tp-kicker tp-kicker-right">
              DeFi · On-chain · Permissionless
            </p>

            <div className="tp-card tp-card-right">
              <p className="tp-section tp-section-right">Yield</p>
              <ul className="tp-list tp-list-right">
                <li>
                  <span className="tp-strong">Stablecoins</span> (e.g. USDC):
                  10-20%
                </li>
                <li>
                  <span className="tp-strong">Bluechip</span> (e.g. ETH, SOL):
                  20-70%+
                </li>
                <li>
                  Options: Staking, Lending, Liquidity, Restaking, Yield
                  Trading.
                </li>
              </ul>
            </div>

            <div className="tp-card tp-card-right">
              <p className="tp-section tp-section-right">Main Points</p>
              <ul className="tp-list tp-list-right">
                <li>Access to all assets available.</li>
                <li>Full ownership and security via self-custody.</li>
                <li>Better privacy with wallet-based, permissionless access.</li>
                <li>
                  Earn through bear markets instead of only waiting for price
                  appreciation.
                </li>
                <li>
                  Transparent on-chain positions and faster execution across
                  DeFi strategies.
                </li>
              </ul>
            </div>
          </div>
        </section>
      </div>
    </Slide>
  );
}
