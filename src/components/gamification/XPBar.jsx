import { useProgress } from '../../state/ProgressContext';
import { getNextLevel } from '../../state/progressReducer';
import './XPBar.css';

export default function XPBar() {
  const { state } = useProgress();
  const nextLevel = getNextLevel(state.xp);
  
  // Calculate progress percentage to next level
  let progress = 100;
  let currentMin = 0;
  
  // Find current level's minXP for progress calculation
  // (In a real app we'd map this out cleaner, but we know the progression)
  if (state.xp < 50) currentMin = 0;
  else if (state.xp < 150) currentMin = 50;
  else if (state.xp < 350) currentMin = 150;
  else if (state.xp < 700) currentMin = 350;
  else currentMin = 700;

  if (nextLevel) {
    const range = nextLevel.minXP - currentMin;
    const earned = state.xp - currentMin;
    progress = (earned / range) * 100;
  }

  return (
    <div className="xp-bar-container" aria-label={`Level ${state.level}, ${state.xp} XP`}>
      <div className="xp-bar-info">
        <span className="xp-bar-level">{state.level}</span>
        <span className="xp-bar-value">
          <span className="xp-bar-current">{state.xp} XP</span>
          {nextLevel && <span className="xp-bar-target"> / {nextLevel.minXP}</span>}
        </span>
      </div>
      <div className="progress-bar-track xp-bar-track">
        <div 
          className="progress-bar-fill xp-bar-fill" 
          style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        />
      </div>
    </div>
  );
}
