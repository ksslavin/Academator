import { Navigate, createFileRoute } from '@tanstack/react-router'
import { getLessonInChapter } from '../content/catalog'

export const Route = createFileRoute('/chapters/$slug/$lessonSlug/')({
  component: LessonIndex,
})

function LessonIndex() {
  const { slug, lessonSlug } = Route.useParams()
  const resolved = getLessonInChapter(slug, lessonSlug)
  if (!resolved) {
    return <Navigate to="/library" />
  }
  return (
    <Navigate
      to="/chapters/$slug/$lessonSlug/theory"
      params={{ slug: resolved.chapter.slug, lessonSlug: resolved.lesson.slug }}
    />
  )
}
