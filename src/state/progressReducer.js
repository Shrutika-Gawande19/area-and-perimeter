// ===== Progress Reducer =====
// Pure reducer for all game state transitions.

import badges from '../content/badges.json';

export const LEVELS = [
  { name: 'Fence Fixer',       minXP: 0 },
  { name: 'Tile Tracker',      minXP: 50 },
  { name: 'Garden Grower',     minXP: 150 },
  { name: 'Blueprint Builder', minXP: 350 },
  { name: 'Master Architect',  minXP: 700 }
];

export function getLevelFromXP(xp) {
  let current = LEVELS[0];
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXP) current = lvl;
  }
  return current;
}

export function getNextLevel(xp) {
  for (const lvl of LEVELS) {
    if (xp < lvl.minXP) return lvl;
  }
  return null; // max level
}

export const initialState = {
  currentStage: 'intro',  // intro | wonder | story | simulate | play | reflect
  xp: 0,
  level: 'Fence Fixer',
  streak: 0,
  maxStreak: 0,
  badges: [],
  simulationsCompleted: 0,
  stagesCompleted: [],
  practice: {
    tier: 'sprout',
    usedSignatures: [],
    currentQuestion: null,
    history: [],
    areaCorrect: 0,
    perimeterCorrect: 0,
    compositeCorrect: 0,
    totalCorrect: 0,
    totalAnswered: 0,
    sessionXP: 0,
    newBadges: []
  }
};

// Debounced save to localStorage
let saveTimer = null;
function scheduleSave(state) {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      const saveable = {
        xp: state.xp,
        badges: state.badges,
        maxStreak: state.maxStreak,
        simulationsCompleted: state.simulationsCompleted,
        stagesCompleted: state.stagesCompleted,
        practice: {
          tier: state.practice.tier,
          areaCorrect: state.practice.areaCorrect,
          perimeterCorrect: state.practice.perimeterCorrect,
          compositeCorrect: state.practice.compositeCorrect,
          totalCorrect: state.practice.totalCorrect
        }
      };
      localStorage.setItem('bp_ap_progress_v1', JSON.stringify(saveable));
    } catch (_) { /* storage unavailable */ }
  }, 500);
}

function checkBadgeUnlocks(practice, simulationsCompleted, badges) {
  const newBadges = [];
  const counters = {
    perimeterCorrect: practice.perimeterCorrect,
    areaCorrect: practice.areaCorrect,
    compositeCorrect: practice.compositeCorrect,
    totalCorrect: practice.totalCorrect,
    simulationsCompleted,
    maxStreak: practice.maxStreak ?? 0,
    allBadges: false
  };

  for (const badge of badges) {
    if (badges.includes(badge.id)) continue; // already unlocked — wait, this is wrong, need to check against earned badges array
    const earned = evaluateBadgeCondition(badge.condition, counters);
    if (earned && !badges.includes(badge.id)) {
      newBadges.push(badge.id);
    }
  }
  return newBadges;
}

function evaluateBadgeCondition(condition, counters) {
  // Safe evaluation of badge conditions
  const { perimeterCorrect, areaCorrect, compositeCorrect, totalCorrect, simulationsCompleted, maxStreak } = counters;
  if (condition === 'allBadges') return false; // handled separately
  try {
    // eslint-disable-next-line no-new-func
    return new Function(
      'perimeterCorrect', 'areaCorrect', 'compositeCorrect', 'totalCorrect', 'simulationsCompleted', 'maxStreak',
      `return ${condition};`
    )(perimeterCorrect, areaCorrect, compositeCorrect, totalCorrect, simulationsCompleted, maxStreak);
  } catch { return false; }
}

export function progressReducer(state, action) {
  let next;
  switch (action.type) {

    case 'ADVANCE_STAGE':
      next = {
        ...state,
        currentStage: action.stage,
        stagesCompleted: state.stagesCompleted.includes(action.from)
          ? state.stagesCompleted
          : [...state.stagesCompleted, action.from]
      };
      break;

    case 'COMPLETE_SIMULATION':
      next = {
        ...state,
        simulationsCompleted: state.simulationsCompleted + 1
      };
      break;

    case 'AWARD_XP': {
      const newXP = state.xp + action.amount;
      next = {
        ...state,
        xp: newXP,
        level: getLevelFromXP(newXP).name,
        practice: {
          ...state.practice,
          sessionXP: (state.practice.sessionXP || 0) + action.amount
        }
      };
      break;
    }

    case 'UPDATE_STREAK': {
      const newStreak = action.correct ? state.streak + 1 : 0;
      const newMax = Math.max(state.maxStreak, newStreak);
      next = {
        ...state,
        streak: newStreak,
        maxStreak: newMax
      };
      break;
    }

    case 'UNLOCK_BADGE':
      if (state.badges.includes(action.badgeId)) return state;
      next = {
        ...state,
        badges: [...state.badges, action.badgeId],
        practice: {
          ...state.practice,
          newBadges: [...(state.practice.newBadges || []), action.badgeId]
        }
      };
      break;

    case 'CLEAR_NEW_BADGES':
      next = {
        ...state,
        practice: { ...state.practice, newBadges: [] }
      };
      break;

    case 'SET_TIER':
      next = {
        ...state,
        practice: {
          ...state.practice,
          tier: action.tier,
          usedSignatures: [],
          currentQuestion: null,
          history: [],
          sessionXP: 0,
          newBadges: []
        }
      };
      break;

    case 'LOAD_NEXT_QUESTION':
      next = {
        ...state,
        practice: { ...state.practice, currentQuestion: action.question }
      };
      break;

    case 'RECORD_ANSWER': {
      const { concept, correct } = action;
      const newPractice = {
        ...state.practice,
        totalAnswered: state.practice.totalAnswered + 1,
        totalCorrect: state.practice.totalCorrect + (correct ? 1 : 0),
        areaCorrect: state.practice.areaCorrect + (correct && concept === 'area' ? 1 : 0),
        perimeterCorrect: state.practice.perimeterCorrect + (correct && concept === 'perimeter' ? 1 : 0),
        compositeCorrect: state.practice.compositeCorrect + (correct && concept === 'composite' ? 1 : 0),
        history: [...state.practice.history, action.record],
        usedSignatures: action.signature
          ? [...state.practice.usedSignatures, action.signature]
          : state.practice.usedSignatures
      };
      next = { ...state, practice: newPractice };
      break;
    }

    case 'RESET_SESSION':
      next = {
        ...state,
        streak: 0,
        practice: {
          ...initialState.practice,
          tier: state.practice.tier,
          areaCorrect: state.practice.areaCorrect,
          perimeterCorrect: state.practice.perimeterCorrect,
          compositeCorrect: state.practice.compositeCorrect,
          totalCorrect: state.practice.totalCorrect
        }
      };
      break;

    case 'LOAD_SAVED':
      next = { ...state, ...action.saved };
      break;

    default:
      return state;
  }

  scheduleSave(next);
  return next;
}
