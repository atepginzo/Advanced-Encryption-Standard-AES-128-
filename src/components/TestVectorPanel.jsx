import { TEST_VECTOR } from '../data/aesConstants.js';

export default function TestVectorPanel() {
  return (
    <div className="panel">
      <div className="panel__title">
        <span className="panel__title-icon" style={{ background: 'var(--color-key-expansion)' }}>T</span>
        NIST Test Vector (FIPS 197, Appendix B)
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
        <div className="summary-item">
          <div className="summary-item__label">Plaintext</div>
          <div className="summary-item__value" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', letterSpacing: '0.05em' }}>
            {TEST_VECTOR.plaintext}
          </div>
        </div>
        <div className="summary-item">
          <div className="summary-item__label">Key</div>
          <div className="summary-item__value" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', letterSpacing: '0.05em' }}>
            {TEST_VECTOR.key}
          </div>
        </div>
        <div className="summary-item">
          <div className="summary-item__label">Expected Ciphertext</div>
          <div className="summary-item__value" style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', letterSpacing: '0.05em' }}>
            {TEST_VECTOR.ciphertext}
          </div>
        </div>
      </div>
    </div>
  );
}
