# Practice Book: GCSE Maths

Self-study web app for **England GCSE Maths 9–1** shared content (AQA / Edexcel / OCR). The repository and package name is **Academator**; the product name in the UI is **Practice Book: GCSE Maths**.

The study pattern is short lesson → theory → worked example → practice → timed test. All theory and questions in this repo are original. The app does not host past papers and does not use Bond, CGP, Collins, Pearson, or exam-board wording.

Progress is stored in the browser (`localStorage`). There are no accounts.

## Run

Requires Node.js 22+.

```bash
npm install
npm run dev
```

The Vite dev server listens on `http://0.0.0.0:8080` (`strictPort`).

```bash
npm run build
npm run preview
```

## Deploy on Netlify

The app is set up for Netlify’s free tier with `@netlify/vite-plugin-tanstack-start`. Server-side rendering runs as a Netlify Function (the default target). `netlify.toml` is the source of truth for Git deploys:

- Build command: `npm run build`
- Publish directory: `dist/client`
- Node.js: `22`

Connect `ksslavin/Academator` to Netlify and deploy from `main`. Leave the dashboard build settings empty or matching `netlify.toml`; the file overrides UI values. No extra redirects or function settings are required in the Netlify UI.

Netlify Server (`netlify({ target: 'server' })`) is a paid, credit-based option and is not used here.

Local `npm run dev` still listens on `http://0.0.0.0:8080`. The Netlify plugin emulates Functions in Vite; edge-function emulation is turned off because this app does not use edge functions.

## Curriculum map

The practice book is organised as **4 parts, 18 chapters and 80 lessons**.

| Part | Title | Chapters |
| --- | --- | --- |
| 1 | Number, Proportion & Core Algebra | 1–5 |
| 2 | Equations & Core Geometry | 6–9 |
| 3 | Advanced Geometry & Non-Linear Graphs | 10–14 |
| 4 | Vectors, Data & Probability | 15–18 |

Each chapter lists 4–5 lessons. Higher-only lessons, and Higher-only chapters 11 and 12, appear when the Higher tier is selected.

## Phase A

**Home** — continue last chapter, **Revise these next**, next recommended test, Foundation / Higher switch.

**Library** — four parts and all 18 chapter titles, with lesson lists and theory / practice / test bars. Chapters 1–18 are live.

**Live lessons** (theory, 12–20 practice questions, 15–20 mark timed test):

| Chapter | Lesson | Part |
| --- | --- | --- |
| 1 Number | Integers & place value | 1 |
| 1 Number | Rounding & estimating | 1 |
| 1 Number | Factors, multiples, HCF & LCM | 1 |
| 1 Number | Powers & indices | 1 |
| 1 Number | Standard form | 1 |
| 2 Fractions, ratio, percentages & multiplicative reasoning | Fractions | 1 |
| 2 Fractions, ratio, percentages & multiplicative reasoning | Decimals & FDP conversion | 1 |
| 2 Fractions, ratio, percentages & multiplicative reasoning | Ratio & sharing | 1 |
| 2 Fractions, ratio, percentages & multiplicative reasoning | Percentages, growth & decay | 1 |
| 2 Fractions, ratio, percentages & multiplicative reasoning | Compound measures & direct/inverse proportion | 1 |
| 3 Algebra | Notation & algebraic indices | 1 |
| 3 Algebra | Expanding & factorising | 1 |
| 3 Algebra | Linear equations | 1 |
| 3 Algebra | Formulae & substitution | 1 |
| 3 Algebra | Linear & non-linear sequences | 1 |
| 4 More algebra | Rearranging formulae | 1 |
| 4 More algebra | Algebraic fractions (Higher) | 1 |
| 4 More algebra | Surds & rationalising (Higher) | 1 |
| 4 More algebra | Solving algebraic fraction equations & functions (Higher) | 1 |
| 5 Graphs | Linear graphs ($y = mx + c$) | 1 |
| 5 Graphs | Line segments & parallel/perpendicular lines | 1 |
| 5 Graphs | Real-life graphs & rates of change | 1 |
| 5 Graphs | Quadratic graphs | 1 |
| 5 Graphs | Cubic & reciprocal graphs | 1 |
| 6 Equations & inequalities | Quadratic equations | 2 |
| 6 Equations & inequalities | Linear simultaneous equations | 2 |
| 6 Equations & inequalities | Quadratic simultaneous equations (Higher) | 2 |
| 6 Equations & inequalities | Linear inequalities | 2 |
| 7 Angles & trigonometry | Angle facts & parallel lines | 2 |
| 7 Angles & trigonometry | Polygons & bearings | 2 |
| 7 Angles & trigonometry | Pythagoras' theorem | 2 |
| 7 Angles & trigonometry | Right-angled trigonometry (SOHCAHTOA) | 2 |
| 7 Angles & trigonometry | Exact trig values & 3D trig (Higher) | 2 |
| 8 Area & volume | Perimeter, 2D area & circles | 2 |
| 8 Area & volume | Surface area of prisms & cylinders | 2 |
| 8 Area & volume | Volume of prisms & cylinders | 2 |
| 8 Area & volume | Cones, spheres & pyramids (Higher) | 2 |
| 8 Area & volume | Bounds & accuracy (Higher) | 2 |
| 9 Transformations & constructions | Translations, reflections & rotations | 2 |
| 9 Transformations & constructions | Enlargements & combined transformations | 2 |
| 9 Transformations & constructions | Ruler-and-compass constructions | 2 |
| 9 Transformations & constructions | Loci, scale drawings & maps | 2 |
| 10 Similarity & congruence | Congruence criteria | 3 |
| 10 Similarity & congruence | Similar shapes & scale factors | 3 |
| 10 Similarity & congruence | Area & volume scale factors (Higher) | 3 |
| 10 Similarity & congruence | Geometric proof with similarity & congruence | 3 |
| 11 More trigonometry | Sine rule (Higher) | 3 |
| 11 More trigonometry | Cosine rule (Higher) | 3 |
| 11 More trigonometry | Area of a triangle (½ ab sin C) (Higher) | 3 |
| 11 More trigonometry | Trig graphs & equations (Higher) | 3 |
| 12 Circle theorems | Angles at the centre, semicircle & same segment (Higher) | 3 |
| 12 Circle theorems | Cyclic quadrilaterals & tangents (Higher) | 3 |
| 12 Circle theorems | Alternate segment theorem (Higher) | 3 |
| 12 Circle theorems | Circle proofs & equation of a circle (Higher) | 3 |
| 13 Equations & graphs | Solving equations graphically | 3 |
| 13 Equations & graphs | Quadratic turning points & sketching | 3 |
| 13 Equations & graphs | Graph transformations (Higher) | 3 |
| 13 Equations & graphs | Velocity–time gradients & areas (Higher) | 3 |
| 13 Equations & graphs | Iteration (Higher) | 3 |
| 14 Proportion & graphs | Direct proportion & graphs | 3 |
| 14 Proportion & graphs | Inverse proportion & graphs | 3 |
| 14 Proportion & graphs | Exponential growth & decay (Higher) | 3 |
| 14 Proportion & graphs | Gradients of curves & rates of change (Higher) | 3 |
| 15 Vectors & geometric proof | Column vectors | 4 |
| 15 Vectors & geometric proof | Vector geometry & ratios (Higher) | 4 |
| 15 Vectors & geometric proof | Parallel vectors & collinearity (Higher) | 4 |
| 15 Vectors & geometric proof | Geometric proof with vectors (Higher) | 4 |
| 16 Interpreting & representing data | Averages & range | 4 |
| 16 Interpreting & representing data | Bar, pie & stem-and-leaf charts | 4 |
| 16 Interpreting & representing data | Scatter graphs & correlation | 4 |
| 16 Interpreting & representing data | Time series & sampling | 4 |
| 17 Probability | Single-event probability & sample space | 4 |
| 17 Probability | Relative frequency & expected outcomes | 4 |
| 17 Probability | Tree diagrams | 4 |
| 17 Probability | Venn diagrams & set notation | 4 |
| 17 Probability | Two-way tables & frequency trees | 4 |
| 18 Further statistics | Cumulative frequency | 4 |
| 18 Further statistics | Box plots & comparing distributions | 4 |
| 18 Further statistics | Histograms with unequal widths (Higher) | 4 |
| 18 Further statistics | Stratified sampling & capture–recapture (Higher) | 4 |

Each live lesson has **Theory · Practice · Test** tabs. A chapter with several live lessons, such as Chapter 2, keeps locked lessons on the same chapter page. Practice marks instantly and shows a full solution. The lesson test is about 20 minutes, marked on submit, then shows marks, percent, grade band (1–3 / 4–5 / 6–7 / 8–9), skill breakdown, and a link back to theory.

**Progress** — 18-chapter heatmap plus mock history. **Formula sheet** is always available from the header, `/formulas`, and inside a timed paper.

Higher-only items are tagged `H` and hidden on Foundation.

Existing local progress from the previous 30-chapter schema is migrated where it maps onto a live lesson. Stale chapter IDs are ignored so the app still loads.

## Phase C — exam engine

The mocks hub is live. Each mock is sat as a **sequence of timed papers**. After the last paper you get a study grade-band estimate (1–3 / 4–5 / 6–7 / 8–9) and a question-by-question review (your answer, correct answer, solution). Review links point at the matching chapter. Sits are stored in local mock history.

| Mock | Shape | Coverage |
| --- | --- | --- |
| Group mock A | 1 × 45 min | Part 1, chapters 1–5 |
| Year 10 mock | 2 × 60 min | Core chapters 1–9 (Foundation + intro Higher) |
| November mock | 3 × 90 min | Almost full 18-chapter spec (Y11 autumn) |
| March mock | 3 × 90 min | Full 18-chapter spec (Y11 spring) |
| Full GCSE mock | 3 × 90 min | Entire spec, filtered to the user's F/H tier |

Paper rules match AQA/Edexcel shape:

- **Paper 1** — non-calculator. Formula sheet only; the in-app calculator is hidden.
- **Papers 2 and 3** — calculator allowed (in-app 4-function + square root).
- Real countdown per paper, with **pause** and **submit**. Later papers stay locked until the previous paper is submitted.

Questions are **original** exam-style items tagged to topics/chapters. Papers are slightly thinner than a real board paper but sit-able, with an AO mix in the region of 50/25/25 Foundation or 40/30/30 Higher. They are not past papers and not official grade boundaries.

Exam content lives under `src/content/exams/`.

## Adding a lesson

Structured content lives under `src/content/` so later waves do not rebuild the UI.

1. Find the lesson in `src/content/catalog.ts` (already complete for all 80).
2. Write `src/content/chapters/chXX-title.ts` exporting a `LessonContent` object whose `meta` comes from `getLesson('cXX-lYY')`.
3. Register it in `src/content/index.ts` and mark the lesson live in the catalog `LIVE_LESSON_IDS` set.

Question helpers are in `src/content/make.ts` (`numeric`, `mc`, `multi`). Use `$...$` for KaTeX.

## Not in this phase

Accounts / auth, AI-generated unmarked questions, hosting past-paper PDFs, remaining lesson theory/practice bodies, and exact official grade boundaries.

## Stack

TanStack Start, React 19, Vite, Tailwind CSS 4, TypeScript (strict), KaTeX. Mobile-first layout with large tap targets and no intended horizontal scroll.
