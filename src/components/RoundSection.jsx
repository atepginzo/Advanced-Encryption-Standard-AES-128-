import StepCard from './StepCard.jsx';

export default function RoundSection({ roundData, isOpen, onToggle }) {
  return (
    <div className="round-section" id={`round-${roundData.round}`}>
      <div className="round-section__header" onClick={onToggle}>
        <span className="round-section__title">{roundData.title}</span>
        <span className={`round-section__toggle ${isOpen ? 'round-section__toggle--open' : ''}`}>
          &#9660;
        </span>
      </div>
      <div className={`round-section__body ${isOpen ? 'round-section__body--open' : ''}`}>
        <div className="round-section__content">
          {roundData.steps.map((step, idx) => (
            <StepCard key={idx} step={step} />
          ))}
        </div>
      </div>
    </div>
  );
}
