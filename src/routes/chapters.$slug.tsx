import { Link, Outlet, createFileRoute } from '@tanstack/react-router'
import {
  chapterBlurbForTier,
  chapterVisibleForTier,
  getChapter,
  getPart,
  visibleLessons,
} from '../content/catalog'
import { useProgress } from '../components/ProgressProvider'
import { Card, Pill } from '../components/ui'

export const Route = createFileRoute('/chapters/$slug')({
  component: ChapterLayout,
})

function ChapterLayout() {
  const { slug } = Route.useParams()
  const chapter = getChapter(slug)
  const { state } = useProgress()

  if (!chapter) {
    return (
      <Card>
        <h1 className="font-serif text-2xl">Chapter not found</h1>
        <Link to="/library" className="mt-3 inline-flex min-h-11 text-sm font-semibold text-teal-800">
          Back to library
        </Link>
      </Card>
    )
  }

  const part = getPart(chapter.partId)
  const visible = chapterVisibleForTier(chapter, state.tier)
  const liveLessonTitles = visibleLessons(chapter, state.tier)
    .filter((lesson) => lesson.live)
    .map((lesson) => lesson.title)

  return (
    <div className="space-y-5">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {part.strand} · Chapter {chapter.id}
        </p>
        <h1 className="font-serif text-3xl text-slate-900">{chapter.title}</h1>
        <p className="text-slate-700">{chapterBlurbForTier(chapter, state.tier)}</p>
        <div className="flex flex-wrap gap-2">
          {chapter.live ? <Pill tone="live">Live lessons</Pill> : <Pill tone="lock">Coming soon</Pill>}
          {chapter.higherOnly ? <Pill tone="h">Higher only</Pill> : null}
          {(liveLessonTitles.length > 0 ? liveLessonTitles : chapter.skills.slice(0, 3)).map((label) => (
            <Pill key={label}>{label}</Pill>
          ))}
        </div>
      </header>

      {!visible ? (
        <Card className="border-dashed">
          <h2 className="font-serif text-xl">Higher tier chapter</h2>
          <p className="mt-2 text-slate-700">
            Switch to Higher to open this chapter. Foundation keeps Higher-only chapters hidden from
            the study path.
          </p>
          <Link to="/library" className="mt-4 inline-flex min-h-11 text-sm font-semibold text-teal-800">
            Return to library
          </Link>
        </Card>
      ) : (
        <Outlet />
      )}
    </div>
  )
}
