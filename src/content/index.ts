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
