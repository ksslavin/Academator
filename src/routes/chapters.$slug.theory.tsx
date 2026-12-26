import { Navigate, createFileRoute } from '@tanstack/react-router'
import { firstLiveLesson, getChapter } from '../content/catalog'
import { useProgress } from '../components/ProgressProvider'

export const Route = createFileRoute('/chapters/$slug/theory')({
  component: LegacyTheoryRedirect,
})

function LegacyTheoryRedirect() {
  const { slug } = Route.useParams()
  const chapter = getChapter(slug)
  const { state } = useProgress()
  if (!chapter) return <Navigate to="/library" />
  const lesson = firstLiveLesson(chapter, state.tier)
  if (!lesson) return <Navigate to="/chapters/$slug" params={{ slug: chapter.slug }} />
  return (
    <Navigate
      to="/chapters/$slug/$lessonSlug/theory"
      params={{ slug: chapter.slug, lessonSlug: lesson.slug }}
    />
  )
}
