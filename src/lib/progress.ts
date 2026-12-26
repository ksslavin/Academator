import { CHAPTERS, LESSONS, getChapter, getLesson, lessonVisibleForTier } from '../content/catalog'
import { visibleForTier } from './marking'
import type {
  AttemptResult,
  ChapterProgress,
  ExamSit,
  LessonMeta,
  MockHistoryItem,
  PracticeRecord,
  ProgressState,
  Question,
  Tier,
} from './types'

export const STORAGE_KEY = 'practice-book-gcse-maths-v1'

const V1_LIVE_CHAPTER_TO_LESSON: Record<string, string> = {
  '3': 'c01-l03',
  '4': 'c02-l01',
  '5': 'c02-l04',
  '11': 'c03-l03',
  '17': 'c02-l03',
}

const V1_CHAPTER_TO_CHAPTER: Record<number, number> = {
  1: 1,
  2: 1,
  3: 1,
  4: 2,
  5: 2,
  6: 2,
  7: 1,
  8: 1,
  9: 3,
  10: 3,
  11: 3,
  12: 3,
  13: 6,
  14: 3,
  15: 5,
  16: 6,
  17: 2,
  18: 2,
  19: 2,
  20: 9,
  21: 7,
  22: 7,
  23: 8,
  24: 7,
  25: 7,
  26: 9,
  27: 8,
  28: 17,
  29: 17,
  30: 16,
}

const V1_SLUG_TO_LESSON_PATH: Record<string, string> = {
  '03-factors-multiples-and-primes': '/chapters/01-number/03-factors-multiples-hcf-lcm',
  '04-fractions': '/chapters/02-fractions-ratio-percentages-multiplicative-reasoning/01-fractions',
  '05-percentages':
    '/chapters/02-fractions-ratio-percentages-multiplicative-reasoning/04-percentages-growth-decay',
  '11-linear-equations': '/chapters/03-algebra/03-linear-equations',
  '17-ratio-and-sharing':
    '/chapters/02-fractions-ratio-percentages-multiplicative-reasoning/03-ratio-sharing',
}

export const emptyProgress = (): ProgressState => ({
  version: 2,
  tier: 'F',
  lastChapterId: null,
  lastLessonId: null,
  lastPath: null,
  chapters: {},
  mocks: [],
  examSits: [],
})

function emptyChapter(): ChapterProgress {
  return { theoryComplete: false, practice: {}, tests: [] }
}

function isLessonId(id: string): boolean {
  return LESSONS.some((lesson) => lesson.id === id)
}

function migrateLastPath(path: string | null | undefined): string | null {
  if (!path) return null
  const match = path.match(/^\/chapters\/([^/]+)(\/(theory|practice|test|results))?$/)
  if (!match) {
    if (path.startsWith('/chapters/')) {
      const nested = path.match(/^\/chapters\/([^/]+)\/([^/]+)/)
      if (nested && getChapter(nested[1])) return path
    }
    return path.startsWith('/') ? path : null
  }
  const slug = match[1]
  const page = match[3] ?? 'theory'
  const mapped = V1_SLUG_TO_LESSON_PATH[slug]
  if (mapped) return `${mapped}/${page}`
  if (getChapter(slug)) return `/chapters/${slug}`
  return null
}

function migrateV1(parsed: ProgressState): ProgressState {
  const chapters: Record<string, ChapterProgress> = {}
  for (const [key, value] of Object.entries(parsed.chapters ?? {})) {
    const lessonId = V1_LIVE_CHAPTER_TO_LESSON[key]
    if (lessonId && value) {
      chapters[lessonId] = value
    }
  }

  const lastLessonId =
    parsed.lastChapterId != null ? (V1_LIVE_CHAPTER_TO_LESSON[String(parsed.lastChapterId)] ?? null) : null
  const lastChapterId =
    parsed.lastChapterId != null ? (V1_CHAPTER_TO_CHAPTER[parsed.lastChapterId] ?? null) : null

  return {
    ...emptyProgress(),
    ...parsed,
    version: 2,
    lastChapterId: lastChapterId && getChapter(lastChapterId) ? lastChapterId : null,
    lastLessonId,
    lastPath: migrateLastPath(parsed.lastPath),
    chapters,
    mocks: parsed.mocks ?? [],
    examSits: parsed.examSits ?? [],
  }
}

function sanitise(parsed: ProgressState): ProgressState {
  const chapters: Record<string, ChapterProgress> = {}
  for (const [key, value] of Object.entries(parsed.chapters ?? {})) {
    if (isLessonId(key) && value) chapters[key] = value
  }
  const lastLessonId =
    parsed.lastLessonId && isLessonId(parsed.lastLessonId) ? parsed.lastLessonId : null
  const lastChapterId =
    parsed.lastChapterId && getChapter(parsed.lastChapterId) ? parsed.lastChapterId : null
  const lastPath =
    parsed.lastPath && parsed.lastPath.startsWith('/chapters/')
      ? migrateLastPath(parsed.lastPath) ?? parsed.lastPath
      : parsed.lastPath ?? null

  return {
    ...emptyProgress(),
    ...parsed,
    version: 2,
    lastChapterId,
    lastLessonId,
    lastPath: lastPath && lastPath.startsWith('/') ? lastPath : null,
    chapters,
    mocks: parsed.mocks ?? [],
    examSits: parsed.examSits ?? [],
  }
}

export function readProgress(): ProgressState {
  if (typeof localStorage === 'undefined') return emptyProgress()
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return emptyProgress()
    const parsed = JSON.parse(raw) as ProgressState
    if (!parsed || typeof parsed !== 'object') return emptyProgress()
    if (parsed.version === 1 || parsed.version == null) {
      return migrateV1(parsed)
    }
    if (parsed.version !== 2) return emptyProgress()
    return sanitise(parsed)
  } catch {
    return emptyProgress()
  }
}

export function writeProgress(state: ProgressState): void {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...state, version: 2 }))
}

export function chapterProgress(state: ProgressState, lessonId: string): ChapterProgress {
  return state.chapters[lessonId] ?? emptyChapter()
}

export function upsertChapter(
  state: ProgressState,
  lessonId: string,
  patch: Partial<ChapterProgress>,
): ProgressState {
  const current = chapterProgress(state, lessonId)
  const lesson = getLesson(lessonId)
  return {
    ...state,
    lastLessonId: lessonId,
    lastChapterId: lesson?.chapterId ?? state.lastChapterId,
    chapters: {
      ...state.chapters,
      [lessonId]: { ...current, ...patch },
    },
  }
}

export function practiceCompletion(
  records: Record<string, PracticeRecord>,
  questions: Question[],
  tier: Tier,
): { done: number; total: number; correct: number } {
  const visible = visibleForTier(questions, tier)
  const done = visible.filter((question) => records[question.id]).length
  const correct = visible.filter((question) => records[question.id]?.correct).length
  return { done, total: visible.length, correct }
}

export function lessonBars(
  state: ProgressState,
  lessonId: string,
  practice: Question[],
): { theory: number; practice: number; test: number } {
  const lesson = getLesson(lessonId)
  if (!lesson?.live) {
    return { theory: 0, practice: 0, test: 0 }
  }
  const progress = chapterProgress(state, lessonId)
  const practiceStats = practiceCompletion(progress.practice, practice, state.tier)
  const best = progress.tests.reduce((max, attempt) => Math.max(max, attempt.percent), 0)
  return {
    theory: progress.theoryComplete ? 100 : 0,
    practice:
      practiceStats.total === 0
        ? 0
        : Math.round((practiceStats.done / practiceStats.total) * 100),
    test: best,
  }
}

export function chapterBars(
  state: ProgressState,
  chapterId: number,
  practiceByLesson: Record<string, Question[]>,
): { theory: number; practice: number; test: number } {
  const chapter = CHAPTERS.find((item) => item.id === chapterId)
  if (!chapter?.live) {
    return { theory: 0, practice: 0, test: 0 }
  }
  const live = chapter.lessons.filter(
    (lesson) => lesson.live && lessonVisibleForTier(lesson, state.tier),
  )
  if (live.length === 0) {
    return { theory: 0, practice: 0, test: 0 }
  }
  const totals = live.reduce(
    (sum, lesson) => {
      const bars = lessonBars(state, lesson.id, practiceByLesson[lesson.id] ?? [])
      return {
        theory: sum.theory + bars.theory,
        practice: sum.practice + bars.practice,
        test: sum.test + bars.test,
      }
    },
    { theory: 0, practice: 0, test: 0 },
  )
  return {
    theory: Math.round(totals.theory / live.length),
    practice: Math.round(totals.practice / live.length),
    test: Math.round(totals.test / live.length),
  }
}

export function overallChapterScore(bars: {
  theory: number
  practice: number
  test: number
}): number {
  return Math.round(bars.theory * 0.2 + bars.practice * 0.4 + bars.test * 0.4)
}

export function liveVisibleLessons(tier: Tier): LessonMeta[] {
  return LESSONS.filter((lesson) => lesson.live && lessonVisibleForTier(lesson, tier))
}

export function weakLessons(
  state: ProgressState,
  practiceById: Record<string, Question[]>,
): Array<{ id: string; chapterId: number; title: string; score: number }> {
  return liveVisibleLessons(state.tier)
    .map((lesson) => {
      const bars = lessonBars(state, lesson.id, practiceById[lesson.id] ?? [])
      const started = bars.theory > 0 || bars.practice > 0 || bars.test > 0
      return {
        id: lesson.id,
        chapterId: lesson.chapterId,
        title: lesson.title,
        score: started ? overallChapterScore(bars) : -1,
      }
    })
    .filter((item) => item.score >= 0 && item.score < 70)
    .sort((a, b) => a.score - b.score)
}

export function weakChapters(
  state: ProgressState,
  practiceById: Record<string, Question[]>,
): Array<{ id: number; title: string; score: number }> {
  return CHAPTERS.filter((chapter) => chapter.live)
    .map((chapter) => {
      const bars = chapterBars(state, chapter.id, practiceById)
      const started = bars.theory > 0 || bars.practice > 0 || bars.test > 0
      return {
        id: chapter.id,
        title: chapter.title,
        score: started ? overallChapterScore(bars) : -1,
      }
    })
    .filter((item) => item.score >= 0 && item.score < 70)
    .sort((a, b) => a.score - b.score)
}

export function nextRecommendedTest(
  state: ProgressState,
):
  | { lessonId: string; chapterId: number; title: string; reason: string }
  | { mock: string; title: string; reason: string }
  | null {
  const live = liveVisibleLessons(state.tier)
  const untested = live.find((lesson) => chapterProgress(state, lesson.id).tests.length === 0)
  if (untested) {
    return {
      lessonId: untested.id,
      chapterId: untested.chapterId,
      title: untested.title,
      reason: 'No lesson test attempted yet',
    }
  }
  const weakest = live
    .map((lesson) => {
      const bestPercent = chapterProgress(state, lesson.id).tests.reduce(
        (max, attempt) => Math.max(max, attempt.percent),
        0,
      )
      return { lesson, bestPercent }
    })
    .sort((a, b) => a.bestPercent - b.bestPercent)[0]
  if (weakest && weakest.bestPercent < 70) {
    return {
      lessonId: weakest.lesson.id,
      chapterId: weakest.lesson.chapterId,
      title: weakest.lesson.title,
      reason: `Best test so far ${weakest.bestPercent}%`,
    }
  }
  const hasMock = (id: string) =>
    state.examSits.some((sit) => sit.mockId === id) || state.mocks.some((item) => item.mockId === id)
  if (!hasMock('group-a')) {
    return {
      mock: 'group-a',
      title: 'Group mock A',
      reason: 'Sit Group mock A to check Part 1 under timed conditions',
    }
  }
  if (!hasMock('year-10')) {
    return { mock: 'year-10', title: 'Year 10 mock', reason: 'Sit the Year 10 two-paper mock next' }
  }
  if (!hasMock('november')) {
    return { mock: 'november', title: 'November mock', reason: 'Sit the Y11 autumn three-paper mock' }
  }
  if (!hasMock('march')) {
    return { mock: 'march', title: 'March mock', reason: 'Sit the Y11 spring full-spec mock' }
  }
  if (!hasMock('full-gcse')) {
    return { mock: 'full-gcse', title: 'Full GCSE mock', reason: 'Sit the three-paper Full GCSE mock' }
  }
  return weakest
    ? {
        lessonId: weakest.lesson.id,
        chapterId: weakest.lesson.chapterId,
        title: weakest.lesson.title,
        reason: 'Retake your lowest lesson test',
      }
    : null
}

export function latestMock(state: ProgressState): MockHistoryItem | undefined {
  return state.mocks[0]
}

export function recordPractice(
  state: ProgressState,
  lessonId: string,
  questionId: string,
  correct: boolean,
  lastAnswer: string,
): ProgressState {
  const current = chapterProgress(state, lessonId)
  const existing = current.practice[questionId]
  return upsertChapter(state, lessonId, {
    practice: {
      ...current.practice,
      [questionId]: {
        attempts: (existing?.attempts ?? 0) + 1,
        correct: existing?.correct || correct,
        lastAnswer,
      },
    },
  })
}

export function recordTest(
  state: ProgressState,
  lessonId: string,
  result: AttemptResult,
): ProgressState {
  const current = chapterProgress(state, lessonId)
  return upsertChapter(state, lessonId, {
    tests: [result, ...current.tests].slice(0, 8),
    testDraft: undefined,
  })
}

export function recordMock(state: ProgressState, result: MockHistoryItem): ProgressState {
  return {
    ...state,
    mocks: [result, ...state.mocks].slice(0, 12),
    mockDraft: undefined,
  }
}

export function recordExamSit(state: ProgressState, sit: ExamSit): ProgressState {
  const skills: AttemptResult['skills'] = {}
  const questionResults: AttemptResult['questionResults'] = []
  for (const paper of sit.papers) {
    for (const [skill, score] of Object.entries(paper.result.skills)) {
      const bucket = skills[skill] ?? { marks: 0, total: 0 }
      bucket.marks += score.marks
      bucket.total += score.total
      skills[skill] = bucket
    }
    questionResults.push(...paper.result.questionResults)
  }
  const summary: MockHistoryItem = {
    mockId: sit.mockId,
    at: sit.at,
    marks: sit.marks,
    total: sit.total,
    percent: sit.percent,
    band: sit.band,
    durationSeconds: sit.durationSeconds,
    skills,
    questionResults,
  }
  return {
    ...state,
    mocks: [summary, ...state.mocks].slice(0, 12),
    examSits: [sit, ...state.examSits].slice(0, 12),
    examDraft: undefined,
    examInProgress: undefined,
    mockDraft: undefined,
  }
}

export function latestExamSit(state: ProgressState, mockId: string): ExamSit | undefined {
  return state.examSits.find((sit) => sit.mockId === mockId)
}
