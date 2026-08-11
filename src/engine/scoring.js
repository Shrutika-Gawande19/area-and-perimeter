/**
 * scoring.js
 * XP awards, streak multipliers, and badge unlock logic.
 */
import badgeDefs from '../content/badges.json';

// XP per correct answer by tier
export const XP_PER_CORRECT = {
  sprout: 10,
  builder: 15,
  architect: 20,
  master: 30
};

// XP for completing simulations
export const XP_PER_SIMULATION = 25;

// Streak multiplier: every 5 consecutive correct answers
export const STREAK_BONUS_THRESHOLD = 5;
export const STREAK_BONUS_MULTIPLIER = 1.2;

/**
 * Calculate XP for a correct answer.
 * @param {string} tier - Difficulty tier
 * @param {number} streak - Current streak count (after this answer)
 * @returns {number} XP to award
 */
export function calculateXP(tier, streak) {
  const base = XP_PER_CORRECT[tier] || 10;
  const hasStreakBonus = streak > 0 && streak % STREAK_BONUS_THRESHOLD === 0;
  return hasStreakBonus ? Math.round(base * STREAK_BONUS_MULTIPLIER) : base;
}

/**
 * Check which badges are newly unlocked.
 * @param {object} counters - { areaCorrect, perimeterCorrect, compositeCorrect, totalCorrect, simulationsCompleted, maxStreak }
 * @param {string[]} alreadyUnlocked - Badge IDs already in state
 * @returns {string[]} Newly unlocked badge IDs
 */
export function checkBadgeUnlocks(counters, alreadyUnlocked) {
  const newBadges = [];
  const { areaCorrect, perimeterCorrect, compositeCorrect, totalCorrect, simulationsCompleted, maxStreak } = counters;
  const allPossible = badgeDefs.map(b => b.id);

  for (const badge of badgeDefs) {
    if (alreadyUnlocked.includes(badge.id)) continue;
    let earned = false;

    switch (badge.id) {
      case 'badge-perimeter-pro':
        earned = perimeterCorrect >= 10;
        break;
      case 'badge-area-ace':
        earned = areaCorrect >= 10;
        break;
      case 'badge-speed-builder':
        earned = maxStreak >= 5;
        break;
      case 'badge-composite-champion':
        earned = compositeCorrect >= 3;
        break;
      case 'badge-formula-fan':
        earned = simulationsCompleted >= 3;
        break;
      case 'badge-first-build':
        earned = totalCorrect >= 1;
        break;
      case 'badge-blueprint-master': {
        const others = badgeDefs.filter(b => b.id !== 'badge-blueprint-master').map(b => b.id);
        earned = others.every(id => alreadyUnlocked.includes(id) || newBadges.includes(id));
        break;
      }
      default:
        break;
    }

    if (earned) newBadges.push(badge.id);
  }

  return newBadges;
}

/**
 * Get badge definition by ID.
 */
export function getBadgeDef(id) {
  return badgeDefs.find(b => b.id === id) || null;
}

/**
 * Random character cheer lines shown on correct answer.
 */
const CHEERS = [
  { character: 'Priya', line: 'Great job spotting the area! 🎨' },
  { character: 'John', line: "That's exactly how I measured my garden! 🌱" },
  { character: 'Sarah', line: "Perfect — just like we calculated the carpet! 📚" },
  { character: 'Ahmed', line: "You'd ace the football pitch problem! ⚽" },
  { character: 'Liu Wei', line: "Excellent! That's the blueprint thinking! 🏠" },
  { character: 'Sofia', line: "Brilliant! You're a natural mathematician! 🦋" },
  { character: 'Yuki', line: "Perfectly measured, like a zen garden! 🎋" },
  { character: 'Emma', line: "Amazing — the wildlife enclosure is safe! 🦘" },
  { character: 'Noah', line: "Blueprint approved! Nicely done! 🏗️" },
  { character: 'Fatima', line: "Beautiful — those tiles are perfectly placed! 🏺" },
  { character: 'Diego', line: "The festival stage is ready! Great work! 🎪" },
  { character: 'Kwame', line: "The school farm plot is measured perfectly! 🌍" },
  { character: 'Elena', line: "Bravo! A star performance! 🎭" },
  { character: 'Aisha', line: "The flower bed is perfectly sized! 🌺" },
  { character: 'Min-jun', line: "Achievement unlocked! Perfect score! 🎮" },
  { character: 'Mike', line: "Hat trick! You're on a roll! 🍁" }
];

export function getRandomCheer(rng) {
  const idx = Math.floor(rng.next() * CHEERS.length);
  return CHEERS[idx];
}
