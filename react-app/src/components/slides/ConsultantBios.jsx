import { useState } from "react";
import Slide from "../Slide";
import BioModal from "../BioModal";
import { speakerNotes } from "../../data/speakerNotes";
import { bioData } from "../../data/bioData";

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const consultants = [
  {
    key: "rob",
    img: "Rob-Ripley.jpg",
    oneliner: (
      <>
        <span>Strategy Analyst, Reserve (RSR)</span> — crypto operator since
        2012.
      </>
    ),
  },
  {
    key: "david",
    img: "David-Doss.jpg",
    oneliner: (
      <>
        <span>Fulbright Scholar (UC Berkeley)</span> — worked with Citi, Gemini
        &amp; Circle.
      </>
    ),
  },
  {
    key: "danilo",
    img: "Danilo-Calabrese.jpg",
    oneliner: (
      <>
        <span>Principal, Iconium Blockchain Ventures</span> — $50M AUM fund.
      </>
    ),
  },
  {
    key: "callum",
    img: "Callum-Toner.jpg",
    oneliner: (
      <>
        <span>50x returns</span> managing a crypto fund in the Ethereum
        ecosystem.
      </>
    ),
  },
  {
    key: "vishal",
    img: "Vishal-Patel.jpg",
    oneliner: (
      <>
        <span>Management Consultant, EY</span> — advised Coinbase, Kraken &amp;
        BNYM.
      </>
    ),
  },
  {
    key: "nathan",
    img: "Nathan-Thompson.jpg",
    oneliner: (
      <>
        <span>Analyst at Bybit</span> &amp; Head of Growth at YieldNest Finance.
      </>
    ),
  },
];

const hiddenConsultants = [
  {
    key: "craig",
    img: "Craig-Ryan.jpg",
    oneliner: (
      <>
        <span>Scaled Chainalysis</span> — the $8.6B blockchain data platform.
      </>
    ),
  },
  {
    key: "rafael",
    img: "Rafael-Luque.jpg",
    oneliner: (
      <>
        <span>10+ years</span> building crypto protocols — Apple, OpenAI,
        HashLab.
      </>
    ),
  },
  {
    key: "geoffrey",
    img: "Geoffrey-Momerency.jpg",
    oneliner: (
      <>
        <span>9x portfolio growth</span> in three years — advises hedge funds.
      </>
    ),
  },
  {
    key: "sean",
    img: "Sean-Roemer.jpg",
    oneliner: (
      <>
        <span>12+ years management expertise</span> applied to crypto
        portfolios.
      </>
    ),
  },
  {
    key: "alkis",
    img: "Alkis-Boumpoulis.jpg",
    oneliner: (
      <>
        <span>Founder, Solarbeam</span> — built a DEX in the Polkadot ecosystem.
      </>
    ),
  },
  {
    key: "javier",
    img: "Javier-Visedo.jpg",
    oneliner: (
      <>
        <span>Web3 Spain Head, NTT Data</span> — 70% deal flow increase.
      </>
    ),
  },
];

function BioCard({ data, onShowBio }) {
  return (
    <div className="bio-card">
      <img src={`/YS-consultants/${data.img}`} alt={bioData[data.key].name} />
      <div className="bio-name">{bioData[data.key].name}</div>
      <p className="bio-oneliner">{data.oneliner}</p>
      <button className="bio-more" onClick={() => onShowBio(data.key)}>
        Read more
      </button>
    </div>
  );
}

export default function ConsultantBios() {
  const note = speakerNotes[14];
  const [activeBio, setActiveBio] = useState(null);
  const [showAll, setShowAll] = useState(false);

  return (
    <Slide index={16} noteTitle={note.title} noteText={note.text}>
      <div
        className="slide-inner"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        <p
          style={{
            textAlign: "center",
            fontWeight: 700,
            fontSize: 18,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "var(--bright-turquoise)",
            marginBottom: 20,
          }}
        >
          Meet Your Guides
        </p>
        <p
          style={{
            textAlign: "center",
            fontWeight: 700,
            fontSize: 14,
            textTransform: "uppercase",
            letterSpacing: "0.1em",
            color: "#fff",
            marginBottom: 16,
          }}
        >
          Our Consultants
        </p>
        <div className="bio-grid">
          {consultants.map((c) => (
            <BioCard key={c.key} data={c} onShowBio={setActiveBio} />
          ))}
          {showAll &&
            hiddenConsultants.map((c) => (
              <BioCard key={c.key} data={c} onShowBio={setActiveBio} />
            ))}
        </div>
        {!showAll && (
          <button
            onClick={() => setShowAll(true)}
            style={{
              marginTop: 20,
              background: "none",
              border: "1px solid rgba(112,250,203,0.3)",
              color: "var(--bright-turquoise)",
              fontFamily: "'Inter',sans-serif",
              fontSize: 14,
              fontWeight: 500,
              padding: "10px 28px",
              borderRadius: 8,
              cursor: "pointer",
            }}
          >
            Show all consultants ↓
          </button>
        )}
      </div>
      {activeBio && (
        <BioModal
          data={bioData[activeBio]}
          onClose={() => setActiveBio(null)}
        />
      )}
    </Slide>
  );
}
