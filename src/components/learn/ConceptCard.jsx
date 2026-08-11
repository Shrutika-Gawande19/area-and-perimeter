import { useState } from 'react';
import './ConceptCard.css';

export default function ConceptCard({ panel, onContinue }) {
  const [revealed, setRevealed] = useState(false);

  if (!panel) return null;

  return (
    <div className="concept-card glass-card animate-fade-up">
      {/* Header */}
      <div className="concept-card-header">
        <div className="concept-card-icon-ring" aria-hidden="true">
          {panel.emoji}
        </div>
        <div>
          <div className="concept-card-eyebrow">Concept</div>
          <h3 className="concept-card-title">{panel.title}</h3>
          <p className="concept-card-tagline">{panel.tagline}</p>
        </div>
      </div>

      {/* Definition */}
      <div className="concept-card-definition">
        <p>{panel.definition}</p>
      </div>

      {/* Key points */}
      <ul className="concept-card-points" aria-label="Key points">
        {panel.keyPoints?.map((point, i) => (
          <li key={i} className="concept-card-point animate-fade-up" style={{ animationDelay: `${i * 0.1}s` }}>
            <span className="concept-card-point-icon" aria-hidden="true">✓</span>
            {point}
          </li>
        ))}
      </ul>

      {/* Formula highlight */}
      {panel.formula && (
        <div className="concept-card-formula-box">
          <div className="concept-card-formula-label">Formula</div>
          <div className="concept-card-formula">{panel.formula}</div>
          <div className="concept-card-formula-words">{panel.formulaWords}</div>
        </div>
      )}

      {/* Fun fact */}
      {panel.funFact && (
        <div className="concept-card-fun-fact">
          <span className="concept-card-fun-fact-icon" aria-hidden="true">💡</span>
          <span>{panel.funFact}</span>
        </div>
      )}

      {/* Continue button */}
      <div className="concept-card-cta">
        <button
          id={`concept-continue-${panel.stage}`}
          className="btn btn-primary"
          onClick={onContinue}
        >
          Try the Simulation →
        </button>
      </div>
    </div>
  );
}
