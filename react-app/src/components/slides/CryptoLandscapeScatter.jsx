import Slide from "../Slide";
import { speakerNotes } from "../../data/speakerNotes";

const W = 820;
const H = 400;
const SEC_X = Math.round(W * 0.64);
const SEC_W = W - SEC_X;
const SEC_H = Math.round(H * 0.5);

function makeDots(count, xMin, xMax, yMin, yMax, seed) {
  const dots = [];
  let s = seed >>> 0;
  for (let i = 0; i < count; i += 1) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const x = xMin + ((s % 9973) / 9973) * (xMax - xMin);
    s = (s * 1664525 + 1013904223) >>> 0;
    const y = yMin + ((s % 9973) / 9973) * (yMax - yMin);
    dots.push({ x, y });
  }
  return dots;
}

const primaryDots = makeDots(38, 14, SEC_X - 14, 14, H - 14, 7);
const secondaryDots = makeDots(130, SEC_X + 10, W - 10, 10, SEC_H - 10, 31);
const lowerRightPrimaryDots = makeDots(
  27,
  SEC_X + 10,
  W - 10,
  SEC_H + 10,
  H - 10,
  87,
);

export default function CryptoLandscapeScatter() {
  const note = speakerNotes[0];

  return (
    <Slide index={1} noteTitle={note.title} noteText={note.text}>
      <div
        className="slide-inner"
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          width: "100%",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <p
            style={{
              fontWeight: 700,
              fontSize: 12,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              color: "rgba(255,255,255,0.35)",
              marginBottom: 8,
            }}
          >
            The Crypto Universe
          </p>
          <h1
            style={{
              fontSize: "clamp(26px, 2.8vw, 40px)",
              fontWeight: 700,
              margin: 0,
              lineHeight: 1.2,
            }}
          >
            Most crypto investors don't realise they're{" "}
            <span style={{ color: "rgba(255,100,100,0.9)" }}>
              stuck in a cage
            </span>
            .
          </h1>
        </div>

        <svg
          viewBox={`0 0 ${W} ${H}`}
          style={{ width: "100%", maxWidth: 860, height: "auto" }}
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x={0}
            y={0}
            width={W}
            height={H}
            rx={12}
            fill="rgba(255,255,255,0.02)"
            stroke="rgba(112,250,203,0.25)"
            strokeWidth={1.5}
          />

          <text
            x={16}
            y={30}
            fill="rgba(112,250,203,0.7)"
            fontSize={16}
            fontWeight="700"
            style={{ letterSpacing: "0", textTransform: "uppercase" }}
          >
            PRIMARY MARKETS
          </text>
          <text x={16} y={54} fill="rgba(255,255,255,0.42)" fontSize={14}>
            DeFi · All protocols · Full product spectrum
          </text>

          {primaryDots.map((d, i) => (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={2.8}
              fill="rgba(112,250,203,0.4)"
            />
          ))}
          {lowerRightPrimaryDots.map((d, i) => (
            <circle
              key={`lr-${i}`}
              cx={d.x}
              cy={d.y}
              r={2.8}
              fill="rgba(112,250,203,0.4)"
            />
          ))}

          <text
            x={16}
            y={H - 36}
            fill="rgba(112,250,203,0.95)"
            fontSize={30}
            fontWeight="700"
          >
            1M
          </text>
          <text x={16} y={H - 14} fill="rgba(255,255,255,0.3)" fontSize={11}>
            active investors
          </text>

          <line
            x1={SEC_X}
            y1={0}
            x2={SEC_X}
            y2={SEC_H}
            stroke="rgba(255,100,100,0.35)"
            strokeWidth={1.2}
            strokeDasharray="6,5"
          />

          <rect
            x={SEC_X}
            y={0}
            width={SEC_W}
            height={SEC_H}
            fill="rgba(255,50,50,0.07)"
          />
          <line
            x1={SEC_X}
            y1={SEC_H}
            x2={W}
            y2={SEC_H}
            stroke="rgba(255,100,100,0.35)"
            strokeWidth={1}
            strokeDasharray="4,4"
          />
          <line
            x1={W - 1}
            y1={0}
            x2={W - 1}
            y2={SEC_H}
            stroke="rgba(255,100,100,0.35)"
            strokeWidth={1}
            strokeDasharray="4,4"
          />

          <text
            x={SEC_X + 12}
            y={30}
            fill="rgba(255,100,100,0.8)"
            fontSize={16}
            fontWeight="700"
            style={{ letterSpacing: "0", textTransform: "uppercase" }}
          >
            SECONDARY MARKETS
          </text>
          <text
            x={SEC_X + 12}
            y={54}
            fill="rgba(255,255,255,0.42)"
            fontSize={14}
          >
            Coinbase · Binance · CEXs
          </text>

          {secondaryDots.map((d, i) => (
            <circle
              key={i}
              cx={d.x}
              cy={d.y}
              r={2.8}
              fill="rgba(255,100,100,0.5)"
            />
          ))}

          <text
            x={SEC_X + 12}
            y={SEC_H - 36}
            fill="rgba(255,255,255,0.95)"
            fontSize={30}
            fontWeight="700"
          >
            260M
          </text>
          <text
            x={SEC_X + 12}
            y={SEC_H - 14}
            fill="rgba(255,255,255,0.3)"
            fontSize={11}
          >
            users crowded here
          </text>

        </svg>

        <div
          style={{
            width: "100%",
            maxWidth: 860,
            display: "flex",
            flexDirection: "column",
            gap: 14,
            marginTop: 2,
            alignItems: "center",
          }}
        >
          <p
            style={{
              margin: 0,
              fontSize: 16,
              lineHeight: 1.45,
              color: "rgba(255,255,255,0.82)",
            }}
          >
            99% are exchange-only holders, and most assume that not much else
            exists outside the walls of Coinbase or Binance. In reality, they
            are only scratching the surface. This ignorance is costing them
            dearly.
          </p>
          <p
            style={{
              display: "none",
              margin: 0,
              fontSize: 16,
              lineHeight: 1.45,
              color: "rgba(255,255,255,0.82)",
              textWrap: "balance",
            }}
          >
            In reality, they are only scratching the surface. This ignorance is
            costing them dearly.
          </p>
          <div
            style={{
              width: "fit-content",
              marginTop: 2,
              borderRadius: 12,
              border: "1px solid rgba(225,176,79,0.35)",
              background: "rgba(27,38,49,0.72)",
              padding: "12px 18px",
              color: "rgba(232,179,77,0.96)",
              fontSize: 17,
              lineHeight: 1.35,
              fontStyle: "italic",
              fontWeight: 600,
            }}
          >
            ⚠ What&apos;s the impact of being cut off from the primary market?
          </div>
        </div>
      </div>
    </Slide>
  );
}
