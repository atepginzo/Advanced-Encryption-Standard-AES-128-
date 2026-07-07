export default function SideNavigation({ rounds, activeRound, onSelect }) {
  return (
    <nav className="side-nav">
      {rounds.map((rd) => (
        <button
          key={rd.round}
          className={`side-nav__item ${activeRound === rd.round ? 'side-nav__item--active' : ''}`}
          onClick={() => onSelect(rd.round)}
        >
          {rd.title}
        </button>
      ))}
    </nav>
  );
}
