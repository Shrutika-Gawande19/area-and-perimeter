import './DifficultySelector.css';

const TIERS = [
  {
    id: 'sprout',
    label: 'World 1',
    emoji: '🌎',
    desc: 'Simple rectangles, numbers 1–10, grid always shown',
    color: '#4caf50',
    xp: '+10 XP per correct'
  },
  {
    id: 'builder',
    label: 'World 2',
    emoji: '🚀',
    desc: 'Numbers up to 20, missing side problems',
    color: '#00bcd4',
    xp: '+15 XP per correct'
  },
  {
    id: 'architect',
    label: 'World 3',
    emoji: '🪐',
    desc: 'Numbers up to 50, word problems, no grid',
    color: '#9c27b0',
    xp: '+20 XP per correct'
  }
];

export default function DifficultySelector({ selected, onSelect }) {
  return (
    <div className="difficulty-selector">
      <p className="difficulty-selector-hint">Choose your challenge level:</p>
      <div className="difficulty-grid">
        {TIERS.map(tier => (
          <button
            key={tier.id}
            id={`difficulty-${tier.id}`}
            className={`difficulty-card ${selected === tier.id ? 'selected' : ''}`}
            style={{ '--tier-color': tier.color }}
            onClick={() => onSelect(tier.id)}
            aria-pressed={selected === tier.id}
          >
            <div className="difficulty-card-emoji" aria-hidden="true">{tier.emoji}</div>
            <div className="difficulty-card-label">{tier.label}</div>
            <div className="difficulty-card-desc">{tier.desc}</div>
            <div className="difficulty-card-xp">{tier.xp}</div>
            {selected === tier.id && (
              <div className="difficulty-card-selected-badge">✓ Selected</div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
