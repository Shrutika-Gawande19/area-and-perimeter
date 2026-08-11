import { useState } from 'react';
import './QuestionCard.css';

export default function QuestionCard({ question, onAnswer }) {
  const [selected, setSelected] = useState(null);
  const [inputVal, setInputVal] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!question) return null;

  function submit(answer) {
    if (submitted) return;
    setSubmitted(true);
    onAnswer(answer);
  }

  function handleMultipleChoice(option) {
    setSelected(option.value);
    submit(option.value);
  }

  function handleNumericSubmit(e) {
    e.preventDefault();
    if (!inputVal.trim()) return;
    submit(Number(inputVal));
  }

  function handleTrueFalse(val) {
    setSelected(val);
    submit(val);
  }

  const conceptChip = {
    area: { label: 'Area', color: '#4caf50', icon: '🟦' },
    perimeter: { label: 'Perimeter', color: '#ffc107', icon: '🚶' },
    composite: { label: 'Composite', color: '#9c27b0', icon: '🔷' },
    discrimination: { label: 'Concept Check', color: '#00bcd4', icon: '🤔' },
    missing_side: { label: 'Missing Side', color: '#ff7043', icon: '❓' }
  }[question.concept] || { label: question.concept, color: '#607d8b', icon: '📐' };

  return (
    <div className="question-card glass-card animate-scale-in">
      {/* Concept chip */}
      <div className="question-card-header">
        <div className="chip question-concept-chip" style={{ borderColor: conceptChip.color + '55', color: conceptChip.color, background: conceptChip.color + '18' }}>
          {conceptChip.icon} {conceptChip.label}
        </div>
        <div className="chip">
          {question.tier === 'sprout' ? '🌱' : question.tier === 'builder' ? '🏗️' : question.tier === 'architect' ? '📐' : '🏆'}
          {' '}{question.tier.charAt(0).toUpperCase() + question.tier.slice(1)}
        </div>
      </div>

      {/* Question text */}
      <p className="question-text" id={`q-text-${question.id}`}>
        {question.questionText}
      </p>

      {/* Answer input based on type */}
      {question.type === 'multiple_choice' && question.options && (
        <div className="question-options" role="group" aria-labelledby={`q-text-${question.id}`}>
          {question.options.map((opt, i) => (
            <button
              key={i}
              id={`q-opt-${question.id}-${i}`}
              className={`question-option ${selected === opt.value ? 'selected' : ''} ${submitted ? 'disabled' : ''}`}
              onClick={() => !submitted && handleMultipleChoice(opt)}
              disabled={submitted}
              aria-pressed={selected === opt.value}
            >
              <span className="question-option-letter">{['A','B','C','D'][i]}</span>
              {opt.label}
            </button>
          ))}
        </div>
      )}

      {question.type === 'numeric_input' && (
        <form className="question-numeric" onSubmit={handleNumericSubmit}>
          <input
            id={`q-input-${question.id}`}
            type="number"
            className="question-numeric-input"
            value={inputVal}
            onChange={e => setInputVal(e.target.value)}
            placeholder="Type your answer..."
            disabled={submitted}
            aria-label="Enter your numeric answer"
            autoFocus
          />
          <button type="submit" className="btn btn-primary" disabled={submitted || !inputVal.trim()} id={`q-submit-${question.id}`}>
            Submit
          </button>
        </form>
      )}

      {question.type === 'true_false' && (
        <div className="question-tf" role="group" aria-label="True or False">
          <button
            id={`q-true-${question.id}`}
            className={`question-tf-btn ${selected === true ? 'selected' : ''}`}
            onClick={() => !submitted && handleTrueFalse(true)}
            disabled={submitted}
          >
            ✓ True
          </button>
          <button
            id={`q-false-${question.id}`}
            className={`question-tf-btn ${selected === false ? 'selected' : ''}`}
            onClick={() => !submitted && handleTrueFalse(false)}
            disabled={submitted}
          >
            ✗ False
          </button>
        </div>
      )}

      {/* Answer unit hint */}
      {question.answerUnit && question.type === 'numeric_input' && (
        <p className="question-unit-hint">Answer in: <strong>{question.answerUnit}</strong></p>
      )}
    </div>
  );
}
