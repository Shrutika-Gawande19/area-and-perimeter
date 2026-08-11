import { useState } from 'react';
import './MicroCheck.css';

export default function MicroCheck({ check, onPass }) {
  const [selected, setSelected] = useState(null);
  const [submitted, setSubmitted] = useState(false);

  if (!check) return null;

  const isCorrect = selected == check.answer; // loose equality handles string/number

  function handleSubmit() {
    if (selected === null) return;
    setSubmitted(true);
    if (isCorrect) {
      setTimeout(() => onPass?.(), 1200);
    }
  }

  function handleRetry() {
    setSelected(null);
    setSubmitted(false);
  }

  // Generate simple answer options (correct + 3 nearby distractors)
  const correct = Number(check.answer);
  const options = [correct, correct + 2, correct - 2, correct + correct].filter(v => v > 0 && v !== correct || v === correct);
  const shuffled = [...new Set([correct, correct + 2, correct - 2, correct + 4])].slice(0, 4);

  return (
    <div className="micro-check animate-fade-up" role="form" aria-label="Quick Check">
      <div className="micro-check-header">
        <span className="micro-check-badge" aria-hidden="true">⚡</span>
        <div>
          <div className="micro-check-eyebrow">Quick Check</div>
          <p className="micro-check-question">{check.question}</p>
        </div>
      </div>

      {!submitted ? (
        <>
          <div className="micro-check-options" role="radiogroup" aria-label="Answer choices">
            {shuffled.map((opt, i) => (
              <button
                key={i}
                id={`micro-opt-${i}`}
                role="radio"
                aria-checked={selected === opt}
                className={`micro-check-option ${selected === opt ? 'selected' : ''}`}
                onClick={() => setSelected(opt)}
              >
                {opt} {check.unit}
              </button>
            ))}
          </div>
          <div className="micro-check-hint">
            💡 Hint: {check.hint}
          </div>
          <button
            id="micro-check-submit"
            className="btn btn-primary btn-sm"
            onClick={handleSubmit}
            disabled={selected === null}
          >
            Check Answer
          </button>
        </>
      ) : (
        <div className={`micro-check-result ${isCorrect ? 'correct' : 'incorrect'}`}>
          <div className="micro-check-result-icon">{isCorrect ? '🎉' : '🤔'}</div>
          <div className="micro-check-result-text">
            {isCorrect
              ? `Correct! The answer is ${correct} ${check.unit}.`
              : `Not quite — the answer is ${correct} ${check.unit}. Let's remember: ${check.hint}`}
          </div>
          {!isCorrect && (
            <button className="btn btn-outline btn-sm" onClick={handleRetry}>Try Again</button>
          )}
        </div>
      )}
    </div>
  );
}
