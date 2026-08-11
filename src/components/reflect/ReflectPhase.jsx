import { useState, useEffect } from 'react';
import { useProgress } from '../../state/ProgressContext';
import PhaseTopNav from '../layout/PhaseTopNav';
import { narrate, stopNarration } from '../../utils/audio';
import { reflectIntroNarration, reflectCompleteNarration } from '../../utils/narration';
import './ReflectPhase.css';

const REFLECT_QUESTIONS = [
  {
    id: 'perimeter',
    stem: 'The',
    keyword: 'perimeter',
    rest: 'of a shape tells me the',
    blank: null,
    suffix: 'of the shape.',
    options: [
      { value: 'boundary', label: 'distance around 🚧' },
      { value: 'inside', label: 'space inside 🟩' },
    ],
    correct: 'boundary',
    correctLabel: 'distance around',
    wrongLabel: 'space inside',
  },
  {
    id: 'area',
    stem: 'The',
    keyword: 'area',
    rest: 'of a shape tells me the',
    blank: null,
    suffix: 'of the shape.',
    options: [
      { value: 'boundary', label: 'distance around 🚧' },
      { value: 'inside', label: 'space inside 🟩' },
    ],
    correct: 'inside',
    correctLabel: 'space inside',
    wrongLabel: 'distance around',
  },
];

export default function ReflectPhase({ onComplete, onHome, voiceEnabled, setVoiceEnabled }) {
  const { state } = useProgress();
  const [answers, setAnswers] = useState({});
  const [checked, setChecked] = useState(false);
  const [showSummary, setShowSummary] = useState(false);

  // Intro narration when voice is toggled on
  useEffect(() => {
    stopNarration();
    if (voiceEnabled) narrate(reflectIntroNarration(), true);
    return () => stopNarration();
  }, [voiceEnabled]);

  const handleSelect = (questionId, value) => {
    if (checked) return; // lock after checking
    setAnswers(prev => ({ ...prev, [questionId]: value }));
  };

  const allAnswered = REFLECT_QUESTIONS.every(q => answers[q.id]);
  const allCorrect = REFLECT_QUESTIONS.every(q => answers[q.id] === q.correct);

  const handleCheck = () => {
    setChecked(true);
    if (allCorrect) {
      if (voiceEnabled) {
        stopNarration();
        narrate(reflectCompleteNarration(), true);
      }
      setTimeout(() => setShowSummary(true), 1200);
    }
  };

  const handleRetry = () => {
    setAnswers({});
    setChecked(false);
  };

  // Results / Summary screen
  if (showSummary) {
    return (
      <div className="reflect-phase-wrapper">
        <div className="reflect-summary animate-scale-in">
          <div className="reflect-summary-emoji">🏗️</div>
          <h2 className="reflect-summary-title">You're a Blueprint Builder!</h2>
          <p className="reflect-summary-sub">Excellent work — you've mastered Area &amp; Perimeter!</p>

          <div className="reflect-summary-stats">
            <div className="stat-badge">
              <div className="stat-badge-value">{state.xp}</div>
              <div className="stat-badge-label">Total XP</div>
            </div>
            <div className="stat-badge">
              <div className="stat-badge-value">{state.maxStreak}</div>
              <div className="stat-badge-label">Best Streak</div>
            </div>
            <div className="stat-badge">
              <div className="stat-badge-value">{state.badges.length}</div>
              <div className="stat-badge-label">Badges Earned</div>
            </div>
          </div>

          <div className="reflect-key-concepts">
            <h3>What You Learned</h3>
            <div className="concept-item">
              <div className="concept-icon">🚧</div>
              <div>
                <div className="concept-label">Perimeter</div>
                <div className="concept-desc">The total distance around the outside of a shape</div>
              </div>
            </div>
            <div className="concept-item">
              <div className="concept-icon">🟩</div>
              <div>
                <div className="concept-label">Area</div>
                <div className="concept-desc">The total space covered inside a shape</div>
              </div>
            </div>
          </div>

          <button className="btn btn-primary btn-lg animate-bounce" onClick={onComplete}>
            🏠 Return to Start
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="reflect-phase-wrapper">
      {/* Home + Voice Nav */}
      <PhaseTopNav onHome={onHome} voiceEnabled={voiceEnabled} setVoiceEnabled={setVoiceEnabled} />

      {/* Header */}
      <div className="reflect-phase-header animate-fade-down">
        <div className="reflect-phase-badge">📓 Reflect</div>
        <h2 className="reflect-phase-title">Complete the Thought</h2>
        <p className="reflect-phase-subtitle">
          Fill in the blanks to show what you've learned!
        </p>
      </div>

      {/* Reflection Cards */}
      <div className="reflect-cards">
        {REFLECT_QUESTIONS.map((q, idx) => {
          const answer = answers[q.id];
          const isCorrect = answer === q.correct;
          const isWrong = checked && answer && !isCorrect;
          const isRight = checked && isCorrect;

          return (
            <div
              key={q.id}
              className={`reflect-card animate-fade-up ${isRight ? 'correct' : isWrong ? 'incorrect' : ''}`}
              style={{ animationDelay: `${idx * 0.12}s` }}
            >
              <div className="reflect-card-number">{idx + 1}</div>

              {/* Question sentence */}
              <p className="reflect-sentence">
                {q.stem}{' '}
                <strong className={`reflect-keyword ${q.id === 'perimeter' ? 'keyword-gold' : 'keyword-green'}`}>
                  {q.keyword}
                </strong>
                {' '}{q.rest}{' '}
                <span className={`reflect-blank ${!answer ? '' : isRight ? 'blank-correct' : isWrong ? 'blank-wrong' : 'blank-filled'}`}>
                  {answer
                    ? (answer === q.correct ? q.correctLabel : q.wrongLabel)
                    : '___________'}
                </span>
                {' '}{q.suffix}
              </p>

              {/* Feedback chip */}
              {checked && (
                <div className={`reflect-feedback-chip ${isRight ? 'chip-correct' : 'chip-wrong'}`}>
                  {isRight ? '✅ Correct!' : '❌ Not quite — try again!'}
                </div>
              )}

              {/* Answer buttons */}
              <div className="reflect-options">
                {q.options.map(opt => {
                  const isSelected = answer === opt.value;
                  const isOptCorrect = opt.value === q.correct;
                  let btnClass = 'reflect-option-btn';
                  if (isSelected && !checked) btnClass += ' selected';
                  if (checked && isSelected && isCorrect) btnClass += ' btn-correct';
                  if (checked && isSelected && !isCorrect) btnClass += ' btn-wrong';
                  if (checked && !isSelected && isOptCorrect) btnClass += ' btn-hint';

                  return (
                    <button
                      key={opt.value}
                      className={btnClass}
                      onClick={() => handleSelect(q.id, opt.value)}
                      disabled={checked && isCorrect}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Action */}
      <div className="reflect-footer animate-fade-up delay-300">
        {!checked ? (
          <button
            className={`btn btn-lg ${allAnswered ? 'btn-primary' : 'btn-outline'}`}
            onClick={handleCheck}
            disabled={!allAnswered}
          >
            {allAnswered ? '✅ Check My Answers' : 'Select all answers first'}
          </button>
        ) : allCorrect ? (
          <button className="btn btn-primary btn-lg animate-bounce" onClick={() => setShowSummary(true)}>
            Complete Journey 🚀
          </button>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
            <p style={{ color: 'var(--text-secondary)', fontSize: 'var(--font-size-base)' }}>
              Some answers need fixing. Check the red cards above!
            </p>
            <button className="btn btn-outline" onClick={handleRetry}>
              🔄 Try Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
