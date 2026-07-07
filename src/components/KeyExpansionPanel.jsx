import { useState } from 'react';
import StateMatrix from './StateMatrix.jsx';
import { bytesToHex } from '../utils/byteUtils.js';

export default function KeyExpansionPanel({ keyExpansion }) {
  const [isOpen, setIsOpen] = useState(false);
  const [showWords, setShowWords] = useState(false);
  const [showGSteps, setShowGSteps] = useState(false);
  const [showRoundKeys, setShowRoundKeys] = useState(true);

  if (!keyExpansion) return null;

  const { initialKeyMatrix, words, gFunctionSteps, roundKeys } = keyExpansion;

  return (
    <div className="collapsible">
      <div className="collapsible__header" onClick={() => setIsOpen(!isOpen)}>
        <span className="collapsible__title">Key Expansion</span>
        <span className={`collapsible__toggle ${isOpen ? 'collapsible__toggle--open' : ''}`}>
          &#9660;
        </span>
      </div>
      <div className={`collapsible__body ${isOpen ? 'collapsible__body--open' : ''}`}>
        <div className="collapsible__content">
          <div className="key-expansion">

            {/* Initial Key Matrix */}
            <div className="key-expansion__section">
              <div className="key-expansion__section-title">Initial Key (State Matrix)</div>
              <StateMatrix state={initialKeyMatrix} variant="key-expansion" />
            </div>

            {/* Toggle controls */}
            <div className="button-row">
              <button
                className={`btn btn--small ${showWords ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setShowWords(!showWords)}
              >
                {showWords ? 'Hide' : 'Show'} W[0]-W[43]
              </button>
              <button
                className={`btn btn--small ${showGSteps ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setShowGSteps(!showGSteps)}
              >
                {showGSteps ? 'Hide' : 'Show'} g-Function Steps
              </button>
              <button
                className={`btn btn--small ${showRoundKeys ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setShowRoundKeys(!showRoundKeys)}
              >
                {showRoundKeys ? 'Hide' : 'Show'} Round Keys
              </button>
            </div>

            {/* Word Table W[0]-W[43] */}
            {showWords && (
              <div className="key-expansion__section">
                <div className="key-expansion__section-title">Words W[0] - W[43]</div>
                <div style={{ overflowX: 'auto' }}>
                  <table className="word-table">
                    <thead>
                      <tr>
                        <th>Index</th>
                        <th>Value</th>
                        <th>Source</th>
                      </tr>
                    </thead>
                    <tbody>
                      {words.map(w => (
                        <tr key={w.index}>
                          <td>W[{w.index}]</td>
                          <td>{w.value.join(' ')}</td>
                          <td className="word-table__source">{w.source}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* g-Function Steps */}
            {showGSteps && (
              <div className="key-expansion__section">
                <div className="key-expansion__section-title">g-Function Detail (per Round)</div>
                {gFunctionSteps.map(g => (
                  <div key={g.round} className="g-function-step">
                    <div className="g-function-step__title">Round {g.round} g-function</div>
                    <div className="g-function-step__row">
                      <span className="g-function-step__label">Input W[{g.round * 4 - 1}]:</span>
                      <span className="g-function-step__value">{g.inputWord.join(' ')}</span>
                    </div>
                    <div className="g-function-step__row">
                      <span className="g-function-step__label">RotWord:</span>
                      <span className="g-function-step__value">{g.rotWord.join(' ')}</span>
                    </div>
                    <div className="g-function-step__row">
                      <span className="g-function-step__label">SubWord:</span>
                      <span className="g-function-step__value">{g.subWord.join(' ')}</span>
                    </div>
                    <div className="g-function-step__row">
                      <span className="g-function-step__label">Rcon[{g.round}]:</span>
                      <span className="g-function-step__value">{g.rcon.join(' ')}</span>
                    </div>
                    <div className="g-function-step__row">
                      <span className="g-function-step__label">After XOR Rcon:</span>
                      <span className="g-function-step__value">{g.afterRcon.join(' ')}</span>
                    </div>
                    <div className="g-function-step__row">
                      <span className="g-function-step__label">Result:</span>
                      <span className="g-function-step__value" style={{ fontWeight: 600 }}>{g.resultWord.join(' ')}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Round Keys RK0-RK10 */}
            {showRoundKeys && (
              <div className="key-expansion__section">
                <div className="key-expansion__section-title">Round Keys RK0 - RK10</div>
                {roundKeys.map(rk => (
                  <div key={rk.round} className="round-key-card">
                    <div className="round-key-card__title">{rk.label}</div>
                    <StateMatrix state={rk.matrix} variant="key-expansion" />
                    <div className="round-key-card__hex">
                      {rk.bytes.map(b => b.toString(16).toUpperCase().padStart(2, '0')).join(' ')}
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
}
