import './StoryCard.css';

export default function StoryCard({ scene, character }) {
  if (!scene || !character) return null;

  const conceptChip = {
    area: { label: 'Area', color: 'chip-green', icon: '🟦' },
    perimeter: { label: 'Perimeter', color: 'chip-gold', icon: '🚶' },
    both: { label: 'Area & Perimeter', color: 'chip-blue', icon: '📐' },
    composite: { label: 'Composite Shapes', color: 'chip-blue', icon: '🔷' }
  }[scene.concept] || {};

  return (
    <div className="story-card glass-card animate-scale-in" role="article" aria-label={scene.title}>
      {/* Header */}
      <div className="story-card-header" style={{ '--accent': character.color }}>
        <div className="story-card-avatar" aria-hidden="true" style={{ background: `${character.color}22`, borderColor: character.color }}>
          <span className="story-card-emoji">{character.emoji}</span>
        </div>
        <div className="story-card-meta">
          <div className="story-card-scene-num">Scene {scene.scene}</div>
          <h3 className="story-card-title">{scene.title}</h3>
          <div className="story-card-setting">
            <span aria-hidden="true">📍</span> {scene.setting}
          </div>
        </div>
        <div className={`chip ${conceptChip.color} story-card-concept-chip`}>
          {conceptChip.icon} {conceptChip.label}
        </div>
      </div>

      {/* Illustration area */}
      <div className="story-card-illustration" aria-hidden="true">
        <span className="story-card-illus-emoji">{scene.illustration}</span>
      </div>

      {/* Story body */}
      <div className="story-card-body">
        <p className="story-card-problem">{scene.problem}</p>
        <div className="story-card-question-box">
          <span className="story-card-question-icon" aria-hidden="true">💬</span>
          <p className="story-card-question">{scene.question}</p>
        </div>
      </div>
    </div>
  );
}
