import { Link, createFileRoute } from '@tanstack/react-router'
import {
  chapterVisibleForTier,
  getChapter,
  visibleLessons,
} from '../content/catalog'
import { getLiveLesson, livePracticeById } from '../content'
import { useProgress } from '../components/ProgressProvider'
import { Bar, Card, Pill } from '../components/ui'
import { lessonBars } from '../lib/progress'

export const Route = createFileRoute('/chapters/$slug/')({
  component: ChapterIndex,
})

function ChapterIndex() {
  const { slug } = Route.useParams()
  const chapter = getChapter(slug)
  const { state } = useProgress()
  const practiceById = livePracticeById()

  if (!chapter || !chapterVisibleForTier(chapter, state.tier)) {
    return null
  }

  const lessons = visibleLessons(chapter, state.tier)

  return (
    <div className="space-y-4">
      <Card>
        <h2 className="font-serif text-xl">Lessons</h2>
        <p className="mt-1 text-sm text-slate-600">
          Open a live lesson for theory, practice and a timed test. Other lessons stay listed so the
          chapter map is complete.
        </p>
        <ul className="mt-4 space-y-3">
          {lessons.map((lesson) => {
            const live = getLiveLesson(lesson.id)
            const bars = live ? lessonBars(state, lesson.id, practiceById[lesson.id] ?? []) : null
            const body = (
              <div className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-slate-900">
                      {lesson.number}. {lesson.title}
                    </p>
                    <p className="text-sm text-slate-600">{lesson.blurb}</p>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {lesson.tier === 'H' ? <Pill tone="h">Higher</Pill> : null}
                    {lesson.live ? <Pill tone="live">Live</Pill> : <Pill tone="lock">Coming soon</Pill>}
                  </div>
                </div>
                {bars ? (
                  <div className="grid gap-2 sm:grid-cols-3">
                    <Bar label="Theory" value={bars.theory} />
                    <Bar label="Practice" value={bars.practice} />
                    <Bar label="Test" value={bars.test} />
                  </div>
                ) : (
                  <p className="text-sm text-stone-500">Locked for later waves.</p>
                )}
              </div>
            )
            return (
              <li key={lesson.id}>
                {lesson.live ? (
                  <Link
                    to="/chapters/$slug/$lessonSlug/theory"
                    params={{ slug: chapter.slug, lessonSlug: lesson.slug }}
                    className="block rounded-xl border border-stone-200 px-4 py-4 hover:bg-stone-50"
                  >
                    {body}
                  </Link>
                ) : (
                  <div className="rounded-xl border border-dashed border-stone-300 bg-stone-50 px-4 py-4">
                    {body}
                  </div>
                )}
              </li>
            )
          })}
        </ul>
      </Card>
    </div>
  )
}
