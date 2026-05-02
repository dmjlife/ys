import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

export default function TeamSlide() {
  const note = speakerNotes[13];
  return (
    <Slide index={15} noteTitle={note.title} noteText={note.text}>
      <div className="wide-content">
        <div className="two-col">
          <div>
            <p className="subtitle">Who you&apos;ll be working with</p>
            <h2>These aren&apos;t influencers.<br /><span className="accent">These are crypto natives.</span></h2>
            <p>Personally recruited by Frank. Real track records, real reputations. These are who we pair you with.</p>
          </div>
          <div>
            <ul className="team-list">
              <li><span className="role">Hedge Fund Consultants</span> advising 8 and 9-figure crypto yield funds</li>
              <li><span className="role">Venture Capitalists</span> 50x DeFi returns for partners</li>
              <li><span className="role">Blockchain Analysts</span> from leading analysis firms</li>
              <li><span className="role">Regulatory Lawyers</span> advised governments, Binance, and major exchanges</li>
              <li><span className="role">Big Four Professionals</span> senior associates from Ernst &amp; Young</li>
            </ul>
          </div>
        </div>
      </div>
    </Slide>
  );
}
