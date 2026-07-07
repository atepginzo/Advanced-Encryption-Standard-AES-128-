import StateMatrix from './StateMatrix.jsx';

export default function MatrixComparison({ before, after, operation, roundKey }) {
  return (
    <div className="step-card__matrices">
      <div className="matrix-comparison">
        <div>
          <div className="matrix-comparison__label">Before</div>
          <StateMatrix state={before} operation={operation} />
        </div>
        <div className="matrix-comparison__arrow">&#x2192;</div>
        <div>
          <div className="matrix-comparison__label">After</div>
          <StateMatrix
            state={after}
            operation={operation}
            beforeState={before}
          />
        </div>
      </div>
      {roundKey && (
        <div>
          <div className="step-card__round-key-label">Round Key</div>
          <StateMatrix state={roundKey} variant="key-expansion" />
        </div>
      )}
    </div>
  );
}
