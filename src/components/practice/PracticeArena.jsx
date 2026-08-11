import { useState, useEffect, useCallback } from 'react';
import { useProgress } from '../../state/ProgressContext';
import { getNextQuestion, resetRNG } from '../../engine/randomizer';
import { calculateXP, checkBadgeUnlocks, getRandomCheer } from '../../engine/scoring';
import { createSeededRandom } from '../../engine/seededRandom';
import { narrate, stopNarration } from '../../utils/audio';
import { practiceCorrectNarration, practiceWrongNarration } from '../../utils/narration';
import DifficultySelector from './DifficultySelector';
import QuestionCard from './QuestionCard';
import AnswerFeedback from './AnswerFeedback';
import WorkedSolution from './WorkedSolution';
import XPBar from '../gamification/XPBar';
import StreakFlame from '../gamification/StreakFlame';
import BadgeModal from '../gamification/BadgeModal';
import './PracticeArena.css';

const QUESTIONS_PER_SESSION = 5;

export default function PracticeArena({ onComplete, voiceEnabled = false }) {
  const { state, dispatch } = useProgress();
  const [phase, setPhase] = useState('select'); // select | playing | feedback | solution | done
  const [currentQ, setCurrentQ] = useState(null);
  const [qIndex, setQIndex] = useState(0);
  const [lastAnswer, setLastAnswer] = useState(null);
  const [lastCorrect, setLastCorrect] = useState(null);
  const [cheer, setCheer] = useState(null);
  const [pendingBadge, setPendingBadge] = useState(null);
  const [sessionCounts, setSessionCounts] = useState({ area: 0, perimeter: 0, composite: 0 });
  const [hearts, setHearts] = useState(3);

  const { tier, usedSignatures } = state.practice;
  const rng = createSeededRandom(Date.now());

  function startSession(selectedTier) {
    dispatch({ type: 'SET_TIER', tier: selectedTier });
    resetRNG();
    setQIndex(0);
    setHearts(3);
    setSessionCounts({ area: 0, perimeter: 0, composite: 0 });
    setPhase('loading');
    // Small delay for UX
    setTimeout(() => {
      loadNextQuestion(selectedTier, []);
      setPhase('playing');
    }, 200);
  }

  function loadNextQuestion(tierOverride, signaturesOverride) {
    const t = tierOverride || tier;
    const sigs = signaturesOverride || usedSignatures;
    try {
      const q = getNextQuestion(t, sigs, sessionCounts);
      setCurrentQ(q);
      dispatch({ type: 'LOAD_NEXT_QUESTION', question: q });
    } catch (err) {
      console.error('Question load error:', err);
    }
  }

  function handleAnswer(answer) {
    if (!currentQ) return;
    const correct = String(answer).trim() === String(currentQ.correctAnswer).trim() ||
                    Number(answer) === Number(currentQ.correctAnswer);
    setLastAnswer(answer);
    setLastCorrect(correct);

    const newStreak = correct ? state.streak + 1 : 0;
    const xp = correct ? calculateXP(tier, newStreak) : 0;

    if (!correct) {
      setHearts(h => Math.max(0, h - 1));
    }

    dispatch({ type: 'UPDATE_STREAK', correct });
    if (correct) dispatch({ type: 'AWARD_XP', amount: xp });
    dispatch({
      type: 'RECORD_ANSWER',
      concept: currentQ.concept,
      correct,
      signature: currentQ.signature,
      record: { questionId: currentQ.id, correct, answer, timestamp: Date.now() }
    });

    // Check badge unlocks
    const newPractice = {
      ...state.practice,
      areaCorrect: state.practice.areaCorrect + (correct && currentQ.concept === 'area' ? 1 : 0),
      perimeterCorrect: state.practice.perimeterCorrect + (correct && currentQ.concept === 'perimeter' ? 1 : 0),
      compositeCorrect: state.practice.compositeCorrect + (correct && currentQ.concept === 'composite' ? 1 : 0),
      totalCorrect: state.practice.totalCorrect + (correct ? 1 : 0),
    };
    const newBadges = checkBadgeUnlocks({ ...newPractice, simulationsCompleted: state.simulationsCompleted, maxStreak: Math.max(state.maxStreak, newStreak) }, state.badges);
    if (newBadges.length > 0) {
      newBadges.forEach(id => dispatch({ type: 'UNLOCK_BADGE', badgeId: id }));
      setPendingBadge(newBadges[0]);
    }

    if (correct) setCheer(getRandomCheer(rng));
    setPhase('feedback');

    // Voice feedback for correct / wrong answers
    if (voiceEnabled) {
      stopNarration();
      narrate(correct ? practiceCorrectNarration() : practiceWrongNarration(), true);
    }

    if (correct) setSessionCounts(sc => ({ ...sc, [currentQ.concept]: (sc[currentQ.concept] || 0) + 1 }));
  }

  function handleNextQuestion() {
    setCheer(null);
    if (hearts <= 0) {
      setPhase('done');
      return;
    }
    const nextIdx = qIndex + 1;
    if (nextIdx >= QUESTIONS_PER_SESSION) {
      setPhase('done');
      onComplete?.();
      return;
    }
    setQIndex(nextIdx);
    setPhase('playing');
    loadNextQuestion();
  }

  function handleShowSolution() { setPhase('solution'); }
  function handleFromSolution() { handleNextQuestion(); }

  if (phase === 'select') {
    return (
      <div className="practice-arena">
        <div className="practice-select-header">
          <h3 className="practice-arena-title">🏟️ Practice Arena</h3>
          <p className="practice-arena-subtitle">Pick your difficulty and start practising!</p>
        </div>
        <DifficultySelector selected={tier} onSelect={startSession} />
      </div>
    );
  }

  if (phase === 'loading') {
    return (
      <div className="practice-arena practice-loading">
        <div className="practice-loading-spinner">⚙️</div>
        <p>Generating your question...</p>
      </div>
    );
  }

  if (phase === 'done') {
    const nextWorldMap = {
      'sprout': 'builder',
      'builder': 'architect'
    };
    const nextWorldId = nextWorldMap[state.practice.tier];

    return (
      <div className="practice-arena practice-done animate-scale-in">
        <div className="practice-done-icon">🎊</div>
        <h3>Session Complete!</h3>
        <p>You answered {QUESTIONS_PER_SESSION} questions!</p>
        <div className="practice-done-stats">
          <div className="stat-badge">
            <div className="stat-badge-value">{state.practice.totalCorrect}</div>
            <div className="stat-badge-label">Total Correct</div>
          </div>
          <div className="stat-badge">
            <div className="stat-badge-value">{state.xp}</div>
            <div className="stat-badge-label">Total XP</div>
          </div>
          <div className="stat-badge">
            <div className="stat-badge-value">{state.maxStreak}</div>
            <div className="stat-badge-label">Best Streak</div>
          </div>
        </div>
        <div className="practice-done-actions">
          {nextWorldId ? (
            <button className="btn btn-primary animate-bounce" onClick={() => startSession(nextWorldId)}>
              Next World 🚀
            </button>
          ) : (
             <button id="practice-results-btn" className="btn btn-primary animate-bounce" onClick={onComplete}>
              See Results →
            </button>
          )}
          <button id="practice-play-again" className="btn btn-outline" onClick={() => {
            dispatch({ type: 'RESET_SESSION' });
            setPhase('select');
          }}>
            🔄 Play Again
          </button>
          {nextWorldId && (
            <button id="practice-results-btn" className="btn btn-outline" onClick={onComplete}>
              See Results →
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="practice-arena">
      {/* Top HUD */}
      <div className="practice-hud" style={{ display: 'flex', justifyContent: 'space-between', padding: '12px 24px', alignItems: 'center' }}>
        <div style={{ display: 'flex', gap: '16px' }}>
          <XPBar />
          <StreakFlame streak={state.streak} />
          <div className="hud-item hearts">
            {Array.from({ length: 3 }).map((_, i) => (
              <span key={i} style={{ opacity: i < hearts ? 1 : 0.3, filter: i < hearts ? 'none' : 'grayscale(1)' }}>❤️</span>
            ))}
          </div>
        </div>
        <div className="practice-progress-info">
          <span className="practice-q-num">Q{qIndex + 1} / {QUESTIONS_PER_SESSION}</span>
          <div className="progress-bar-track" style={{ width: 120 }}>
            <div className="progress-bar-fill" style={{ width: `${((qIndex) / QUESTIONS_PER_SESSION) * 100}%` }}/>
          </div>
        </div>
      </div>

      {/* Question / Feedback / Solution */}
      {phase === 'playing' && currentQ && (
        <QuestionCard question={currentQ} onAnswer={handleAnswer} />
      )}
      {phase === 'feedback' && (
        <AnswerFeedback
          correct={lastCorrect}
          cheer={cheer}
          onContinue={handleNextQuestion}
          onShowSolution={handleShowSolution}
          correctAnswer={currentQ?.correctAnswer}
          answerUnit={currentQ?.answerUnit}
        />
      )}
      {phase === 'solution' && (
        <WorkedSolution
          solution={currentQ?.workedSolution}
          correct={lastCorrect}
          onContinue={handleFromSolution}
        />
      )}

      {/* Badge modal */}
      {pendingBadge && (
        <BadgeModal badgeId={pendingBadge} onClose={() => setPendingBadge(null)} />
      )}
    </div>
  );
}
