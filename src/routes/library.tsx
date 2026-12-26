import { Link, createFileRoute } from '@tanstack/react-router'
import {
  CHAPTERS,
  PARTS,
  chapterVisibleForTier,
  visibleLessons,
  chapterBlurbForTier,
} from '../content/catalog'
import { getLiveLesson, livePracticeById } from '../content'
import { useProgress } from '../components/ProgressProvider'
import { Bar, Card, Pill } from '../components/ui'
import { chapterBars, lessonBars } from '../lib/progress'

export const Route = createFileRoute('/library')({ component: Library })

function Library() {
  const { state } = useProgress()
  const practiceById = livePracticeById()
  const visible = CHAPTERS.filter((chapter) => chapterVisibleForTier(chapter, state.tier))

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-serif text-4xl">Library</h1>
        <p className="mt-2 max-w-2xl text-slate-700">
          {visible.length} chapters across four parts
          {state.tier === 'H' ? ', with 80 lessons' : ''}. Wave 1 is fully playable: Factors,
          Fractions, Ratio, Percentages, and Linear equations. Other titles are listed so you can see
          the map.
        </p>
        <p className="mt-2 text-sm text-slate-600">
          Showing {state.tier === 'H' ? 'Higher' : 'Foundation'} lessons.
          {state.tier === 'F'
            ? ' Switch to Higher to reveal Higher-only chapters and lessons.'
            : ' Higher-only chapters 11 and 12 are included.'}
        </p>
      </header>

      {PARTS.map((part) => {
        const chapters = CHAPTERS.filter(
          (chapter) => chapter.partId === part.id && chapterVisibleForTier(chapter, state.tier),
        )
        return (
          <Card key={part.id} className="scroll-mt-24">
            <div id={`part-${part.id}`} className="scroll-mt-24">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                {part.strand} · {part.chapterRange}
              </p>
              <h2 className="font-serif text-2xl">{part.title}</h2>
            </div>
            <ul className="mt-4 space-y-3">
              {chapters.map((chapter) => {
                const bars = chapter.live ? chapterBars(state, chapter.id, practiceById) : null
                const lessons = visibleLessons(chapter, state.tier)
                const liveCount = lessons.filter((lesson) => lesson.live).length
                return (
                  <li key={chapter.id}>
                    <Link
                      to="/chapters/$slug"
                      params={{ slug: chapter.slug }}
                      className={`block rounded-xl px-4 py-4 hover:bg-stone-50 ${
                        chapter.live
                          ? 'border border-stone-200'
                          : 'border border-dashed border-stone-300 bg-stone-50'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <p className="font-semibold text-slate-900">
                              {chapter.id}. {chapter.title}
                            </p>
                            <p className="text-sm text-slate-600">{chapterBlurbForTier(chapter, state.tier)}</p>
                            <p className="mt-1 text-xs text-slate-500">
                              {lessons.length} lesson{lessons.length === 1 ? '' : 's'}
                              {liveCount ? ` · ${liveCount} live` : ''}
                            </p>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {chapter.higherOnly ? <Pill tone="h">Higher</Pill> : null}
                            {chapter.live ? (
                              <Pill tone="live">Live</Pill>
                            ) : (
                              <Pill tone="lock">Coming soon</Pill>
                            )}
                          </div>
                        </div>
                        {bars ? (
                          <div className="grid gap-2 sm:grid-cols-3">
                            <Bar label="Theory" value={bars.theory} />
                            <Bar label="Practice" value={bars.practice} />
                            <Bar label="Test" value={bars.test} />
                          </div>
                        ) : (
                          <p className="text-sm text-stone-500">
                            Locked for later waves — title shown for the full map.
                          </p>
                        )}
                        <ul className="space-y-1 text-sm text-slate-600">
                          {lessons.map((lesson) => {
                            const live = getLiveLesson(lesson.id)
                            const lessonScore = live
                              ? lessonBars(state, lesson.id, practiceById[lesson.id] ?? [])
                              : null
                            return (
                              <li key={lesson.id} className="flex flex-wrap items-center gap-2">
                                <span>
                                  {lesson.number}. {lesson.title}
                                </span>
                                {lesson.tier === 'H' ? <Pill tone="h">H</Pill> : null}
                                {lesson.live ? (
                                  <Pill tone="live">Live</Pill>
                                ) : (
                                  <Pill tone="lock">Soon</Pill>
                                )}
                                {lessonScore ? (
                                  <span className="text-xs text-slate-500">
                                    {Math.round(
                                      lessonScore.theory * 0.2 +
                                        lessonScore.practice * 0.4 +
                                        lessonScore.test * 0.4,
                                    )}
                                    %
                                  </span>
                                ) : null}
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </Card>
        )
      })}
    </div>
  )
}
