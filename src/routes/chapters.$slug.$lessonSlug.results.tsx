import { Link, createFileRoute } from '@tanstack/react-router'
import { getLessonInChapter } from '../content/catalog'
import { getLiveLesson } from '../content'
import { ResultsView } from '../components/ResultsView'
import { useProgress } from '../components/ProgressProvider'
import { Card } from '../components/ui'
import { visibleForTier } from '../lib/marking'
import { chapterProgress } from '../lib/progress'

export const Route = createFileRoute('/chapters/$slug/$lessonSlug/results')({
  component: ResultsPage,
})

function ResultsPage() {
  const { slug, lessonSlug } = Route.useParams()
  const resolved = getLessonInChapter(slug, lessonSlug)
  const live = resolved ? getLiveLesson(resolved.lesson.id) : undefined
  const { state } = useProgress()
  const last = resolved ? chapterProgress(state, resolved.lesson.id).tests[0] : undefined
  const questions = live ? visibleForTier(live.test.questions, state.tier) : []

  if (!resolved || !live) return null
  if (!last) {
    return (
      <Card>
        <p>No test submitted yet.</p>
        <Link
          to="/chapters/$slug/$lessonSlug/test"
          params={{ slug: resolved.chapter.slug, lessonSlug: resolved.lesson.slug }}
          className="mt-3 inline-flex min-h-11 text-sm font-semibold text-teal-800"
        >
          Go to the lesson test
        </Link>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <ResultsView
        title={`${resolved.lesson.title} test`}
        result={last}
        questions={questions}
        theorySlug={resolved.chapter.slug}
        lessonSlug={resolved.lesson.slug}
      />
      <Link
        to="/chapters/$slug/$lessonSlug/test"
        params={{ slug: resolved.chapter.slug, lessonSlug: resolved.lesson.slug }}
        className="inline-flex min-h-11 text-sm font-semibold text-teal-800"
      >
        Retake lesson test
      </Link>
    </div>
  )
}
