import { useState } from 'react';
import SideNavigation from './SideNavigation.jsx';
import RoundSection from './RoundSection.jsx';

export default function RoundTracePanel({ traceData }) {
  const [openRounds, setOpenRounds] = useState(new Set([0]));
  const [activeRound, setActiveRound] = useState(0);
  const [showDetail, setShowDetail] = useState(true);

  if (!traceData) return null;

  const { rounds } = traceData;

  const toggleRound = (roundIdx) => {
    setOpenRounds(prev => {
      const next = new Set(prev);
      if (next.has(roundIdx)) {
        next.delete(roundIdx);
      } else {
        next.add(roundIdx);
      }
      return next;
    });
  };

  const expandAll = () => {
    setOpenRounds(new Set(rounds.map((_, i) => i)));
  };

  const collapseAll = () => {
    setOpenRounds(new Set());
  };

  const handleNavSelect = (roundNum) => {
    // Find the index in the rounds array matching this round number
    const idx = rounds.findIndex(r => r.round === roundNum);
    if (idx >= 0) {
      setActiveRound(roundNum);
      setOpenRounds(prev => new Set([...prev, idx]));
      const el = document.getElementById(`round-${roundNum}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  if (!showDetail) {
    return (
      <div className="panel">
        <div className="panel__title">
          <span className="panel__title-icon" style={{ background: 'var(--color-navy)' }}>R</span>
          Round Trace
        </div>
        <div className="round-trace__controls">
          <button className="btn btn--secondary btn--small" onClick={() => setShowDetail(true)} id="btn-show-detail">
            SHOW DETAIL
          </button>
        </div>
        <div className="empty-state" style={{ padding: '24px' }}>
          <div className="empty-state__text">Round trace tersembunyi. Klik SHOW DETAIL untuk menampilkan.</div>
        </div>
      </div>
    );
  }

  return (
    <div className="panel">
      <div className="panel__title">
        <span className="panel__title-icon" style={{ background: 'var(--color-navy)' }}>R</span>
        Round Trace ({traceData.mode === 'encrypt' ? 'Encryption' : 'Decryption'})
      </div>

      <div className="round-trace">
        <div className="round-trace__controls">
          <button className="btn btn--secondary btn--small" onClick={expandAll} id="btn-expand-all">
            EXPAND ALL
          </button>
          <button className="btn btn--secondary btn--small" onClick={collapseAll} id="btn-collapse-all">
            COLLAPSE ALL
          </button>
          <button className="btn btn--secondary btn--small" onClick={() => setShowDetail(false)} id="btn-hide-detail">
            HIDE DETAIL
          </button>
        </div>

        <div className="round-trace__layout">
          <div className="round-trace__nav">
            <SideNavigation
              rounds={rounds}
              activeRound={activeRound}
              onSelect={handleNavSelect}
            />
          </div>
          <div className="round-trace__content">
            {rounds.map((rd, idx) => (
              <RoundSection
                key={idx}
                roundData={rd}
                isOpen={openRounds.has(idx)}
                onToggle={() => toggleRound(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
