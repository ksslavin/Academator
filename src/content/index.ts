import { CHAPTERS, LESSONS } from './catalog'
import { lessonC01L01 } from './chapters/c01-l01-integers'
import { lessonC01L02 } from './chapters/c01-l02-rounding'
import { chapter03 } from './chapters/ch03-factors'
import { lessonC01L04 } from './chapters/c01-l04-indices'
import { lessonC01L05 } from './chapters/c01-l05-standard-form'
import { chapter04 } from './chapters/ch04-fractions'
import { lessonC02L02 } from './chapters/c02-l02-decimals'
import { chapter17 } from './chapters/ch17-ratio'
import { chapter05 } from './chapters/ch05-percentages'
import { lessonC02L05 } from './chapters/c02-l05-proportion'
import { lessonC03L01 } from './chapters/c03-l01-notation'
import { lessonC03L02 } from './chapters/c03-l02-expanding'
import { chapter11 } from './chapters/ch11-linear-equations'
import { lessonC03L04 } from './chapters/c03-l04-formulae'
import { lessonC03L05 } from './chapters/c03-l05-sequences'
import { lessonC04L01 } from './chapters/c04-l01-rearranging'
import { lessonC04L02 } from './chapters/c04-l02-algebraic-fractions'
import { lessonC04L03 } from './chapters/c04-l03-surds'
import { lessonC04L04 } from './chapters/c04-l04-functions'
import { lessonC05L01 } from './chapters/c05-l01-linear-graphs'
import { lessonC05L02 } from './chapters/c05-l02-line-segments'
import { lessonC05L03 } from './chapters/c05-l03-real-life-graphs'
import { lessonC05L04 } from './chapters/c05-l04-quadratic-graphs'
import { lessonC05L05 } from './chapters/c05-l05-cubic-reciprocal'
import { lessonC06L01 } from './chapters/c06-l01-quadratics'
import { lessonC06L02 } from './chapters/c06-l02-simultaneous'
import { lessonC06L03 } from './chapters/c06-l03-quadratic-simultaneous'
import { lessonC06L04 } from './chapters/c06-l04-inequalities'
import { lessonC07L01 } from './chapters/c07-l01-angles'
import { lessonC07L02 } from './chapters/c07-l02-polygons-bearings'
import { lessonC07L03 } from './chapters/c07-l03-pythagoras'
import { lessonC07L04 } from './chapters/c07-l04-trigonometry'
import { lessonC07L05 } from './chapters/c07-l05-exact-trig-3d'
import { lessonC08L01 } from './chapters/c08-l01-perimeter-area-circles'
import { lessonC08L02 } from './chapters/c08-l02-surface-area'
import { lessonC08L03 } from './chapters/c08-l03-volume'
import { lessonC08L04 } from './chapters/c08-l04-cones-spheres-pyramids'
import { lessonC08L05 } from './chapters/c08-l05-bounds'
import { lessonC09L01 } from './chapters/c09-l01-transformations'
import { lessonC09L02 } from './chapters/c09-l02-enlargements'
import { lessonC09L03 } from './chapters/c09-l03-constructions'
import { lessonC09L04 } from './chapters/c09-l04-loci-scale'
import { lessonC10L01 } from './chapters/c10-l01-congruence'
import { lessonC10L02 } from './chapters/c10-l02-similar-shapes'
import { lessonC10L03 } from './chapters/c10-l03-area-volume-scale'
import { lessonC10L04 } from './chapters/c10-l04-geometric-proof'
import { lessonC11L01 } from './chapters/c11-l01-sine-rule'
import { lessonC11L02 } from './chapters/c11-l02-cosine-rule'
import { lessonC11L03 } from './chapters/c11-l03-triangle-area'
import { lessonC11L04 } from './chapters/c11-l04-trig-graphs'
import { lessonC12L01 } from './chapters/c12-l01-centre-semicircle-segment'
import { lessonC12L02 } from './chapters/c12-l02-cyclic-tangents'
import { lessonC12L03 } from './chapters/c12-l03-alternate-segment'
import { lessonC12L04 } from './chapters/c12-l04-circle-proofs-equation'
import { lessonC13L01 } from './chapters/c13-l01-graphical-solutions'
import { lessonC13L02 } from './chapters/c13-l02-quadratic-turning-points'
import { lessonC13L03 } from './chapters/c13-l03-graph-transformations'
import { lessonC13L04 } from './chapters/c13-l04-velocity-time'
import { lessonC13L05 } from './chapters/c13-l05-iteration'
import { lessonC14L01 } from './chapters/c14-l01-direct-proportion-graphs'
import { lessonC14L02 } from './chapters/c14-l02-inverse-proportion-graphs'
import { lessonC14L03 } from './chapters/c14-l03-exponential'
import { lessonC14L04 } from './chapters/c14-l04-rates-of-change'
import { lessonC15L01 } from './chapters/c15-l01-column-vectors'
import { lessonC15L02 } from './chapters/c15-l02-vector-geometry'
import { lessonC15L03 } from './chapters/c15-l03-parallel-collinear'
import { lessonC15L04 } from './chapters/c15-l04-vector-proof'
import { lessonC16L01 } from './chapters/c16-l01-averages-range'
import { lessonC16L02 } from './chapters/c16-l02-charts'
import { lessonC16L03 } from './chapters/c16-l03-scatter-correlation'
import { lessonC16L04 } from './chapters/c16-l04-time-series-sampling'
import { lessonC17L01 } from './chapters/c17-l01-single-event-probability'
import { lessonC17L02 } from './chapters/c17-l02-relative-frequency'
import { lessonC17L03 } from './chapters/c17-l03-tree-diagrams'
import { lessonC17L04 } from './chapters/c17-l04-venn-diagrams'
import { lessonC17L05 } from './chapters/c17-l05-two-way-tables'
import { lessonC18L01 } from './chapters/c18-l01-cumulative-frequency'
import { lessonC18L02 } from './chapters/c18-l02-box-plots'
import { lessonC18L03 } from './chapters/c18-l03-histograms'
import { lessonC18L04 } from './chapters/c18-l04-stratified-capture'
import { EXAMS, getExam, listExams } from './exams'
import { groupMockA } from './mocks/group-a'
import type { LessonContent, MockPaper, Question } from '../lib/types'

const LIVE: Record<string, LessonContent> = {
  'c01-l01': lessonC01L01,
  'c01-l02': lessonC01L02,
  'c01-l03': chapter03,
  'c01-l04': lessonC01L04,
  'c01-l05': lessonC01L05,
  'c02-l01': chapter04,
  'c02-l02': lessonC02L02,
  'c02-l03': chapter17,
  'c02-l04': chapter05,
  'c02-l05': lessonC02L05,
  'c03-l01': lessonC03L01,
  'c03-l02': lessonC03L02,
  'c03-l03': chapter11,
  'c03-l04': lessonC03L04,
  'c03-l05': lessonC03L05,
  'c04-l01': lessonC04L01,
  'c04-l02': lessonC04L02,
  'c04-l03': lessonC04L03,
  'c04-l04': lessonC04L04,
  'c05-l01': lessonC05L01,
  'c05-l02': lessonC05L02,
  'c05-l03': lessonC05L03,
  'c05-l04': lessonC05L04,
  'c05-l05': lessonC05L05,
  'c06-l01': lessonC06L01,
  'c06-l02': lessonC06L02,
  'c06-l03': lessonC06L03,
  'c06-l04': lessonC06L04,
  'c07-l01': lessonC07L01,
  'c07-l02': lessonC07L02,
  'c07-l03': lessonC07L03,
  'c07-l04': lessonC07L04,
  'c07-l05': lessonC07L05,
  'c08-l01': lessonC08L01,
  'c08-l02': lessonC08L02,
  'c08-l03': lessonC08L03,
  'c08-l04': lessonC08L04,
  'c08-l05': lessonC08L05,
  'c09-l01': lessonC09L01,
  'c09-l02': lessonC09L02,
  'c09-l03': lessonC09L03,
  'c09-l04': lessonC09L04,
  'c10-l01': lessonC10L01,
  'c10-l02': lessonC10L02,
  'c10-l03': lessonC10L03,
  'c10-l04': lessonC10L04,
  'c11-l01': lessonC11L01,
  'c11-l02': lessonC11L02,
  'c11-l03': lessonC11L03,
  'c11-l04': lessonC11L04,
  'c12-l01': lessonC12L01,
  'c12-l02': lessonC12L02,
  'c12-l03': lessonC12L03,
  'c12-l04': lessonC12L04,
  'c13-l01': lessonC13L01,
  'c13-l02': lessonC13L02,
  'c13-l03': lessonC13L03,
  'c13-l04': lessonC13L04,
  'c13-l05': lessonC13L05,
  'c14-l01': lessonC14L01,
  'c14-l02': lessonC14L02,
  'c14-l03': lessonC14L03,
  'c14-l04': lessonC14L04,
  'c15-l01': lessonC15L01,
  'c15-l02': lessonC15L02,
  'c15-l03': lessonC15L03,
  'c15-l04': lessonC15L04,
  'c16-l01': lessonC16L01,
  'c16-l02': lessonC16L02,
  'c16-l03': lessonC16L03,
  'c16-l04': lessonC16L04,
  'c17-l01': lessonC17L01,
  'c17-l02': lessonC17L02,
  'c17-l03': lessonC17L03,
  'c17-l04': lessonC17L04,
  'c17-l05': lessonC17L05,
  'c18-l01': lessonC18L01,
  'c18-l02': lessonC18L02,
  'c18-l03': lessonC18L03,
  'c18-l04': lessonC18L04,
}

export function getLiveLesson(id: string): LessonContent | undefined {
  return LIVE[id]
}

export function getLiveChapter(chapterId: number): LessonContent | undefined {
  const chapterLessons = LESSONS.filter((lesson) => lesson.chapterId === chapterId && lesson.live)
  const first = chapterLessons[0]
  return first ? LIVE[first.id] : undefined
}

export function liveLessonsForChapter(chapterId: number): LessonContent[] {
  return LESSONS.filter((lesson) => lesson.chapterId === chapterId && lesson.live)
    .map((lesson) => LIVE[lesson.id])
    .filter((lesson): lesson is LessonContent => Boolean(lesson))
}

export function livePracticeById(): Record<string, Question[]> {
  return Object.fromEntries(Object.entries(LIVE).map(([id, lesson]) => [id, lesson.practice]))
}

export const MOCKS: MockPaper[] = [groupMockA]

export function getMock(id: string): MockPaper | undefined {
  return MOCKS.find((mock) => mock.id === id)
}

export { EXAMS, getExam, listExams, CHAPTERS, LESSONS }
