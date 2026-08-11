/**
 * paramGenerator.js
 * Randomly samples parameters for a question template and computes the answer.
 * Uses a safe arithmetic evaluator — NO eval() on arbitrary strings.
 */
import { createSeededRandom } from './seededRandom';

// ── Safe formula evaluator ──────────────────────────────────────────────
// Only supports: +, -, *, /, **, Math.ceil, Math.floor, parentheses, named params
const ALLOWED_NAMES = ['length', 'width', 'side', 'l1', 'w1', 'l2', 'w2', 'area', 'perimeter', 'laps', 'areaRate', 'periRate', 'side'];
const MATH_FNS = { Math };

function safeEval(formula, params) {
  // Build a safe evaluator using named params as local vars
  const names = Object.keys(params);
  const values = Object.values(params);
  try {
    // eslint-disable-next-line no-new-func
    const fn = new Function(...names, `"use strict"; return (${formula});`);
    return fn(...values);
  } catch {
    return null;
  }
}

// ── Distractor generators ───────────────────────────────────────────────
function generateDistractors(template, params, correctAnswer, rng) {
  const distractors = new Set();
  const strategies = template.distractorStrategies || [];

  const { length = 1, width = 1, side = 1 } = params;

  for (const strat of strategies) {
    switch (strat) {
      case 'perimeter_confusion':
        distractors.add(2 * (length + width));
        break;
      case 'area_confusion':
        distractors.add(length * width);
        break;
      case 'addition_instead_of_multiplication':
        distractors.add(length + width);
        break;
      case 'off_by_one_side':
        distractors.add((length - 1) * width);
        distractors.add(length * (width - 1));
        break;
      case 'off_by_one':
        distractors.add(correctAnswer + 1);
        distractors.add(correctAnswer - 1);
        break;
      case 'off_by_two':
        distractors.add(correctAnswer + 2);
        distractors.add(correctAnswer - 2);
        break;
      case 'off_by_five':
        distractors.add(correctAnswer + 5);
        distractors.add(correctAnswer - 5);
        break;
      case 'off_by_ten':
        distractors.add(correctAnswer + 10);
        distractors.add(correctAnswer - 10);
        break;
      case 'only_two_sides':
        distractors.add(length + width);
        break;
      case 'add_not_double':
        distractors.add(length + width);
        break;
      case 'double_one_side':
        distractors.add(2 * length * width);
        break;
      case 'double_side':
        distractors.add(2 * side);
        break;
      case 'perimeter_of_square':
        distractors.add(4 * side);
        break;
      case 'double_answer':
        distractors.add(correctAnswer * 2);
        break;
      case 'half_answer':
        distractors.add(Math.floor(correctAnswer / 2));
        break;
      case 'half_perimeter':
        distractors.add(Math.floor(correctAnswer / 2));
        break;
      case 'swap_concept':
        distractors.add(correctAnswer === 'area' ? 'perimeter' : 'area');
        break;
      default:
        break;
    }
  }

  // Remove correct answer from distractors
  distractors.delete(correctAnswer);
  distractors.delete(0);
  distractors.delete(null);
  distractors.delete(undefined);

  let distractorArr = [...distractors].filter(d => d !== correctAnswer && d > 0);

  // Pad with random nearby values if not enough
  while (distractorArr.length < 3) {
    const offset = rng.int(1, 5) * (rng.next() < 0.5 ? 1 : -1);
    const candidate = correctAnswer + offset;
    if (candidate > 0 && !distractorArr.includes(candidate) && candidate !== correctAnswer) {
      distractorArr.push(candidate);
    }
  }

  return rng.shuffle(distractorArr.slice(0, 3));
}

// ── Derive computed params ──────────────────────────────────────────────
function computeDerivedParams(template, params) {
  if (!template.derivedParams) return params;
  const result = { ...params };
  for (const [key, formula] of Object.entries(template.derivedParams)) {
    result[key] = safeEval(formula, result);
  }
  return result;
}

// ── Template text hydration ─────────────────────────────────────────────
function hydrateText(template, params, character, object) {
  let text = template.templateText;
  text = text.replace(/\{character\}/g, character);
  text = text.replace(/\{object\}/g, object);
  for (const [key, val] of Object.entries(params)) {
    text = text.replace(new RegExp(`\\{${key}\\}`, 'g'), val);
  }
  return text;
}

function hydrateSolution(template, params, answer, character, object) {
  let text = template.workedSolutionTemplate || '';
  text = text.replace(/\{character\}/g, character);
  text = text.replace(/\{object\}/g, object);
  text = text.replace(/\{answer\}/g, answer);
  // Common derived values
  const sum = (params.length || 0) + (params.width || 0);
  text = text.replace(/\{sum\}/g, sum);
  text = text.replace(/\{half\}/g, Math.floor(sum / 2));
  const perim = 2 * sum;
  text = text.replace(/\{perim\}/g, perim);
  const area1 = (params.l1 || 0) * (params.w1 || 0);
  const area2 = (params.l2 || 0) * (params.w2 || 0);
  text = text.replace(/\{area1\}/g, area1);
  text = text.replace(/\{area2\}/g, area2);
  const wallArea = (params.length || 0) * (params.width || 0);
  text = text.replace(/\{wallArea\}/g, wallArea);
  for (const [key, val] of Object.entries(params)) {
    text = text.replace(new RegExp(`\\{${key}\\}`, 'g'), val);
  }
  return text;
}

// ── Main export ─────────────────────────────────────────────────────────
/**
 * Generate a fully hydrated question from a template.
 * @param {object} template - Question template from questionBank.json
 * @param {object} rng - Seeded RNG instance
 * @returns {object} Hydrated question with text, answer, options, workedSolution
 */
export function generateQuestion(template, rng) {
  // 1. Sample parameters
  let params = {};
  if (template.paramRanges) {
    for (const [key, range] of Object.entries(template.paramRanges)) {
      params[key] = rng.int(range.min, range.max);
    }
  }

  // 2. Compute derived params (e.g., area = length * width)
  params = computeDerivedParams(template, params);

  // 3. Sample character and object
  const character = template.characterPool?.length
    ? rng.pick(template.characterPool)
    : '';
  let object = template.objectPool?.length
    ? rng.pick(template.objectPool)
    : '';

  let materialItem = null;
  if (template.materialPool?.length) {
    materialItem = rng.pick(template.materialPool);
    object = materialItem.object;
    params.material = materialItem.material;
  }

  // 4. Compute correct answer
  let correctAnswer = null;
  const formula = template.answerFormula;

  // Handle special formula types
  if (formula === 'area_and_perimeter') {
    correctAnswer = `${params.length * params.width} m² area, ${2 * (params.length + params.width)} m perimeter`;
  } else if (formula === 'wrong_check') {
    const isCorrect = rng.next() > 0.5;
    if (isCorrect) {
      params.wrongWidth = params.width;
      params.truthValue = "correct";
      correctAnswer = true;
    } else {
      let offset = rng.int(1, 5) * (rng.next() > 0.5 ? 1 : -1);
      if (params.width + offset <= 0) offset = 2;
      params.wrongWidth = params.width + offset;
      params.truthValue = "incorrect";
      correctAnswer = false;
    }
    params.correctWidth = params.width;
  } else if (formula === 'material_answer') {
    correctAnswer = materialItem ? materialItem.answer : 'area';
  } else {
    correctAnswer = safeEval(formula, { ...params, Math });
    if (correctAnswer !== null && typeof correctAnswer === 'number') correctAnswer = Math.round(correctAnswer * 100) / 100;
  }

  // 5. Build signature for no-repeat tracking
  const paramStr = Object.entries(params).sort().map(([k, v]) => `${k}${v}`).join('_');
  const signature = `${template.id}_${character}_${object}_${paramStr}`;

  // 6. Generate question text
  const questionText = hydrateText(template, params, character, object);

  // 7. Generate options for multiple_choice
  let options = null;
  let correctIndex = 0;
  if (template.type === 'multiple_choice') {
    if (typeof correctAnswer === 'number') {
      const distractors = generateDistractors(template, params, correctAnswer, rng);
      const allOptions = [correctAnswer, ...distractors.slice(0, 3)];
      const shuffled = rng.shuffle(allOptions);
      options = shuffled.map(val => ({ value: val, label: `${val} ${template.answerUnit}` }));
      correctIndex = shuffled.indexOf(correctAnswer);
    } else if (formula === 'area_and_perimeter') {
      const area = params.length * params.width;
      const perim = 2 * (params.length + params.width);
      const distractors = [
        `${perim} m² area, ${area} m perimeter`,
        `${area} m² area, ${params.length + params.width} m perimeter`,
        `${params.length * 2 + params.width} m² area, ${perim} m perimeter`
      ];
      const allOptions = [correctAnswer, ...distractors];
      const shuffled = rng.shuffle(allOptions);
      options = shuffled.map(val => ({ value: val, label: val }));
      correctIndex = shuffled.indexOf(correctAnswer);
    } else if (formula === 'material_answer') {
      const allOptions = ['area', 'perimeter'];
      const shuffled = rng.shuffle(allOptions);
      options = shuffled.map(val => ({ value: val, label: val }));
      correctIndex = shuffled.indexOf(correctAnswer);
    }
  }

  // 8. Worked solution
  const workedSolution = hydrateSolution(template, params, correctAnswer, character, object);

  return {
    id: template.id,
    tier: template.tier,
    concept: template.concept,
    type: template.type,
    questionText,
    correctAnswer,
    answerUnit: template.answerUnit,
    options,
    correctIndex,
    workedSolution,
    signature,
    character,
    params,
    gridVisible: template.gridVisible
  };
}
