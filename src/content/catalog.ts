import type { ChapterMeta, ItemTier, LessonMeta, PartId, PartMeta, Tier } from '../lib/types'

export const PARTS: PartMeta[] = [
  {
    id: 1,
    title: 'Number, Proportion & Core Algebra',
    strand: 'Part 1',
    chapterRange: 'Chapters 1–5',
    colour: 'indigo',
  },
  {
    id: 2,
    title: 'Equations & Core Geometry',
    strand: 'Part 2',
    chapterRange: 'Chapters 6–9',
    colour: 'teal',
  },
  {
    id: 3,
    title: 'Advanced Geometry & Non-Linear Graphs',
    strand: 'Part 3',
    chapterRange: 'Chapters 10–14',
    colour: 'amber',
  },
  {
    id: 4,
    title: 'Vectors, Data & Probability',
    strand: 'Part 4',
    chapterRange: 'Chapters 15–18',
    colour: 'rose',
  },
]

type LessonDraft = {
  title: string
  blurb: string
  skills: string[]
  tier?: ItemTier
}

type ChapterDraft = {
  id: number
  title: string
  partId: PartId
  blurb: string
  higherOnly?: boolean
  lessons: LessonDraft[]
}

const LIVE_LESSON_IDS = new Set([
  'c01-l01',
  'c01-l02',
  'c01-l03',
  'c01-l04',
  'c01-l05',
  'c02-l01',
  'c02-l02',
  'c02-l03',
  'c02-l04',
  'c02-l05',
  'c03-l01',
  'c03-l02',
  'c03-l03',
  'c03-l04',
  'c03-l05',
  'c04-l01',
  'c04-l02',
  'c04-l03',
  'c04-l04',
  'c05-l01',
  'c05-l02',
  'c05-l03',
  'c05-l04',
  'c05-l05',
  'c06-l01',
  'c06-l02',
  'c06-l03',
  'c06-l04',
  'c07-l01',
  'c07-l02',
  'c07-l03',
  'c07-l04',
  'c07-l05',
  'c08-l01',
  'c08-l02',
  'c08-l03',
  'c08-l04',
  'c08-l05',
  'c09-l01',
  'c09-l02',
  'c09-l03',
  'c09-l04',
  'c10-l01',
  'c10-l02',
  'c10-l03',
  'c10-l04',
  'c11-l01',
  'c11-l02',
  'c11-l03',
  'c11-l04',
  'c12-l01',
  'c12-l02',
  'c12-l03',
  'c12-l04',
  'c13-l01',
  'c13-l02',
  'c13-l03',
  'c13-l04',
  'c13-l05',
  'c14-l01',
  'c14-l02',
  'c14-l03',
  'c14-l04',
  'c15-l01',
  'c15-l02',
  'c15-l03',
  'c15-l04',
  'c16-l01',
  'c16-l02',
  'c16-l03',
  'c16-l04',
  'c17-l01',
  'c17-l02',
  'c17-l03',
  'c17-l04',
  'c17-l05',
  'c18-l01',
  'c18-l02',
  'c18-l03',
  'c18-l04',
])

const DRAFTS: ChapterDraft[] = [
  {
    id: 1,
    title: 'Number',
    partId: 1,
    blurb: 'Integers, rounding, factors, powers and standard form.',
    lessons: [
      {
        title: 'Integers & place value',
        blurb: 'Read, write and calculate with integers, including directed numbers.',
        skills: ['Place value', 'Directed numbers'],
      },
      {
        title: 'Rounding & estimating',
        blurb: 'Round to decimal places and significant figures, then estimate calculations.',
        skills: ['Rounding', 'Estimating'],
      },
      {
        title: 'Factors, multiples, HCF & LCM',
        blurb: 'Prime factors, highest common factor and lowest common multiple.',
        skills: ['Factors and multiples', 'Primes', 'Prime factorisation', 'HCF and LCM'],
      },
      {
        title: 'Powers & indices',
        blurb: 'Squares, cubes, roots and the index laws.',
        skills: ['Index laws', 'Roots'],
      },
      {
        title: 'Standard form',
        blurb: 'Write and calculate with standard form. Higher includes an introduction to surds.',
        skills: ['Standard form', 'Surds intro'],
      },
    ],
  },
  {
    id: 2,
    title: 'Fractions, ratio, percentages & multiplicative reasoning',
    partId: 1,
    blurb: 'Fractions, decimals, ratio, percentages, compound measures and proportion.',
    lessons: [
      {
        title: 'Fractions',
        blurb: 'Simplify, convert, calculate and find fractions of amounts.',
        skills: ['Equivalent fractions', 'Four operations', 'Fractions of amounts', 'Mixed numbers'],
      },
      {
        title: 'Decimals & FDP conversion',
        blurb: 'Calculate with decimals and convert between fractions, decimals and percentages.',
        skills: ['Decimals', 'FDP conversion'],
      },
      {
        title: 'Ratio & sharing',
        blurb: 'Simplify ratios, share an amount and find a missing part.',
        skills: ['Simplifying ratios', 'Sharing in a ratio', 'Finding a part', 'Combining ratios'],
      },
      {
        title: 'Percentages, growth & decay',
        blurb: 'Find a percentage, increase, decrease, reverse percentages and repeated change.',
        skills: ['Percentage of an amount', 'Increase and decrease', 'Reverse percentages', 'Multipliers'],
      },
      {
        title: 'Compound measures & direct/inverse proportion',
        blurb: 'Speed, density, pressure, unitary method, and direct or inverse proportion.',
        skills: ['Compound measures', 'Proportion'],
      },
    ],
  },
  {
    id: 3,
    title: 'Algebra',
    partId: 1,
    blurb: 'Notation, expanding, equations, formulae and sequences.',
    lessons: [
      {
        title: 'Notation & algebraic indices',
        blurb: 'Write expressions, collect like terms and use algebraic index laws.',
        skills: ['Expressions', 'Algebraic indices'],
      },
      {
        title: 'Expanding & factorising',
        blurb: 'Expand single and double brackets, then factorise.',
        skills: ['Expand', 'Factorise'],
      },
      {
        title: 'Linear equations',
        blurb: 'Solve linear equations, including brackets and both sides.',
        skills: ['One- and two-step', 'Brackets', 'Unknowns on both sides', 'Fractional equations'],
      },
      {
        title: 'Formulae & substitution',
        blurb: 'Substitute into formulae and use them in context.',
        skills: ['Substitution', 'Formulae'],
      },
      {
        title: 'Linear & non-linear sequences',
        blurb: 'Term-to-term and nth-term rules, including simple non-linear sequences.',
        skills: ['Sequences'],
      },
    ],
  },
  {
    id: 4,
    title: 'More algebra',
    partId: 1,
    blurb: 'Rearranging formulae, algebraic fractions, surds and functions.',
    lessons: [
      {
        title: 'Rearranging formulae',
        blurb: 'Change the subject of a formula, including formulae with the subject on both sides.',
        skills: ['Rearranging'],
      },
      {
        title: 'Algebraic fractions',
        blurb: 'Simplify, add and multiply algebraic fractions.',
        skills: ['Algebraic fractions'],
        tier: 'H',
      },
      {
        title: 'Surds & rationalising',
        blurb: 'Simplify surds and rationalise a denominator.',
        skills: ['Surds'],
        tier: 'H',
      },
      {
        title: 'Solving algebraic fraction equations & functions',
        blurb: 'Solve equations with algebraic fractions and work with function notation.',
        skills: ['Algebraic equations', 'Functions'],
        tier: 'H',
      },
    ],
  },
  {
    id: 5,
    title: 'Graphs',
    partId: 1,
    blurb: 'Linear graphs, real-life rates, quadratics, cubics and reciprocals.',
    lessons: [
      {
        title: 'Linear graphs (y = mx + c)',
        blurb: 'Plot straight lines and interpret gradient and intercept.',
        skills: ['Linear graphs'],
      },
      {
        title: 'Line segments & parallel/perpendicular lines',
        blurb: 'Midpoints, lengths, and gradients of parallel or perpendicular lines.',
        skills: ['Line segments', 'Parallel and perpendicular'],
      },
      {
        title: 'Real-life graphs & rates of change',
        blurb: 'Interpret distance–time and other real-life graphs.',
        skills: ['Real-life graphs'],
      },
      {
        title: 'Quadratic graphs',
        blurb: 'Plot and recognise quadratic graphs.',
        skills: ['Quadratic graphs'],
      },
      {
        title: 'Cubic & reciprocal graphs',
        blurb: 'Recognise cubic and reciprocal graphs and their key features.',
        skills: ['Cubic graphs', 'Reciprocal graphs'],
      },
    ],
  },
  {
    id: 6,
    title: 'Equations & inequalities',
    partId: 2,
    blurb: 'Quadratic equations, simultaneous equations and linear inequalities.',
    lessons: [
      {
        title: 'Quadratic equations',
        blurb: 'Solve quadratics by factorising and, on Higher, by formula or completing the square.',
        skills: ['Quadratic equations'],
      },
      {
        title: 'Linear simultaneous equations',
        blurb: 'Solve two linear equations together.',
        skills: ['Simultaneous equations'],
      },
      {
        title: 'Quadratic simultaneous equations',
        blurb: 'Solve one linear and one quadratic equation together.',
        skills: ['Quadratic simultaneous'],
        tier: 'H',
      },
      {
        title: 'Linear inequalities',
        blurb: 'Solve linear inequalities and show them on a number line.',
        skills: ['Inequalities'],
      },
    ],
  },
  {
    id: 7,
    title: 'Angles & trigonometry',
    partId: 2,
    blurb: 'Angle facts, polygons, Pythagoras and right-angled trigonometry.',
    lessons: [
      {
        title: 'Angle facts & parallel lines',
        blurb: 'Angles on a straight line, in triangles, and with parallel lines.',
        skills: ['Angles'],
      },
      {
        title: 'Polygons & bearings',
        blurb: 'Interior and exterior angles, and three-figure bearings.',
        skills: ['Polygons', 'Bearings'],
      },
      {
        title: "Pythagoras' theorem",
        blurb: 'Find a missing side in a right-angled triangle.',
        skills: ['Pythagoras'],
      },
      {
        title: 'Right-angled trigonometry (SOHCAHTOA)',
        blurb: 'Use sine, cosine and tangent to find sides and angles.',
        skills: ['Trigonometry'],
      },
      {
        title: 'Exact trig values & 3D trig',
        blurb: 'Exact values and trigonometry in three dimensions.',
        skills: ['Exact trig', '3D trigonometry'],
        tier: 'H',
      },
    ],
  },
  {
    id: 8,
    title: 'Area & volume',
    partId: 2,
    blurb: 'Perimeter, area, surface area, volume and bounds.',
    lessons: [
      {
        title: 'Perimeter, 2D area & circles',
        blurb: 'Perimeter and area of 2D shapes, including circles.',
        skills: ['Perimeter', 'Area', 'Circles'],
      },
      {
        title: 'Surface area of prisms & cylinders',
        blurb: 'Find the surface area of prisms and cylinders.',
        skills: ['Surface area'],
      },
      {
        title: 'Volume of prisms & cylinders',
        blurb: 'Find the volume of prisms and cylinders.',
        skills: ['Volume'],
      },
      {
        title: 'Cones, spheres & pyramids',
        blurb: 'Surface area and volume of cones, spheres and pyramids.',
        skills: ['Cones', 'Spheres', 'Pyramids'],
        tier: 'H',
      },
      {
        title: 'Bounds & accuracy',
        blurb: 'Upper and lower bounds for rounded measurements.',
        skills: ['Bounds'],
        tier: 'H',
      },
    ],
  },
  {
    id: 9,
    title: 'Transformations & constructions',
    partId: 2,
    blurb: 'Transformations, constructions, loci and scale drawings.',
    lessons: [
      {
        title: 'Translations, reflections & rotations',
        blurb: 'Describe and perform translations, reflections and rotations.',
        skills: ['Transformations'],
      },
      {
        title: 'Enlargements & combined transformations',
        blurb: 'Enlarge shapes and combine transformations.',
        skills: ['Enlargement', 'Combined transformations'],
      },
      {
        title: 'Ruler-and-compass constructions',
        blurb: 'Standard constructions, including perpendiculars and angle bisectors.',
        skills: ['Constructions'],
      },
      {
        title: 'Loci, scale drawings & maps',
        blurb: 'Loci, scale drawings and map ratios.',
        skills: ['Loci', 'Scale'],
      },
    ],
  },
  {
    id: 10,
    title: 'Similarity & congruence',
    partId: 3,
    blurb: 'Congruent and similar shapes, scale factors and geometric proof.',
    lessons: [
      {
        title: 'Congruence criteria',
        blurb: 'Identify congruent triangles using SSS, SAS, ASA and RHS.',
        skills: ['Congruence'],
      },
      {
        title: 'Similar shapes & scale factors',
        blurb: 'Use similarity to find missing lengths.',
        skills: ['Similarity'],
      },
      {
        title: 'Area & volume scale factors',
        blurb: 'Relate length, area and volume scale factors.',
        skills: ['Area scale factor', 'Volume scale factor'],
        tier: 'H',
      },
      {
        title: 'Geometric proof with similarity & congruence',
        blurb: 'Write formal proofs using congruence and similarity.',
        skills: ['Geometric proof'],
      },
    ],
  },
  {
    id: 11,
    title: 'More trigonometry',
    partId: 3,
    blurb: 'Sine rule, cosine rule, triangle area and trigonometric graphs.',
    higherOnly: true,
    lessons: [
      {
        title: 'Sine rule',
        blurb: 'Find missing sides and angles with the sine rule.',
        skills: ['Sine rule'],
        tier: 'H',
      },
      {
        title: 'Cosine rule',
        blurb: 'Find missing sides and angles with the cosine rule.',
        skills: ['Cosine rule'],
        tier: 'H',
      },
      {
        title: 'Area of a triangle (½ ab sin C)',
        blurb: 'Find the area of a triangle using two sides and the included angle.',
        skills: ['Triangle area'],
        tier: 'H',
      },
      {
        title: 'Trig graphs & equations',
        blurb: 'Sketch trigonometric graphs and solve trigonometric equations.',
        skills: ['Trig graphs', 'Trig equations'],
        tier: 'H',
      },
    ],
  },
  {
    id: 12,
    title: 'Circle theorems',
    partId: 3,
    blurb: 'Circle theorems, tangents, proofs and the equation of a circle.',
    higherOnly: true,
    lessons: [
      {
        title: 'Angles at the centre, semicircle & same segment',
        blurb: 'Use the centre, semicircle and same-segment angle theorems.',
        skills: ['Circle theorems'],
        tier: 'H',
      },
      {
        title: 'Cyclic quadrilaterals & tangents',
        blurb: 'Opposite angles in a cyclic quadrilateral and tangent properties.',
        skills: ['Cyclic quadrilaterals', 'Tangents'],
        tier: 'H',
      },
      {
        title: 'Alternate segment theorem',
        blurb: 'Use the alternate segment theorem.',
        skills: ['Alternate segment'],
        tier: 'H',
      },
      {
        title: 'Circle proofs & equation of a circle',
        blurb: 'Prove circle theorems and use the equation of a circle.',
        skills: ['Circle proofs', 'Equation of a circle'],
        tier: 'H',
      },
    ],
  },
  {
    id: 13,
    title: 'Equations & graphs',
    partId: 3,
    blurb: 'Graphical solutions, quadratic sketches, transformations and iteration.',
    lessons: [
      {
        title: 'Solving equations graphically',
        blurb: 'Find solutions by reading intersections of graphs.',
        skills: ['Graphical solutions'],
      },
      {
        title: 'Quadratic turning points & sketching',
        blurb: 'Find turning points and sketch quadratic graphs.',
        skills: ['Turning points'],
      },
      {
        title: 'Graph transformations',
        blurb: 'Translate and reflect graphs of functions.',
        skills: ['Graph transformations'],
        tier: 'H',
      },
      {
        title: 'Velocity–time gradients & areas',
        blurb: 'Use gradients and areas on velocity–time graphs.',
        skills: ['Velocity-time graphs'],
        tier: 'H',
      },
      {
        title: 'Iteration',
        blurb: 'Use iterative formulae to find approximate solutions.',
        skills: ['Iteration'],
        tier: 'H',
      },
    ],
  },
  {
    id: 14,
    title: 'Proportion & graphs',
    partId: 3,
    blurb: 'Direct and inverse proportion graphs, exponential change and rates of change.',
    lessons: [
      {
        title: 'Direct proportion & graphs',
        blurb: 'Recognise and use graphs of direct proportion.',
        skills: ['Direct proportion'],
      },
      {
        title: 'Inverse proportion & graphs',
        blurb: 'Recognise and use graphs of inverse proportion.',
        skills: ['Inverse proportion'],
      },
      {
        title: 'Exponential growth & decay',
        blurb: 'Interpret exponential growth and decay graphs.',
        skills: ['Exponential graphs'],
        tier: 'H',
      },
      {
        title: 'Gradients of curves & rates of change',
        blurb: 'Estimate the gradient of a curve and interpret a rate of change.',
        skills: ['Rates of change'],
        tier: 'H',
      },
    ],
  },
  {
    id: 15,
    title: 'Vectors & geometric proof',
    partId: 4,
    blurb: 'Column vectors, vector geometry and geometric proof.',
    lessons: [
      {
        title: 'Column vectors',
        blurb: 'Add, subtract and scale column vectors.',
        skills: ['Column vectors'],
      },
      {
        title: 'Vector geometry & ratios',
        blurb: 'Use vectors to describe journeys and ratios along a line.',
        skills: ['Vector geometry'],
        tier: 'H',
      },
      {
        title: 'Parallel vectors & collinearity',
        blurb: 'Show that vectors are parallel and that points are collinear.',
        skills: ['Parallel vectors', 'Collinearity'],
        tier: 'H',
      },
      {
        title: 'Geometric proof with vectors',
        blurb: 'Write geometric proofs using vectors.',
        skills: ['Vector proof'],
        tier: 'H',
      },
    ],
  },
  {
    id: 16,
    title: 'Interpreting & representing data',
    partId: 4,
    blurb: 'Averages, charts, scatter graphs, time series and sampling.',
    lessons: [
      {
        title: 'Averages & range',
        blurb: 'Find the mean, median, mode and range.',
        skills: ['Averages', 'Range'],
      },
      {
        title: 'Bar, pie & stem-and-leaf charts',
        blurb: 'Draw and interpret common statistical charts.',
        skills: ['Charts'],
      },
      {
        title: 'Scatter graphs & correlation',
        blurb: 'Plot scatter graphs and describe correlation.',
        skills: ['Scatter graphs'],
      },
      {
        title: 'Time series & sampling',
        blurb: 'Read time-series graphs and choose a sampling method.',
        skills: ['Time series', 'Sampling'],
      },
    ],
  },
  {
    id: 17,
    title: 'Probability',
    partId: 4,
    blurb: 'Single events, relative frequency, trees, Venn diagrams and two-way tables.',
    lessons: [
      {
        title: 'Single-event probability & sample space',
        blurb: 'List outcomes and find theoretical probability.',
        skills: ['Probability', 'Sample space'],
      },
      {
        title: 'Relative frequency & expected outcomes',
        blurb: 'Use experimental probability and expected frequency.',
        skills: ['Relative frequency'],
      },
      {
        title: 'Tree diagrams',
        blurb: 'Use tree diagrams for combined events.',
        skills: ['Tree diagrams'],
      },
      {
        title: 'Venn diagrams & set notation',
        blurb: 'Use Venn diagrams and set notation for probability.',
        skills: ['Venn diagrams'],
      },
      {
        title: 'Two-way tables & frequency trees',
        blurb: 'Read two-way tables and frequency trees.',
        skills: ['Two-way tables', 'Frequency trees'],
      },
    ],
  },
  {
    id: 18,
    title: 'Further statistics',
    partId: 4,
    blurb: 'Cumulative frequency, box plots, histograms and sampling.',
    lessons: [
      {
        title: 'Cumulative frequency',
        blurb: 'Draw cumulative frequency graphs and estimate the median and quartiles.',
        skills: ['Cumulative frequency'],
      },
      {
        title: 'Box plots & comparing distributions',
        blurb: 'Draw box plots and compare distributions.',
        skills: ['Box plots'],
      },
      {
        title: 'Histograms with unequal widths',
        blurb: 'Draw and interpret histograms with unequal class widths.',
        skills: ['Histograms'],
        tier: 'H',
      },
      {
        title: 'Stratified sampling & capture–recapture',
        blurb: 'Use stratified sampling and capture–recapture estimates.',
        skills: ['Stratified sampling', 'Capture-recapture'],
        tier: 'H',
      },
    ],
  },
]

function slugify(title: string): string {
  return title
    .toLowerCase()
    .replace(/½/g, 'half')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

function lessonId(chapterId: number, lessonNumber: number): string {
  return `c${String(chapterId).padStart(2, '0')}-l${String(lessonNumber).padStart(2, '0')}`
}

function buildLesson(chapterId: number, draft: LessonDraft, index: number): LessonMeta {
  const number = index + 1
  const id = lessonId(chapterId, number)
  return {
    id,
    number,
    slug: `${String(number).padStart(2, '0')}-${slugify(draft.title)}`,
    title: draft.title,
    chapterId,
    live: LIVE_LESSON_IDS.has(id),
    tier: draft.tier ?? 'both',
    blurb: draft.blurb,
    skills: draft.skills,
  }
}

export const CHAPTERS: ChapterMeta[] = DRAFTS.map((draft) => {
  const lessons = draft.lessons.map((lesson, index) => buildLesson(draft.id, lesson, index))
  return {
    id: draft.id,
    slug: `${String(draft.id).padStart(2, '0')}-${slugify(draft.title)}`,
    title: draft.title,
    partId: draft.partId,
    live: lessons.some((lesson) => lesson.live),
    higherOnly: Boolean(draft.higherOnly),
    blurb: draft.blurb,
    skills: [
      ...new Set(
        (lessons.some((lesson) => lesson.live)
          ? lessons.filter((lesson) => lesson.live)
          : lessons
        ).flatMap((lesson) => lesson.skills),
      ),
    ].slice(0, 6),
    lessons,
  }
})

export const LESSONS: LessonMeta[] = CHAPTERS.flatMap((chapter) => chapter.lessons)

export const LIVE_LESSON_ID_LIST = [...LIVE_LESSON_IDS].sort()

export const LIVE_CHAPTER_IDS = CHAPTERS.filter((chapter) => chapter.live).map((chapter) => chapter.id)

const V1_SLUG_TO_CHAPTER_ID: Record<string, number> = {
  '01-place-value-and-rounding': 1,
  '02-directed-numbers': 1,
  '03-factors-multiples-and-primes': 1,
  '04-fractions': 2,
  '05-percentages': 2,
  '06-decimals-and-fdp': 2,
  '07-indices-and-roots': 1,
  '08-standard-form': 1,
  '09-notation-and-collecting-terms': 3,
  '10-expanding-and-factorising': 3,
  '11-linear-equations': 3,
  '12-formulae': 3,
  '13-inequalities': 6,
  '14-sequences': 3,
  '15-straight-line-graphs': 5,
  '16-simultaneous-equations': 6,
  '17-ratio-and-sharing': 2,
  '18-direct-and-inverse-proportion': 2,
  '19-compound-measures': 2,
  '20-scale-and-maps': 9,
  '21-angle-facts': 7,
  '22-properties-of-shapes': 7,
  '23-perimeter-area-and-volume': 8,
  '24-pythagoras': 7,
  '25-trigonometry': 7,
  '26-transformations': 9,
  '27-circles-and-constructions': 8,
  '28-single-event-probability': 17,
  '29-combined-events': 17,
  '30-averages-charts-and-data': 16,
}

export function getChapter(idOrSlug: number | string): ChapterMeta | undefined {
  if (typeof idOrSlug === 'number') {
    return CHAPTERS.find((chapter) => chapter.id === idOrSlug)
  }
  const direct = CHAPTERS.find((chapter) => chapter.slug === idOrSlug)
  if (direct) return direct
  const mappedId = V1_SLUG_TO_CHAPTER_ID[idOrSlug]
  return mappedId ? CHAPTERS.find((chapter) => chapter.id === mappedId) : undefined
}

export function getLesson(idOrSlug: string): LessonMeta | undefined {
  return LESSONS.find((lesson) => lesson.id === idOrSlug || lesson.slug === idOrSlug)
}

export function getLessonInChapter(
  chapterSlug: string,
  lessonSlug: string,
): { chapter: ChapterMeta; lesson: LessonMeta } | undefined {
  const chapter = getChapter(chapterSlug)
  if (!chapter) return undefined
  const lesson = chapter.lessons.find((item) => item.slug === lessonSlug || item.id === lessonSlug)
  if (!lesson) return undefined
  return { chapter, lesson }
}

export function chaptersForPart(partId: PartId): ChapterMeta[] {
  return CHAPTERS.filter((chapter) => chapter.partId === partId)
}

export function getPart(partId: PartId): PartMeta {
  const part = PARTS.find((item) => item.id === partId)
  if (!part) {
    throw new Error(`Unknown part ${partId}`)
  }
  return part
}

export function lessonVisibleForTier(lesson: LessonMeta, tier: Tier): boolean {
  return lesson.tier === 'both' || lesson.tier === tier
}

export function chapterVisibleForTier(chapter: ChapterMeta, tier: Tier): boolean {
  if (chapter.higherOnly && tier === 'F') return false
  return chapter.lessons.some((lesson) => lessonVisibleForTier(lesson, tier))
}

export function visibleLessons(chapter: ChapterMeta, tier: Tier): LessonMeta[] {
  return chapter.lessons.filter((lesson) => lessonVisibleForTier(lesson, tier))
}

export function chapterBlurbForTier(chapter: ChapterMeta, tier: Tier): string {
  const hidesHigherLessons =
    tier === 'F' && chapter.lessons.some((lesson) => lesson.tier === 'H')
  if (!hidesHigherLessons) return chapter.blurb
  return visibleLessons(chapter, tier)
    .map((lesson) => lesson.title)
    .join(', ')
}

export function visibleChapters(tier: Tier): ChapterMeta[] {
  return CHAPTERS.filter((chapter) => chapterVisibleForTier(chapter, tier))
}

export function firstLiveLesson(chapter: ChapterMeta, tier: Tier): LessonMeta | undefined {
  return visibleLessons(chapter, tier).find((lesson) => lesson.live)
}

export function lessonPath(chapter: ChapterMeta, lesson: LessonMeta, page = 'theory'): string {
  return `/chapters/${chapter.slug}/${lesson.slug}/${page}`
}
