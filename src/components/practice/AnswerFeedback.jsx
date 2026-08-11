import './AnswerFeedback.css';

export default function AnswerFeedback({ correct, cheer, onContinue, onShowSolution, correctAnswer, answerUnit }) {
  return (
    <div className={`answer-feedback animate-scale-in ${correct ? 'feedback-correct' : 'feedback-incorrect'}`}
      role="alert" aria-live="assertive">

      {/* Icon + status (never color-only) */}
      <div className="feedback-icon-row">
        <div className="feedback-icon" aria-hidden="true">{correct ? '🎉' : '🤔'}</div>
        <div className="feedback-status-text">
          {correct ? 'Correct!' : 'Not quite — keep going!'}
        </div>
      </div>

      {/* Cheer on correct */}
      {correct && cheer && (
        <div className="feedback-cheer">
          <span className="feedback-cheer-char">{cheer.character} says:</span>
          <span className="feedback-cheer-line">"{cheer.line}"</span>
        </div>
      )}

      {/* On incorrect — show correct answer */}
      {!correct && correctAnswer !== undefined && (
        <div className="feedback-correct-answer">
          The correct answer is: <strong>{correctAnswer} {answerUnit}</strong>
        </div>
      )}

      {/* Actions */}
      <div className="feedback-actions">
        <button id="feedback-solution-btn" className="btn btn-outline btn-sm" onClick={onShowSolution}>
          📖 See Solution
        </button>
        <button id="feedback-next-btn" className="btn btn-primary" onClick={onContinue}>
          {correct ? 'Next Question →' : 'Try Another →'}
        </button>
      </div>
    </div>
  );
}
