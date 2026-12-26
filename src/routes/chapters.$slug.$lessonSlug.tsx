import { Link, Outlet, createFileRoute, useRouterState } from '@tanstack/react-router'
import { getLessonInChapter, lessonVisibleForTier, visibleLessons } from '../content/catalog'
import { getLiveLesson } from '../content'
import { useProgress } from '../components/ProgressProvider'
import { Card, Pill, cn } from '../components/ui'
import { lessonBars } from '../lib/progress'

export const Route = createFileRoute('/chapters/$slug/$lessonSlug')({
  component: LessonLayout,
})

function LessonLayout() {
  const { slug, lessonSlug } = Route.useParams()
  const resolved = getLessonInChapter(slug, lessonSlug)
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const { state } = useProgress()

  if (!resolved) {
    return (
      <Card>
        <h2 className="font-serif text-xl">Lesson not found</h2>
        <Link
          to="/chapters/$slug"
          params={{ slug }}
          className="mt-3 inline-flex min-h-11 text-sm font-semibold text-teal-800"
        >
          Back to chapter
        </Link>
      </Card>
    )
  }

  const { chapter, lesson } = resolved
  const live = getLiveLesson(lesson.id)
  const bars = live ? lessonBars(state, lesson.id, live.practice) : null
  const visible = visibleLessons(chapter, state.tier)
  const visibleIndex = visible.findIndex((item) => item.id === lesson.id)
  const tabs = [
    {
      to: '/chapters/$slug/$lessonSlug/theory' as const,
      label: 'Theory',
      path: `/chapters/${chapter.slug}/${lesson.slug}/theory`,
    },
    {
      to: '/chapters/$slug/$lessonSlug/practice' as const,
      label: 'Practice',
      path: `/chapters/${chapter.slug}/${lesson.slug}/practice`,
    },
    {
      to: '/chapters/$slug/$lessonSlug/test' as const,
      label: 'Test',
      path: `/chapters/${chapter.slug}/${lesson.slug}/test`,
    },
  ]

  if (!lessonVisibleForTier(lesson, state.tier)) {
    return (
      <Card className="border-dashed">
        <h2 className="font-serif text-xl">Higher tier lesson</h2>
        <p className="mt-2 text-slate-700">Switch to Higher to open this lesson.</p>
        <Link
          to="/chapters/$slug"
          params={{ slug: chapter.slug }}
          className="mt-4 inline-flex min-h-11 text-sm font-semibold text-teal-800"
        >
          Back to chapter
        </Link>
      </Card>
    )
  }

  return (
    <div className="space-y-5">
      <div className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          Lesson {visibleIndex >= 0 ? visibleIndex + 1 : lesson.number} of {visible.length}
        </p>
        <h2 className="font-serif text-2xl text-slate-900">{lesson.title}</h2>
        <p className="text-slate-700">{lesson.blurb}</p>
        <div className="flex flex-wrap gap-2">
          {lesson.live ? <Pill tone="live">Live</Pill> : <Pill tone="lock">Coming soon</Pill>}
          {lesson.tier === 'H' ? <Pill tone="h">Higher</Pill> : null}
          {lesson.skills.slice(0, 3).map((skill) => (
            <Pill key={skill}>{skill}</Pill>
          ))}
        </div>
        <Link
          to="/chapters/$slug"
          params={{ slug: chapter.slug }}
          className="inline-flex min-h-11 text-sm font-semibold text-teal-800"
        >
          All lessons in this chapter
        </Link>
      </div>

      {lesson.live ? (
        <>
          <div className="flex gap-2 overflow-x-auto">
            {tabs.map((tab) => (
              <Link
                key={tab.path}
                to={tab.to}
                params={{ slug: chapter.slug, lessonSlug: lesson.slug }}
                className={cn(
                  'min-h-12 shrink-0 rounded-xl px-4 text-sm font-semibold',
                  pathname === tab.path || (tab.label === 'Test' && pathname.endsWith('/results'))
                    ? 'bg-teal-800 text-white'
                    : 'bg-white text-slate-700',
                )}
              >
                {tab.label}
                {bars && tab.label === 'Theory' && bars.theory ? ' · done' : ''}
              </Link>
            ))}
          </div>
          <Outlet />
        </>
      ) : (
        <Card className="border-dashed">
          <h2 className="font-serif text-xl">Coming in a later wave</h2>
          <p className="mt-2 text-slate-700">
            The title is here so the 18-chapter, 80-lesson map is complete. Theory, practice and the
            lesson test will be added without changing the surrounding app.
          </p>
          <Link
            to="/chapters/$slug"
            params={{ slug: chapter.slug }}
            className="mt-4 inline-flex min-h-11 text-sm font-semibold text-teal-800"
          >
            Return to chapter
          </Link>
        </Card>
      )}
    </div>
  )
}
