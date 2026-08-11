# Product Requirements Document (PRD)
## Blueprint Builders — Area & Perimeter | Grade 4 Math | Intellia SG

| | |
|---|---|
| **Document Type** | Product Requirements Document |
| **Product Name** | Blueprint Builders: Area & Perimeter |
| **Grade / Subject** | Grade 4 · Mathematics · Measurement & Geometry |
| **Reference Course Page** | intelliasg.com/courses/grade-4-math |
| **Reference UI / Product** | equal-tau.vercel.app ("Equal Groups — Grade 1 Math, Intellia SG") |
| **Reference Repo** | github.com/dsamyak/equal |
| **Version** | 1.0 |
| **Status** | Draft for Build |

---

## 1. Executive Summary

**Blueprint Builders** is a single-page, gamified, simulation-first learning experience that teaches **Area and Perimeter** to Grade 4 students (ages 9–10) around the world. It is the Grade 4 sibling of the existing **"Equal Groups"** Grade 1 lesson (equal-tau.vercel.app) and must be built as a new lesson **inside the same Intellia SG product family**, published under `intelliasg.com/courses/grade-4-math`, reusing the exact visual language, page architecture, and interaction model of the reference site and its repository (`dsamyak/equal`).

The lesson follows the proven Intellia SG pedagogy:

**Story → Simulation → Guided Learning → Randomized Practice → Mastery/Badges**

Students meet a cast of globally-named characters (John, Sarah, Mike, Priya, Liu, Ahmed, Sofia, Yuki, Fatima, Diego, etc.) who need help measuring and building things in their neighborhoods — a garden, a classroom carpet, a sports field, a picture frame. Every simulation is interactive (drag/resize a rectangle on a grid, count unit squares, "walk the fence"), every practice session pulls **randomized, non-repeating questions** from a large item bank, and progress is rewarded with XP, streak counters, and unlockable badges — matching the gamification pattern of the reference product.

---

## 2. Background & Reference Alignment

### 2.1 Why this document exists
Intellia SG's Grade 4 Math course page (`intelliasg.com/courses/grade-4-math`) needs a new interactive lesson module for **Area and Perimeter**, matching the existing Grade 1 "Equal Groups" lesson already live at equal-tau.vercel.app so that the catalogue feels like one consistent product, not a collection of unrelated micro-sites.

### 2.2 What must be strictly reused from the reference
| Reference Asset | What we copy |
|---|---|
| `equal-tau.vercel.app` (live site) | Page skeleton, section order, color system, typography, card/button styles, animation feel, story-driven tone, simulation-panel layout, quiz-panel layout |
| `github.com/dsamyak/equal` (repo) | Project scaffolding pattern: `src/`, `public/`, `api/`, `scripts/` folders; React + Vite build; naming conventions for components and data files |
| `intelliasg.com/courses/grade-4-math` | Course catalogue placement, lesson-card format, breadcrumb/back-to-course navigation, meta title/description conventions (e.g. `"<Lesson Name> — <Concept> | Grade 4 Math | Intellia SG"`), MOE/global-syllabus lesson numbering style |

**Hard rule:** No new design language is introduced. If a UI need is not covered by the reference, we extend the *existing* design tokens (same font family, same color palette, same spacing scale) rather than inventing a new style.

### 2.3 Naming convention (to match reference)
- Page `<title>`: `Area & Perimeter — Measuring Space Around Us | Grade 4 Math | Intellia SG`
- Meta description: mirrors the reference's pattern — *"Learn Area and Perimeter through interactive stories, simulations, and fun games. Grade 4 Math Lesson by Intellia SG."*
- Internal lesson code: `G4-MEAS-4.1` (Grade 4, Measurement strand, Lesson 4.1), consistent with the reference's `Primary 1 Math Lesson 4.1` labelling style.

---

## 3. Goals & Success Metrics

### 3.1 Product Goals
1. Teach the concept of **Area** (space inside a shape, measured in square units) and **Perimeter** (distance around a shape) through visual, hands-on simulation before any formula is shown.
2. Make practice **inexhaustible and non-memorizable** — every question is randomly generated/selected so a student cannot "solve by pattern-matching a fixed quiz."
3. Deliver a **global** learning experience: character names, settings, and units (cm, m, in, ft — configurable) should feel neutral and international, not tied to one country's curriculum.
4. Make the experience **gamified end-to-end**: XP, levels, streaks, badges, a progress map, and encouraging micro-feedback — never punitive.
5. Ship a UI that is **indistinguishable in style** from the existing Intellia SG Grade 1 lesson, so it can be dropped into the Grade 4 course catalogue with zero visual dissonance.

### 3.2 Success Metrics (post-launch)
| Metric | Target |
|---|---|
| Lesson completion rate (Story + Simulation + Practice) | ≥ 75% of starters |
| Average practice questions attempted per session | ≥ 12 |
| Practice accuracy improvement (first 5 Qs vs last 5 Qs in a session) | ≥ 20% relative improvement |
| Badge unlock rate ("Area Architect", "Perimeter Pro") | ≥ 60% of completers |
| Repeat-visit rate within 7 days | ≥ 30% |
| Question repetition complaints ("I got the same question again") | < 2% of sessions |

---

## 4. Target Users

### 4.1 Primary Persona — The Learner
- **Age:** 9–10 years old (Grade 4 / Primary 4 / Year 5 depending on country system)
- **Context:** Learning independently or in class, on desktop, tablet, or Chromebook; some on shared/school devices with mid-tier specs.
- **Needs:** Short attention span (5–8 minute engagement blocks), visual/kinesthetic learning, immediate feedback, a sense of progress and reward.

### 4.2 Secondary Persona — The Teacher / Parent
- **Needs:** Confidence the content maps to a recognized syllabus, ability to see a student's progress at a glance, an experience that doesn't feel like "just another worksheet."

### 4.3 Cast of Characters (Global Names — used throughout story & word problems)
To keep the experience globally relatable, the story and word-problem generator draw from a fixed roster of international, easily-pronounceable first names:

`John (USA), Sarah (UK), Mike (Canada), Priya (India), Liu Wei (China), Ahmed (UAE), Sofia (Brazil), Yuki (Japan), Fatima (Egypt), Diego (Mexico), Emma (Australia), Kwame (Ghana), Elena (Italy), Noah (Germany), Aisha (Nigeria), Min-jun (South Korea)`

Each character "owns" a themed sub-story (John's backyard garden, Sarah's classroom carpet, Priya's mural wall, Ahmed's football pitch, etc.) so the same core mechanic (area/perimeter) is re-skinned across relatable, globally diverse contexts.

---

## 5. Curriculum Basis — Global Syllabus Mapping

Content is written to be a **superset** that satisfies the major global Grade 4 syllabi simultaneously, so the lesson is valid regardless of which country's curriculum a student follows.

| Syllabus | Relevant Standard | Coverage in this Lesson |
|---|---|---|
| **Common Core (US)** | CCSS.MATH.CONTENT.4.MD.A.3 — Apply area/perimeter formulas for rectangles | ✅ Core focus |
| **Singapore MOE Primary 4** | Measurement — Area & Perimeter of rectangles and squares, composite figures | ✅ Core focus |
| **UK National Curriculum (Year 5, KS2)** | Measure and calculate the perimeter/area of rectilinear figures | ✅ Core focus |
| **Cambridge Primary (Stage 4)** | Measure — Perimeter and area of simple shapes | ✅ Core focus |
| **CBSE/NCERT (India, Class 4)** | Perimeter and area of squares/rectangles | ✅ Core focus |
| **IB PYP** | Measurement — attributes of shape and space | ✅ Conceptual framing |

**Concept sequence taught (Learn-first order):**
1. What is Perimeter? (distance around — "walking the fence")
2. What is Area? (space inside — "counting unit tiles")
3. Area of a rectangle = length × width
4. Perimeter of a rectangle = 2 × (length + width)
5. Area & Perimeter of a square (special case, l = w)
6. Composite / L-shaped figures (split into rectangles) — *stretch/advanced tier*
7. Real-world application & unit awareness (cm, m, in, ft)
8. Area vs. Perimeter — when each matters (word-problem discrimination)

---

## 6. Scope

### 6.1 In Scope (v1.0)
- Single-page interactive lesson (matching reference site's single-page-app pattern) reachable from the Grade 4 course catalogue.
- Story mode with 4–6 character-driven scenes.
- Interactive simulations (see Section 8) for both Area and Perimeter, with draggable/resizable shapes on a grid.
- "Learn" walkthrough panels (concept explainer cards with visuals) shown before each simulation, matching reference's teach-then-do flow.
- Randomized practice engine with a minimum 150-item question bank across 4 difficulty tiers.
- Gamification layer: XP, levels, streak counter, badges, animated rewards, progress bar/map.
- Immediate feedback (correct/incorrect) with worked-solution reveal.
- Responsive layout: desktop, tablet, mobile.
- Session progress persistence (local, per-device) so a student can resume.
- Global name/unit system as described in Section 4.3.

### 6.2 Out of Scope (v1.0)
- User accounts / cross-device login / cloud sync of scores (may be added in v2 via the `api/` layer already scaffolded in the reference repo).
- Multiplayer/live leaderboard against other real students (a **local, simulated** leaderboard of the cast characters is in scope for flavor).
- Teacher dashboard / classroom analytics portal.
- Non-rectangular advanced shapes (circles, triangles) — reserved for the Grade 5 lesson.
- Offline/native mobile app packaging.

---

## 7. Experience Design — Page Architecture

Mirroring the reference site's section flow exactly:

```
1. HERO SECTION
   - Lesson title, tagline, "Start Learning" CTA
   - Animated hero illustration (grid/blueprint motif)
   - Lesson meta chips: Grade 4 · Measurement · ~20 min · XP available

2. MEET THE CHARACTERS / STORY INTRO
   - Carousel or scene-by-scene story cards
   - Each scene = 1 character + 1 real-world problem needing area/perimeter

3. LEARN: WHAT IS PERIMETER?
   - Concept explainer card (text + illustration)
   - Interactive "Fence Walker" simulation
   - Micro-check (1 quick tap-to-confirm question, ungraded)

4. LEARN: WHAT IS AREA?
   - Concept explainer card
   - Interactive "Tile Counter" simulation
   - Micro-check

5. LEARN: THE FORMULAS
   - Side-by-side formula reveal (Area = l × w, Perimeter = 2(l+w))
   - "Build-a-Rectangle" simulation: student drags to set length/width,
     values + formulas update live, unit squares animate in/out

6. LEARN: SQUARES & COMPOSITE SHAPES (stretch tier, collapsible)

7. PRACTICE ARENA (Gamified Quiz)
   - Difficulty selector (Sprout → Builder → Architect → Master)
   - Randomized question stream, one at a time
   - Progress bar, XP counter, streak flame icon
   - Instant feedback + worked solution
   - Random encouragement lines featuring the cast characters

8. RESULTS & REWARDS
   - Score summary, XP earned, badges unlocked
   - "Play Again" (regenerates a fresh random set) / "Next Lesson"

9. FOOTER / COURSE NAV
   - Back to Grade 4 Math course, breadcrumb, related lessons
```

This order is a direct structural mirror of the reference site's Story → Simulation → Practice pattern.

---

## 8. Simulations (Simulation-Based Learning Model)

All simulations render on an interactive **grid canvas** (unit-square grid, like graph paper) so "counting squares" and "counting fence segments" are always visible and manipulable — never just static images.

| Simulation | Mechanic | Learning Outcome |
|---|---|---|
| **Fence Walker** | Student clicks/drags along the border of a shape on the grid; each edge segment highlights and adds to a running perimeter total; an animated character "walks" the fence in sync | Perimeter = sum of all side lengths |
| **Tile Counter** | Student "paints" unit tiles inside a shape (or shapes auto-fill on drag-resize); a live tile counter updates | Area = number of unit squares enclosed |
| **Build-a-Rectangle** | Two draggable handles set length & width on a grid; live-updating side labels, live tile fill, live formula computation shown alongside (Area & Perimeter both computed) | Connects the *hands-on count* to the *formula* |
| **Garden Planner** (word-problem simulation) | Student resizes a rectangular "garden plot" to match a target area or perimeter given in a character's story (e.g., "Help Priya build a mural wall that is exactly 24 square units") | Applies concept to a goal-directed task |
| **Composite Splitter** (stretch tier) | Student draws a line to split an L-shaped figure into two rectangles, then areas are summed | Decomposition strategy for composite shapes |

**Simulation UX requirements:**
- Snap-to-grid dragging (no free-form pixel dragging — keeps units clean for a Grade 4 learner).
- Live numeric readouts (length, width, area, perimeter) update in real time as the shape changes.
- Undo / reset control per simulation.
- Every simulation must be operable via mouse, touch, and keyboard (arrow keys to nudge a handle) for accessibility.
- Light, encouraging sound/visual cue on every valid interaction (matching reference's playful feedback feel), muteable via a settings toggle.

---

## 9. Practice Engine — Randomization Requirements

This is a **hard product requirement**, called out explicitly because of its importance to the brief:

1. **Every question is randomly generated or randomly drawn** from a pooled bank at the moment it is displayed — no two students (and no two attempts by the same student) see a guaranteed-identical sequence.
2. The question bank contains **parametrized templates**, not just fixed items, e.g.:
   > "{character} is building a {object} that is {length} units long and {width} units wide. What is its {area|perimeter}?"

   `length`, `width`, `character`, and `object` are randomly sampled within difficulty-appropriate ranges every time the template fires, meaning the effective question space is in the thousands, not just the ~150 authored templates.
3. **No-repeat-in-session rule:** the engine tracks which templates + parameter combinations have already been shown in the current session and excludes exact repeats until the pool is exhausted, at which point it reshuffles.
4. **Difficulty tiers** gate the parameter ranges and question types:
   - **Sprout (intro):** whole numbers 1–10, simple rectangles, direct "find the area/perimeter" questions, visual grid always shown.
   - **Builder:** whole numbers up to 20, mix of area & perimeter, occasional "find the missing side" reverse problems.
   - **Architect:** numbers up to 50, word problems requiring the student to first decide *which* concept (area or perimeter) applies, squares included.
   - **Master:** composite/L-shaped figures, multi-step problems, unit conversion flavor (cm↔m), "find missing side given area."
5. Question **types** in the bank: multiple-choice, numeric input, drag-to-match (label a diagram), true/false concept-check, and "which simulation matches this story" matching questions.
6. Each question ships with a **worked solution** (step-by-step) shown after answering, regardless of correct/incorrect, to reinforce learning.

---

## 10. Gamification System

| Element | Behavior |
|---|---|
| **XP Points** | Earned per correct answer (weighted by difficulty tier); bonus XP for simulations completed |
| **Streak Counter** | Consecutive correct answers increase a flame/streak icon; resets (gently, no shame messaging) on a miss |
| **Levels** | XP thresholds unlock learner levels: *Fence Fixer → Tile Tracker → Garden Grower → Blueprint Builder → Master Architect* |
| **Badges** | e.g. "Perimeter Pro" (10 perimeter Qs correct), "Area Ace" (10 area Qs correct), "Speed Builder" (fast correct streak), "Composite Champion" (stretch tier cleared) |
| **Progress Map** | Visual path (matching reference's stage-progression visual) showing Story → Learn → Simulate → Practice → Mastery nodes, filled in as completed |
| **Character Cheers** | Random encouragement micro-copy from the cast ("Priya says: Great job spotting the area!") shown on correct answers, randomized so it doesn't feel scripted/repetitive |

All gamification is **positive-only reinforcement** — no point deduction, no "game over," no negative streak-breaking messaging; consistent with age-appropriate, encouraging design for 9–10 year-olds.

---

## 11. Non-Functional Requirements

| Category | Requirement |
|---|---|
| **Performance** | First meaningful paint < 2s on mid-tier devices/school Wi-Fi; simulations run at 60fps on Canvas/SVG interactions |
| **Responsiveness** | Fully usable at 360px (mobile) through 1440px+ (desktop); simulation grids scale proportionally |
| **Accessibility** | WCAG 2.1 AA color contrast; keyboard-operable simulations; alt text on all illustrations; readable dyslexia-friendly font option |
| **Browser Support** | Latest 2 versions of Chrome, Safari, Edge, Firefox; iPad Safari |
| **Localization Readiness** | Copy and units architected for easy translation and unit-system swap (metric/imperial) in future versions |
| **Privacy** | No PII collection in v1 (no login); local-only progress storage |
| **Content Safety** | All character depictions and names reviewed for cultural neutrality and appropriateness for a global 9–10 year-old audience |

---

## 12. Assumptions & Risks

| Assumption/Risk | Mitigation |
|---|---|
| Reference site's exact design tokens (colors/fonts) are not exported anywhere but the live CSS | Design/engineering will extract tokens directly from equal-tau.vercel.app computed styles and the `dsamyak/equal` repo's CSS/`src` files during implementation, per TRD Section on Theme Extraction |
| Without login, "no-repeat" randomization only holds per browser session | Acceptable for v1; flagged as a v2 candidate (persist seed via `api/`) |
| Global name roster could unintentionally omit regions | Roster reviewed periodically and easily extendable via config, not hardcoded in components |
| Composite-shape tier may be too advanced for some Grade 4 classes | Delivered as a clearly optional/collapsible "stretch" section, not required for badge completion |

---

## 13. Milestones (indicative)

| Phase | Deliverable |
|---|---|
| M1 | Theme/token extraction from reference site + repo scaffold matching `dsamyak/equal` structure |
| M2 | Story + character content, Learn panels, static illustrations |
| M3 | Simulations (Fence Walker, Tile Counter, Build-a-Rectangle) functional |
| M4 | Practice engine + question bank (150+ templates) + randomization logic |
| M5 | Gamification layer (XP, badges, progress map) wired end-to-end |
| M6 | QA pass: accessibility, responsiveness, cross-browser, content review |
| M7 | Launch on `intelliasg.com/courses/grade-4-math` |

---

## 14. Appendix — Sample Story Beats

- **John's Backyard Garden (Perimeter intro):** John wants to put a fence around his rectangular vegetable garden. How much fencing does he need?
- **Sarah's Classroom Carpet (Area intro):** Sarah's class is buying a new reading carpet. How many square tiles will it cover?
- **Priya's Mural Wall (Build-a-Rectangle):** Priya is painting a mural exactly 24 square units in area — what dimensions could work?
- **Ahmed's Football Pitch (Architect tier):** Ahmed needs to know both how far he'd run around the pitch (perimeter) and how much grass seed to buy (area).
- **Liu Wei's L-Shaped Room (Composite Splitter, Master tier):** Liu Wei's new room is L-shaped — split it into two rectangles to find the total area.
