import { useState } from 'react';
import { TEST_VECTOR } from '../data/aesConstants.js';
import { bytesToText, hexToBytes } from '../utils/byteUtils.js';

export default function OutputPanel({ traceData, onExportJSON }) {
  const [copied, setCopied] = useState(false);

  if (!traceData) return null;

  const { mode, outputHex, keyHex, inputHex } = traceData;

  // Check if result matches NIST test vector
  const isTestVector = mode === 'encrypt'
    ? (inputHex === TEST_VECTOR.plaintext && keyHex === TEST_VECTOR.key)
    : (inputHex === TEST_VECTOR.ciphertext && keyHex === TEST_VECTOR.key);

  const expectedOutput = mode === 'encrypt' ? TEST_VECTOR.ciphertext : TEST_VECTOR.plaintext;
  const testVectorMatch = isTestVector ? outputHex === expectedOutput : null;

  // For decrypt mode, try to show as text
  let textOutput = null;
  if (mode === 'decrypt') {
    try {
      const bytes = hexToBytes(outputHex);
      const text = bytesToText(bytes);
      if (text.length > 0) {
        textOutput = text;
      }
    } catch (e) {
      // ignore
    }
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(outputHex);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      // Fallback
      const ta = document.createElement('textarea');
      ta.value = outputHex;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="panel output-panel">
      <div className="panel__title">
        <span className="panel__title-icon" style={{ background: 'var(--color-success)' }}>&#10003;</span>
        {mode === 'encrypt' ? 'Ciphertext Output' : 'Plaintext Output'}
      </div>

      <div className="output-panel__result" id="output-hex">
        {outputHex}
      </div>

      {textOutput && (
        <div className="output-panel__text-output">
          Text: "{textOutput}"
        </div>
      )}

      {testVectorMatch !== null && (
        <div className={`test-vector-status ${testVectorMatch ? 'test-vector-status--match' : 'test-vector-status--mismatch'}`}>
          <span className="test-vector-status__icon">
            {testVectorMatch ? '\u2714' : '\u2718'}
          </span>
          {testVectorMatch
            ? 'Hasil cocok dengan NIST test vector (FIPS 197, Appendix B).'
            : `Hasil TIDAK cocok. Expected: ${expectedOutput}`}
        </div>
      )}

      <div className="output-panel__actions">
        <button
          className={`btn btn--secondary btn--small ${copied ? 'btn--copied' : ''}`}
          onClick={handleCopy}
          id="btn-copy"
        >
          {copied ? 'COPIED' : 'COPY OUTPUT'}
        </button>
        <button
          className="btn btn--secondary btn--small"
          onClick={onExportJSON}
          id="btn-export"
        >
          EXPORT TRACE JSON
        </button>
      </div>
    </div>
  );
}
