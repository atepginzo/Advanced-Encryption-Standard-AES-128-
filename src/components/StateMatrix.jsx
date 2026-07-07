import { byteToHex } from '../utils/byteUtils.js';
import { getDiffMask } from '../utils/matrixUtils.js';

// Map operation name to CSS modifier class
function getOperationClass(operation) {
  if (!operation) return '';
  const op = operation.toLowerCase().replace(/\s/g, '');
  if (op.includes('invsubbytes')) return 'invsubbytes';
  if (op.includes('invshiftrows')) return 'invshiftrows';
  if (op.includes('invmixcolumns')) return 'invmixcolumns';
  if (op.includes('subbytes')) return 'subbytes';
  if (op.includes('shiftrows')) return 'shiftrows';
  if (op.includes('mixcolumns')) return 'mixcolumns';
  if (op.includes('addroundkey')) return 'addroundkey';
  if (op.includes('key')) return 'key-expansion';
  if (op.includes('final')) return 'final';
  return '';
}

export default function StateMatrix({ state, label, operation, beforeState, variant }) {
  const opClass = variant || getOperationClass(operation);
  const diffMask = beforeState ? getDiffMask(beforeState, state) : null;

  return (
    <div className="state-matrix">
      {label && <div className="state-matrix__label">{label}</div>}
      <table className={`state-matrix__table ${opClass ? `state-matrix--${opClass}` : ''}`}>
        <thead>
          <tr>
            <th className="state-matrix__header-cell"></th>
            {['C0', 'C1', 'C2', 'C3'].map(c => (
              <th key={c} className="state-matrix__header-cell">{c}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[0, 1, 2, 3].map(row => (
            <tr key={row}>
              <td className="state-matrix__row-header">R{row}</td>
              {[0, 1, 2, 3].map(col => {
                const isChanged = diffMask ? diffMask[row][col] : false;
                return (
                  <td
                    key={col}
                    className={`state-matrix__cell${isChanged ? ' state-matrix__cell--changed' : ''}`}
                  >
                    {byteToHex(state[row][col])}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
