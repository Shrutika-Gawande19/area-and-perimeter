import './WorkedSolution.css';

export default function WorkedSolution({ solution, correct, onContinue }) {
  if (!solution) return null;

  // Render the solution text, parsing any embedded math equations
  // For simplicity, we assume solution text is plain text with some newlines
  const lines = solution.split('\n');

  return (
    <div className="worked-solution animate-fade-up">
      <div className="worked-solution-header">
        <span className="worked-solution-icon" aria-hidden="true">📖</span>
        <h3 className="worked-solution-title">Worked Solution</h3>
      </div>

      <div className="worked-solution-content">
        {lines.map((line, i) => (
          <p key={i}>{line}</p>
        ))}
      </div>

      <div className="worked-solution-actions">
        <button className="btn btn-primary" onClick={onContinue}>
          {correct ? 'Next Question →' : 'Try Another →'}
        </button>
      </div>
    </div>
  );
}
