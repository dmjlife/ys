import Slide from "../Slide";
import { speakerNotes } from "../../data/speakerNotes";

export default function PrimaryVsSecondary() {
  const note = speakerNotes[0];

  return (
    <Slide index={2} noteTitle={note.title} noteText={note.text}>
      <div className="slide-inner pvs2-wrap">
        <div className="pvs2-stage">
          <div className="pvs2-primary-frame">
            <div className="pvs2-primary-center">
              <p className="pvs2-primary-title">Primary Market</p>
              <p className="pvs2-primary-people">1M users</p>
            </div>

            <div className="pvs2-secondary-cluster">
              <p className="pvs2-secondary-head">Secondary Markets</p>
              <div className="pvs2-secondary-card">
                <div className="pvs2-exchange pvs2-exchange-coinbase">
                  Coinbase
                </div>
                <div className="pvs2-exchange pvs2-exchange-binance">
                  Binance
                </div>
                <div className="pvs2-exchange pvs2-exchange-kraken">Kraken</div>
              </div>
              <p className="pvs2-secondary-people">300M Users</p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
