import Slide from '../Slide';
import { speakerNotes } from '../../data/speakerNotes';

const TABLE_DATA = [
  {
    feature: 'Custody',
    cex: 'Platform-held (Custodial): You are a creditor (like bank) of the exchange.',
    defi: 'User-held (Non-Custodial): You maintain 100% control via private keys.',
  },
  {
    feature: 'KYC/Privacy',
    cex: 'Mandatory: Full identity verification required for all features.',
    defi: 'Minimal/Non-existent: Permissionless access via wallet connection.',
  },
  {
    feature: 'Yield Types',
    cex: 'Passive Staking: Simple lending with platform-set rates.',
    defi: 'Advanced Strategies: Farming, restaking, and yield-trading.',
  },
  {
    feature: 'Execution',
    cex: 'Off-chain: Orders are matched in private, centralized databases.',
    defi: 'On-chain: Transparent execution via AMMs or smart contracts.',
  },
  {
    feature: 'Asset Range',
    cex: "Vetted/Listed: Only coins approved by the platform's legal team.",
    defi: 'Universal: Any token with a liquidity pool is tradable.',
  },
  {
    feature: 'Transparency',
    cex: 'Opaque: Reserves and internal trades are often private.',
    defi: 'Absolute: Every transaction and yield source is verifiable on-chain.',
  },
];

const cellBase = {
  padding: '10px 16px',
  fontSize: 14,
  lineHeight: 1.5,
  borderBottom: '1px solid rgba(255,255,255,0.06)',
  verticalAlign: 'top',
};

export default function CexVsDefi() {
  const note = speakerNotes[4];
  return (
    <Slide index={5} noteTitle={note?.title} noteText={note?.text}>
      <div className="slide-inner" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ maxWidth: 1000, width: '100%', padding: '0 24px' }}>
          <p className="subtitle">The 2026 Feature Landscape</p>
          <h1 style={{ fontSize: 'clamp(28px, 3vw, 40px)', marginBottom: 8 }}>
            CEX vs. <span className="accent">DeFi</span>
          </h1>
          <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 15, maxWidth: 720, marginBottom: 16, lineHeight: 1.6 }}>
            While CEXs offer a "walled garden" experience, DeFi provides a permissionless financial layer that operates 24/7 without intermediaries.
          </p>

          <div style={{ borderRadius: 14, overflow: 'hidden', border: '1px solid rgba(255,255,255,0.08)', background: 'rgba(255,255,255,0.02)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse' }}>
              <thead>
                <tr>
                  <th style={{ ...cellBase, fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,255,255,0.4)', textAlign: 'left', width: '15%', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    Feature
                  </th>
                  <th style={{ ...cellBase, fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'rgba(255,100,100,0.85)', textAlign: 'left', width: '42.5%', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    Centralized Exchange (CEX)
                  </th>
                  <th style={{ ...cellBase, fontWeight: 700, fontSize: 13, textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--bright-turquoise)', textAlign: 'left', width: '42.5%', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                    Decentralized Finance (DeFi)
                  </th>
                </tr>
              </thead>
              <tbody>
                {TABLE_DATA.map((row, i) => (
                  <tr key={row.feature} style={{ background: i % 2 === 0 ? 'transparent' : 'rgba(255,255,255,0.015)' }}>
                    <td style={{ ...cellBase, fontWeight: 700, color: 'rgba(255,255,255,0.8)', fontSize: 13 }}>
                      {row.feature}
                    </td>
                    <td style={{ ...cellBase, color: 'rgba(255,255,255,0.55)' }}>
                      <span style={{ color: 'rgba(255,100,100,0.7)', marginRight: 6 }}>&#10005;</span>
                      {row.cex}
                    </td>
                    <td style={{ ...cellBase, color: 'rgba(255,255,255,0.75)' }}>
                      <span style={{ color: 'var(--bright-turquoise)', marginRight: 6 }}>&#10003;</span>
                      {row.defi}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div style={{ display: 'flex', justifyContent: 'center', marginTop: 20 }}>
            <div style={{ padding: '18px 32px', borderRadius: 14, background: 'rgba(112,250,203,0.04)', border: '1px solid rgba(112,250,203,0.15)', textAlign: 'center', width: 'fit-content' }}>
              <p style={{ margin: 0, fontSize: 19, color: 'rgba(255,255,255,0.85)' }}>
                Where are you? Are you <span style={{ color: 'rgba(255,100,100,0.85)', fontWeight: 700 }}>caged</span> or are you taking advantage of the{' '}
                <span style={{ color: 'var(--bright-turquoise)', fontWeight: 700 }}>most productive capital market?</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Slide>
  );
}
