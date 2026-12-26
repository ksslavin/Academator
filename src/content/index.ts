import { CHAPTERS, LESSONS } from './catalog'
import { chapter03 } from './chapters/ch03-factors'
import { chapter04 } from './chapters/ch04-fractions'
import { chapter05 } from './chapters/ch05-percentages'
import { chapter11 } from './chapters/ch11-linear-equations'
import { chapter17 } from './chapters/ch17-ratio'
import { EXAMS, getExam, listExams } from './exams'
import { groupMockA } from './mocks/group-a'
import type { LessonContent, MockPaper, Question } from '../lib/types'

const LIVE: Record<string, LessonContent> = {
  'c01-l03': chapter03,
  'c02-l01': chapter04,
  'c02-l03': chapter17,
  'c02-l04': chapter05,
  'c03-l03': chapter11,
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
