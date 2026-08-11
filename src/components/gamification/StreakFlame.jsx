import { STREAK_BONUS_THRESHOLD } from '../../engine/scoring';
import './StreakFlame.css';

export default function StreakFlame({ streak }) {
  if (streak === 0) return null;

  const isHot = streak >= STREAK_BONUS_THRESHOLD;

  return (
    <div className={`streak-flame animate-scale-in ${isHot ? 'streak-hot' : ''}`} aria-label={`Current streak: ${streak}`}>
      <span className="streak-flame-icon" aria-hidden="true">🔥</span>
      <span className="streak-flame-count">{streak}</span>
      {isHot && (
        <span className="streak-flame-tooltip">XP Multiplier Active!</span>
      )}
    </div>
  );
}
