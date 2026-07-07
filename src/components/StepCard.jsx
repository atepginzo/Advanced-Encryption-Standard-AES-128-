import MatrixComparison from './MatrixComparison.jsx';

// GF(2^8) note shown on MixColumns and InvMixColumns steps
function GFNote({ operation }) {
  const isMix = operation === 'MixColumns';
  return (
    <div className="step-card__gf-note">
      <div style={{ marginBottom: '6px' }}>
        <strong>Catatan GF(2^8):</strong> Perkalian dilakukan di Galois Field GF(2^8)
        dengan polinomial irreducible <code>x^8 + x^4 + x^3 + x + 1</code> (0x11B).
      </div>
      {isMix ? (
        <div>
          Formula satu sel output (contoh baris 0):<br />
          <code>r0' = (02 * s0) XOR (03 * s1) XOR (01 * s2) XOR (01 * s3)</code><br />
          Perkalian dengan 02 = <code>xtime(byte)</code>.
          Perkalian dengan 03 = <code>xtime(byte) XOR byte</code>.
        </div>
      ) : (
        <div>
          Formula satu sel output (contoh baris 0):<br />
          <code>r0' = (0E * s0) XOR (0B * s1) XOR (0D * s2) XOR (09 * s3)</code><br />
          Koefisien 09, 0B, 0D, 0E adalah invers dari koefisien MixColumns di GF(2^8).
        </div>
      )}
    </div>
  );
}

// Get color bar CSS class from operation name
function getColorBarClass(operation) {
  const op = operation.toLowerCase().replace(/\s/g, '');
  if (op.includes('invsubbytes')) return 'invsubbytes';
  if (op.includes('invshiftrows')) return 'invshiftrows';
  if (op.includes('invmixcolumns')) return 'invmixcolumns';
  if (op.includes('subbytes')) return 'subbytes';
  if (op.includes('shiftrows')) return 'shiftrows';
  if (op.includes('mixcolumns')) return 'mixcolumns';
  if (op.includes('addroundkey')) return 'addroundkey';
  return 'addroundkey';
}

export default function StepCard({ step }) {
  const { operation, before, after, roundKey, explanation } = step;
  const barClass = getColorBarClass(operation);
  const showGFNote = operation === 'MixColumns' || operation === 'InvMixColumns';

  return (
    <div className="step-card">
      <div className="step-card__header">
        <div className={`step-card__color-bar step-card__color-bar--${barClass}`} />
        <span className="step-card__operation">{operation}</span>
      </div>
      <div className="step-card__body">
        <div className="step-card__explanation">{explanation}</div>
        {showGFNote && <GFNote operation={operation} />}
        <MatrixComparison
          before={before}
          after={after}
          operation={operation}
          roundKey={roundKey}
        />
      </div>
    </div>
  );
}
