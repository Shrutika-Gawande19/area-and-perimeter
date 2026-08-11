# Technical Requirements Document (TRD)
## Blueprint Builders — Area & Perimeter | Grade 4 Math | Intellia SG

| | |
|---|---|
| **Companion Document** | Area_Perimeter_Grade4_PRD.md |
| **Reference UI** | equal-tau.vercel.app |
| **Reference Repo (structure baseline)** | github.com/dsamyak/equal |
| **Version** | 1.0 |
| **Status** | Draft for Build |

---

## 1. Architecture Overview

The application is a **React + Vite** single-page application, deployed as a static site (Vercel), replicating the exact project shape of the reference repository `dsamyak/equal`. No new architectural pattern is introduced — this is a new **lesson instance** of the same product template used for "Equal Groups" (Grade 1), re-themed in content only, with the visual system carried over unchanged.

```
                ┌───────────────────────────┐
                │        Vercel CDN          │
                │  (static build + /api fns) │
                └─────────────┬─────────────┘
                              │
                ┌─────────────▼─────────────┐
                │      React SPA (Vite)      │
                │  src/ (components, state)  │
                └─────────────┬─────────────┘
                              │
        ┌─────────────────────┼─────────────────────┐
        │                     │                     │
┌───────▼───────┐   ┌─────────▼─────────┐  ┌────────▼────────┐
│ Story/Learn    │   │ Simulation Engine  │  │ Practice Engine  │
│ Content Layer  │   │ (SVG/Canvas grid)  │  │ (question bank + │
│ (JSON content) │   │                    │  │ randomizer)      │
└────────────────┘   └────────────────────┘  └──────────────────┘
        │                     │                     │
        └─────────────┬───────┴─────────────┬───────┘
                       │                     │
              ┌────────▼────────┐   ┌────────▼────────┐
              │ Gamification     │   │ Local Persistence│
              │ Store (XP/badges)│   │ (localStorage)   │
              └──────────────────┘   └──────────────────┘
```

---

## 2. Tech Stack

| Layer | Choice | Rationale |
|---|---|---|
| **Framework** | React 18 (functional components + hooks) | Matches reference repo's JavaScript/React footprint (72.6% JS in `dsamyak/equal`) |
| **Build tool** | Vite | Reference repo ships `vite.config.js` — mirrored exactly |
| **Language** | JavaScript (ES2022+); JSX | Matches reference (no TypeScript in reference repo, so v1 stays consistent; TS migration is a documented future option, not required) |
| **Styling** | CSS with CSS Custom Properties (design tokens) + component-scoped CSS files | Reference repo shows CSS at 26.7% share, implying hand-authored CSS rather than a heavy framework; we replicate with a token-driven vanilla CSS approach |
| **Simulation rendering** | SVG for grid/shape simulations (crisp at any zoom, easy snap-to-grid math, accessible via DOM elements) | SVG elements can carry `tabIndex`, `aria-*`, and precise coordinate math, ideal for grid-snapped drag interactions |
| **State management** | React Context + `useReducer` for global state (progress, XP, badges); local `useState` for component-level UI state | Avoids over-engineering for a single-page lesson; matches likely simplicity of reference app |
| **Routing** | Single page, in-page section scroll/step state (`currentStage` in context) — no react-router required, matching reference's single-page flow | Reference is a one-page scrolling/step experience, not a multi-route app |
| **Serverless functions** | `api/` directory (Vercel Serverless Functions), scaffold reused 1:1 from reference repo's `api/` folder pattern | Reserved for v2 (progress sync, leaderboard); v1 ships with stub/no-op or is unused, keeping parity with reference structure |
| **Build scripts** | `scripts/` directory for content-generation utilities (e.g., a script that validates the question bank JSON schema) | Mirrors reference repo's `scripts/` folder purpose |
| **Deployment** | Vercel (static + serverless), same as `equal-tau.vercel.app` | Direct parity with reference deployment target |

---

## 3. Repository Structure (mirrors `dsamyak/equal`)

```
blueprint-builders-area-perimeter/
├── api/                       # Serverless functions (v2-ready, stubbed in v1)
│   └── progress.js            # (stub) future cross-device progress sync
├── public/
│   ├── favicon.svg
│   ├── og-image.png
│   └── assets/
│       ├── characters/        # John, Sarah, Mike, Priya, Liu, Ahmed, Sofia, Yuki, ...
│       ├── scenes/             # backyard, classroom, mural-wall, football-pitch, etc.
│       └── icons/              # badge icons, XP flame, grid textures
├── scripts/
│   └── validate-question-bank.mjs   # validates JSON schema of question templates
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── index.css                # global resets + design tokens (CSS variables)
│   ├── theme/
│   │   └── tokens.css           # extracted color/typography/spacing tokens (Section 9)
│   ├── content/
│   │   ├── characters.json      # global name roster + avatar refs
│   │   ├── storyScenes.json      # story beats per character
│   │   ├── learnPanels.json      # concept explainer copy per stage
│   │   └── questionBank.json     # parametrized question templates (Section 6)
│   ├── state/
│   │   ├── ProgressContext.jsx   # XP, streak, badges, currentStage
│   │   └── progressReducer.js
│   ├── engine/
│   │   ├── randomizer.js         # question selection + no-repeat logic
│   │   ├── paramGenerator.js     # random length/width/character/object sampling
│   │   └── scoring.js            # XP + badge unlock rules
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Hero.jsx
│   │   │   ├── SectionShell.jsx
│   │   │   └── Footer.jsx
│   │   ├── story/
│   │   │   ├── StoryCarousel.jsx
│   │   │   └── StoryCard.jsx
│   │   ├── learn/
│   │   │   ├── ConceptCard.jsx
│   │   │   └── FormulaReveal.jsx
│   │   ├── simulation/
│   │   │   ├── GridCanvas.jsx        # shared SVG grid primitive
│   │   │   ├── FenceWalkerSim.jsx
│   │   │   ├── TileCounterSim.jsx
│   │   │   ├── BuildARectangleSim.jsx
│   │   │   ├── GardenPlannerSim.jsx
│   │   │   └── CompositeSplitterSim.jsx
│   │   ├── practice/
│   │   │   ├── PracticeArena.jsx
│   │   │   ├── QuestionCard.jsx
│   │   │   ├── DifficultySelector.jsx
│   │   │   ├── AnswerFeedback.jsx
│   │   │   └── WorkedSolution.jsx
│   │   └── gamification/
│   │       ├── XPBar.jsx
│   │       ├── StreakFlame.jsx
│   │       ├── BadgeModal.jsx
│   │       └── ProgressMap.jsx
│   └── utils/
│       ├── seededRandom.js       # deterministic PRNG (mulberry32) for reproducible-but-random sequences
│       └── unitFormat.js         # cm/m/in/ft display helpers
├── index.html
├── package.json
├── vite.config.js
└── README.md
```

---

## 4. Theme Extraction & UI Parity (Strict Requirement)

The UI **must strictly resonate** with `equal-tau.vercel.app`. Implementation approach:

1. **Token extraction pass:** Before building any component, engineering inspects the computed styles of the live reference site (font-family stack, base font size, heading scale, primary/secondary/accent colors, border-radius scale, shadow values, spacing scale, button states) and encodes them as CSS custom properties in `src/theme/tokens.css`.
2. **Structural parity:** Section order, card layouts, button shapes, and the hero/hero-illustration composition are rebuilt 1:1 from the reference's DOM/section structure, re-skinned only with Grade-4/Area-Perimeter content and illustrations.
3. **Component parity table:**

| Reference site element | This project's component |
|---|---|
| Hero with title + CTA + illustration | `Hero.jsx` |
| Story/scene cards | `StoryCarousel.jsx` / `StoryCard.jsx` |
| Concept teach panel | `ConceptCard.jsx` |
| Interactive simulation panel | `GridCanvas.jsx` + specific `*Sim.jsx` |
| Quiz/practice panel | `PracticeArena.jsx` / `QuestionCard.jsx` |
| Progress/reward indicators | `XPBar.jsx`, `StreakFlame.jsx`, `BadgeModal.jsx`, `ProgressMap.jsx` |

4. **No divergent design decisions**: any new UI element required (e.g., difficulty selector, which may not exist in the Grade 1 reference) must be styled using only tokens already defined in `tokens.css` — no ad hoc colors/fonts.
5. **Illustration style guide:** flat, friendly, rounded-corner vector illustrations consistent with the reference's visual tone; characters are simple, diverse, non-photorealistic avatars.

---

## 5. Simulation Engine — Technical Design

### 5.1 Shared primitive: `GridCanvas.jsx`
- Renders an SVG `<svg>` with a `<pattern>`-based unit grid background.
- Exposes props: `gridWidth`, `gridHeight`, `unitSize (px)`, `snapToGrid (bool)`.
- Emits normalized grid-coordinate events (`onHandleDrag(x, y)`) to parent simulations — parent components own the domain logic (area/perimeter math), `GridCanvas` owns only rendering + input capture.
- Keyboard support: focused handles respond to arrow keys (`ArrowUp/Down/Left/Right`) to nudge by 1 grid unit, satisfying accessibility requirements.

### 5.2 `BuildARectangleSim.jsx` (core simulation)
- State: `{ length: number, width: number }` (grid units, integer, snapped).
- Two draggable handle elements (`<circle>` or `<rect>` SVG nodes) control length (horizontal) and width (vertical) independently.
- On every state change:
  - Recompute `area = length * width` and `perimeter = 2 * (length + width)`.
  - Animate tile-fill count (CSS/SVG transition) to match new `area`.
  - Update live numeric readouts bound to state (no separate "submit" step — fully live).
- Bounds: `length, width ∈ [1, maxUnitsForTier]` (tier-dependent, e.g., 1–10 Sprout, 1–20 Builder).

### 5.3 `FenceWalkerSim.jsx`
- Renders a fixed or randomly-seeded rectangle outline.
- Student clicks each edge sequentially; clicked edges highlight and their length is added to a running total displayed in a "fence meter."
- A simple sprite (character avatar) animates stepwise along the completed edges for delight/feedback.
- Completion triggers a micro-check question ("So the total fence Sarah needs is ___ units").

### 5.4 `TileCounterSim.jsx`
- Rectangle pre-drawn on the grid; individual unit cells are clickable/toggleable ("paint a tile").
- A live counter shows tiles painted vs. total tiles required to fully cover the shape.
- On full coverage, triggers confirmation ("You've covered all 12 unit squares — that's the Area!").

### 5.5 `GardenPlannerSim.jsx`
- Same handle-drag mechanic as `BuildARectangleSim`, but goal-directed: a target area or perimeter value is given (randomly generated per attempt), and the student must resize the rectangle until the live-computed value matches the target (with a small tolerance/snap-to-exact requirement since units are integers).
- Success state triggers XP award via `scoring.js`.

### 5.6 `CompositeSplitterSim.jsx` (stretch tier)
- Renders an L-shaped polygon on the grid.
- Student draws one straight split-line (constrained to grid lines) dividing the L into two rectangles.
- On valid split, both rectangle areas are computed and summed automatically; a mismatch (invalid split line) prompts a gentle retry hint.

### 5.7 Rendering performance
- All simulations use SVG (not `<canvas>` bitmap) so DOM-based hit-testing, accessibility attributes, and CSS transitions are natively available; grid sizes are capped (max 15×15 units) to keep node counts low and interactions at 60fps on mid-tier hardware.

---

## 6. Practice Engine — Data Model & Randomization Algorithm

### 6.1 Question template schema (`questionBank.json`)
```json
{
  "id": "rect-area-basic-01",
  "tier": "sprout",
  "concept": "area",
  "type": "multiple_choice",
  "templateText": "{character} is covering a {object} with square tiles. It is {length} units long and {width} units wide. What is its area?",
  "paramRanges": {
    "length": { "min": 2, "max": 10 },
    "width": { "min": 2, "max": 10 }
  },
  "characterPool": ["John", "Sarah", "Mike", "Priya", "Liu Wei", "Ahmed"],
  "objectPool": ["garden bed", "classroom carpet", "picture frame", "table top"],
  "answerFormula": "length * width",
  "distractorStrategies": ["perimeter_confusion", "off_by_one_side", "addition_instead_of_multiplication"],
  "workedSolutionTemplate": "Area = length × width = {length} × {width} = {answer} square units."
}
```

### 6.2 Randomization algorithm (`randomizer.js` + `paramGenerator.js`)
1. On practice session start, load the full `questionBank.json`, filter by the selected **difficulty tier**.
2. Maintain a `usedSignatures: Set<string>` in session state, where a signature = `id + serialized params` (e.g., `rect-area-basic-01_l7_w4_John`).
3. To fetch the next question:
   a. Randomly select a template (uniform, or weighted to balance area/perimeter/mixed types across a session — see 6.3).
   b. Randomly sample each parameter within `paramRanges` using a **seeded PRNG** (`seededRandom.js`, mulberry32 algorithm) seeded per-session so behavior is testable/reproducible in QA while still feeling random to the student.
   c. Randomly sample `character` and `object` from their pools.
   d. Compute the signature; if already in `usedSignatures`, resample parameters (bounded retry loop, e.g. max 10 attempts) before falling back to allowing a repeat (only once the effective pool is exhausted).
   e. Compute the correct answer via `answerFormula` (safe expression evaluator — restricted to arithmetic on named params, **not** `eval()` on arbitrary strings, to avoid code-injection risk).
   f. Generate distractors using the declared `distractorStrategies` (e.g., swap formula to perimeter, use `length + width` instead of `length * width`, off-by-one on a side).
   g. Shuffle answer-option order (Fisher–Yates) so the correct answer isn't positionally predictable.
   h. Add signature to `usedSignatures`; return the fully-hydrated question object to `QuestionCard.jsx`.
4. **Session composition rule:** a lightweight weighting ensures a session isn't accidentally all-area or all-perimeter — target roughly 40% area / 40% perimeter / 20% mixed-discrimination or composite, adjustable via a config constant per tier.

### 6.3 Difficulty tier configuration
```json
{
  "sprout":   { "paramMax": 10, "types": ["area", "perimeter"], "gridVisible": true },
  "builder":  { "paramMax": 20, "types": ["area", "perimeter", "missing_side"], "gridVisible": true },
  "architect":{ "paramMax": 50, "types": ["area", "perimeter", "missing_side", "discrimination"], "gridVisible": false },
  "master":   { "paramMax": 50, "types": ["composite", "unit_conversion", "discrimination"], "gridVisible": false }
}
```

### 6.4 Scoring & gamification hook (`scoring.js`)
- `XP_PER_CORRECT = { sprout: 10, builder: 15, architect: 20, master: 30 }`
- Streak multiplier: every 5 consecutive correct answers applies a `+20%` XP bonus for the next answer (capped).
- Badge unlock checks run after every scored event, comparing cumulative counters (`areaCorrectCount`, `perimeterCorrectCount`, `compositeCorrectCount`, `fastStreakCount`) against thresholds defined in `content/badges.json`.

---

## 7. State Management

`ProgressContext` (React Context + `useReducer`) holds the single source of truth:

```js
{
  currentStage: "story" | "learnPerimeter" | "learnArea" | "learnFormulas" | "practice" | "results",
  xp: number,
  level: string,
  streak: number,
  badges: string[],           // unlocked badge ids
  practice: {
    tier: "sprout" | "builder" | "architect" | "master",
    usedSignatures: string[],
    currentQuestion: QuestionObject | null,
    history: AnswerRecord[]
  }
}
```

- Actions dispatched: `ADVANCE_STAGE`, `AWARD_XP`, `UPDATE_STREAK`, `UNLOCK_BADGE`, `SET_TIER`, `LOAD_NEXT_QUESTION`, `RECORD_ANSWER`, `RESET_SESSION`.
- Persistence: on every reducer update, a debounced effect writes the serializable subset of state to `localStorage` under a versioned key (`bp_ap_progress_v1`), enabling resume-on-reload within the same browser/device (per PRD Section 12 assumption).

---

## 8. API Layer (v1 stub / v2-ready)

Consistent with the reference repo's inclusion of an `api/` folder, this project reserves the same structure for forward compatibility, without requiring a backend for v1 launch:

- `api/progress.js` — stubbed Vercel serverless function; returns `501 Not Implemented` in v1, documented as the future endpoint for cross-device progress sync and a real (non-simulated) leaderboard.
- No PII is transmitted; v1 remains fully client-side with `localStorage` only, per PRD non-functional requirements.

---

## 9. Design Tokens (representative — final values pinned from live extraction)

```css
:root {
  /* Typography */
  --font-family-base: /* matched to reference site's font stack */;
  --font-size-base: 16px;
  --font-scale-ratio: 1.25;

  /* Color (placeholders — to be replaced with exact extracted hex values) */
  --color-primary: var(--intellia-primary);
  --color-secondary: var(--intellia-secondary);
  --color-accent: var(--intellia-accent);
  --color-bg: var(--intellia-bg);
  --color-surface: var(--intellia-surface);
  --color-text: var(--intellia-text);
  --color-success: var(--intellia-success);
  --color-error: var(--intellia-error);

  /* Spacing / Radius / Shadow (scale mirrored from reference) */
  --space-unit: 8px;
  --radius-card: 16px;
  --radius-button: 999px;
  --shadow-card: 0 4px 16px rgba(0,0,0,0.08);
}
```

All component CSS files consume only these variables — no hardcoded hex/px values are permitted in component styles, enforced via a lint rule (`stylelint` config disallowing literal color values outside `tokens.css`).

---

## 10. Accessibility Implementation Notes

- All simulations: every draggable handle is a focusable element (`tabindex="0"`) with `role="slider"`, `aria-valuemin`, `aria-valuemax`, `aria-valuenow`, and `aria-label` describing what it controls (e.g., "Rectangle width, currently 6 units").
- Color is never the sole indicator of correctness — icons (check/cross) and text accompany color-coded feedback.
- All illustrative images include descriptive `alt` text; decorative background grid patterns are marked `aria-hidden="true"`.
- Font size and a "reduce motion" toggle are exposed in a lightweight settings panel (respecting `prefers-reduced-motion` by default).

---

## 11. Testing Strategy

| Layer | Approach |
|---|---|
| **Unit tests** | Vitest for `randomizer.js`, `paramGenerator.js`, `scoring.js`, `seededRandom.js` — verifying no-repeat logic, correct answer computation, badge threshold logic |
| **Component tests** | React Testing Library for `QuestionCard`, `BuildARectangleSim` (simulate drag events, assert live readouts) |
| **Visual/theme parity check** | Snapshot/percy-style visual diff against reference site tokens for key components (manual QA checklist during M6 per PRD milestones) |
| **Accessibility audit** | axe-core automated pass + manual keyboard-only walkthrough of all simulations |
| **Content QA** | `scripts/validate-question-bank.mjs` validates every template against the JSON schema (required fields, valid `paramRanges`, at least 3 distractor strategies, tier assignment) before build |
| **Randomization QA** | Automated test running N=1000 simulated question draws per tier, asserting distribution roughly matches configured area/perimeter/mixed weighting and duplicate-signature rate stays below threshold |

---

## 12. Deployment

- **Hosting:** Vercel (static build output + `api/` serverless functions), matching `equal-tau.vercel.app`.
- **Build command:** `vite build`; **output dir:** `dist/`.
- **Environments:** `preview` (per-PR Vercel preview deployments) and `production` (mapped under the Intellia SG Grade 4 course catalogue path).
- **Cache strategy:** static assets hashed by Vite, long-cache headers; `index.html` no-cache to ensure content updates propagate immediately.

---

## 13. Analytics (lightweight, privacy-respecting)

- Client-side event log (no third-party trackers required for v1): stage transitions, simulation completions, questions answered (tier, concept, correct/incorrect), badges unlocked — buffered locally and, if the `api/` layer is activated in v2, batched to a future `/api/analytics` endpoint.
- No individually identifying data captured in v1 (no names, no login).

---

## 14. Open Technical Questions (to confirm before build)

1. Exact hex/typography values from `equal-tau.vercel.app` — requires a live token-extraction session against the deployed site's computed CSS.
2. Whether `api/progress.js` should be stubbed out entirely or left absent in v1 (recommendation: keep the folder with a documented stub to preserve structural parity with the reference repo).
3. Unit system default (metric vs. imperial) for the initial global launch — recommendation: metric default with an in-UI toggle, since Section 11 (NFR) already requires unit-format flexibility.
