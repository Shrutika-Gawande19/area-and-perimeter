import { useState } from 'react';
import './FormulaReveal.css';

const STEPS_AREA = [
  { step: 1, label: 'Start with the rectangle', desc: 'We have a rectangle with a length and a width.' },
  { step: 2, label: 'Multiply length × width', desc: 'Multiply the two dimensions together.' },
  { step: 3, label: 'That\'s the Area!', desc: 'The result is the number of square units inside the rectangle.' }
];

const STEPS_PERIMETER = [
  { step: 1, label: 'Add length + width', desc: 'Add one length and one width together.' },
  { step: 2, label: 'Double it (×2)', desc: 'A rectangle has two of each side, so multiply by 2.' },
  { step: 3, label: 'That\'s the Perimeter!', desc: 'The total distance all the way around.' }
];

export default function FormulaReveal({ panel, onContinue }) {
  const [activeCard, setActiveCard] = useState(null);
  const [areaStep, setAreaStep] = useState(0);
  const [periStep, setPeriStep] = useState(0);
  const [bothRevealed, setBothRevealed] = useState(false);

  const exA = panel?.cards?.find(c => c.concept === 'area');
  const exP = panel?.cards?.find(c => c.concept === 'perimeter');

  function advanceArea() {
    if (areaStep < STEPS_AREA.length) {
      setAreaStep(s => s + 1);
      if (areaStep + 1 >= STEPS_AREA.length && periStep >= STEPS_PERIMETER.length) setBothRevealed(true);
    }
  }

  function advancePeri() {
    if (periStep < STEPS_PERIMETER.length) {
      setPeriStep(s => s + 1);
      if (periStep + 1 >= STEPS_PERIMETER.length && areaStep >= STEPS_AREA.length) setBothRevealed(true);
    }
  }

  return (
    <div className="formula-reveal animate-fade-up">
      <p className="formula-reveal-intro">{panel?.definition}</p>

      {/* Side-by-side formula cards */}
      <div className="formula-reveal-grid">
        {/* Area card */}
        <div className="formula-card formula-card--area">
          <div className="formula-card-header">
            <span className="formula-card-icon" aria-hidden="true">🟦</span>
            <h4 className="formula-card-title">Area</h4>
          </div>
          <div className="formula-card-formula">A = l × w</div>

          {exA && (
            <div className="formula-card-example">
              <div className="formula-card-example-vis" aria-hidden="true">
                <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" className="formula-mini-svg">
                  <rect x="5" y="5" width="110" height="70" fill="rgba(76,175,80,0.15)" stroke="#4caf50" strokeWidth="2"/>
                  <text x="60" y="45" textAnchor="middle" fontFamily="Fredoka" fontSize="14" fill="#81c784" fontWeight="600">
                    {exA.example.l} × {exA.example.w} = {exA.example.result}
                  </text>
                  <text x="60" y="25" textAnchor="middle" fontFamily="Nunito" fontSize="9" fill="rgba(255,255,255,0.5)">
                    l={exA.example.l} cm
                  </text>
                  <text x="112" y="45" textAnchor="start" fontFamily="Nunito" fontSize="9" fill="rgba(255,255,255,0.5)" transform="rotate(-90,112,45)">
                    w={exA.example.w} cm
                  </text>
                </svg>
              </div>
              <p className="formula-card-example-text">
                {exA.example.l} cm × {exA.example.w} cm = <strong>{exA.example.result} {exA.example.unit}</strong>
              </p>
            </div>
          )}

          {/* Step-by-step area */}
          <div className="formula-steps">
            {STEPS_AREA.slice(0, areaStep).map(s => (
              <div key={s.step} className="formula-step animate-fade-up">
                <span className="formula-step-num">{s.step}</span>
                <div>
                  <div className="formula-step-label">{s.label}</div>
                  <div className="formula-step-desc">{s.desc}</div>
                </div>
              </div>
            ))}
            {areaStep < STEPS_AREA.length && (
              <button className="btn btn-sm btn-outline" onClick={advanceArea}>
                Show Step {areaStep + 1} →
              </button>
            )}
          </div>
        </div>

        {/* Perimeter card */}
        <div className="formula-card formula-card--perimeter">
          <div className="formula-card-header">
            <span className="formula-card-icon" aria-hidden="true">🚶</span>
            <h4 className="formula-card-title">Perimeter</h4>
          </div>
          <div className="formula-card-formula">P = 2 × (l + w)</div>

          {exP && (
            <div className="formula-card-example">
              <div className="formula-card-example-vis" aria-hidden="true">
                <svg viewBox="0 0 120 80" xmlns="http://www.w3.org/2000/svg" className="formula-mini-svg">
                  <rect x="5" y="5" width="110" height="70" fill="none" stroke="#ffc107" strokeWidth="2.5" strokeDasharray="6 3"/>
                  <text x="60" y="45" textAnchor="middle" fontFamily="Fredoka" fontSize="12" fill="#ffd54f" fontWeight="600">
                    2×({exP.example.l}+{exP.example.w})={exP.example.result}
                  </text>
                </svg>
              </div>
              <p className="formula-card-example-text">
                2 × ({exP.example.l} + {exP.example.w}) = <strong>{exP.example.result} {exP.example.unit}</strong>
              </p>
            </div>
          )}

          {/* Step-by-step perimeter */}
          <div className="formula-steps">
            {STEPS_PERIMETER.slice(0, periStep).map(s => (
              <div key={s.step} className="formula-step animate-fade-up">
                <span className="formula-step-num">{s.step}</span>
                <div>
                  <div className="formula-step-label">{s.label}</div>
                  <div className="formula-step-desc">{s.desc}</div>
                </div>
              </div>
            ))}
            {periStep < STEPS_PERIMETER.length && (
              <button className="btn btn-sm btn-outline" onClick={advancePeri}>
                Show Step {periStep + 1} →
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Square note */}
      {panel?.squareNote && (
        <div className="formula-square-note">
          <span aria-hidden="true">⬛</span> {panel.squareNote}
        </div>
      )}

      {/* CTA */}
      <div className="formula-cta">
        <button
          id="formula-continue-btn"
          className="btn btn-primary"
          onClick={onContinue}
        >
          Try the Live Simulator 🔧
        </button>
      </div>
    </div>
  );
}
