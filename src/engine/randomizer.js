/**
 * randomizer.js
 * Question selection engine with no-repeat logic and session composition weighting.
 */
import bankData from '../content/questionBank.json';
import { generateQuestion } from './paramGenerator';
import { createSeededRandom, sessionSeed } from './seededRandom';

// Target session composition: 40% area / 40% perimeter / 20% mixed/composite
const CONCEPT_WEIGHTS = { area: 0.4, perimeter: 0.4, composite: 0.1, discrimination: 0.1, missing_side: 0.0 };

let _rng = null;

function getRNG() {
  if (!_rng) _rng = createSeededRandom(sessionSeed());
  return _rng;
}

/** Reset session RNG (call on new practice session) */
export function resetRNG() {
  _rng = createSeededRandom(sessionSeed());
}

/**
 * Get next question for a given tier, avoiding used signatures.
 * @param {string} tier - 'sprout' | 'builder' | 'architect' | 'master'
 * @param {string[]} usedSignatures - Already used question signatures this session
 * @param {object} sessionCounts - { area, perimeter, composite } counts so far
 * @returns {object} Fully hydrated question object
 */
export function getNextQuestion(tier, usedSignatures = [], sessionCounts = {}) {
  const rng = getRNG();
  const tierConfig = bankData.tierConfig[tier];
  const templates = bankData.templates.filter(t => t.tier === tier);

  if (templates.length === 0) {
    // Fallback to sprout if tier not found
    return getNextQuestion('sprout', usedSignatures, sessionCounts);
  }

  // Weighted template selection — prefer under-represented concepts
  const totalAnswered = Object.values(sessionCounts).reduce((a, b) => a + b, 0);
  
  function getTemplateWeight(template) {
    const concept = template.concept;
    const target = CONCEPT_WEIGHTS[concept] || 0.1;
    const actual = totalAnswered > 0 ? (sessionCounts[concept] || 0) / totalAnswered : 0;
    // Boost under-represented concepts
    return Math.max(0.1, target - actual + 0.2);
  }

  // Try up to 15 times to find a non-duplicate
  const MAX_ATTEMPTS = 15;
  for (let attempt = 0; attempt < MAX_ATTEMPTS; attempt++) {
    // Weighted random template selection
    const weights = templates.map(getTemplateWeight);
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let rand = rng.next() * totalWeight;
    let selectedTemplate = templates[templates.length - 1];
    for (let i = 0; i < templates.length; i++) {
      rand -= weights[i];
      if (rand <= 0) { selectedTemplate = templates[i]; break; }
    }

    const question = generateQuestion(selectedTemplate, rng);

    if (!usedSignatures.includes(question.signature)) {
      return question;
    }
  }

  // Pool exhausted — allow a repeat (reshuffled)
  const template = rng.pick(templates);
  return generateQuestion(template, rng);
}

/**
 * Pre-generate a batch of questions for a session.
 * Useful for pre-loading to avoid mid-question delays.
 */
export function generateSessionBatch(tier, count = 10) {
  const signatures = [];
  const questions = [];
  const counts = {};
  for (let i = 0; i < count; i++) {
    const q = getNextQuestion(tier, signatures, counts);
    questions.push(q);
    signatures.push(q.signature);
    counts[q.concept] = (counts[q.concept] || 0) + 1;
  }
  return questions;
}
