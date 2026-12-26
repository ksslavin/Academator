import { Link, createFileRoute, useRouter } from '@tanstack/react-router'
import {
  PARTS,
  CHAPTERS,
  chapterVisibleForTier,
  firstLiveLesson,
  getChapter,
  getLesson,
} from '../content/catalog'
import { getLiveLesson, livePracticeById } from '../content'
import { useProgress } from '../components/ProgressProvider'
import { Bar, Card, Pill, PrimaryButton } from '../components/ui'
import { chapterBars, lessonBars, nextRecommendedTest, weakLessons } from '../lib/progress'

export const Route = createFileRoute('/')({ component: Home })

function Home() {
  const { state } = useProgress()
  const router = useRouter()
  const practiceById = livePracticeById()
  const lastChapter = state.lastChapterId ? getChapter(state.lastChapterId) : undefined
  const lastLesson = state.lastLessonId ? getLesson(state.lastLessonId) : undefined
  const lastLive = lastLesson?.live ? getLiveLesson(lastLesson.id) : undefined
  const lastChapterLive = lastChapter?.live
    ? chapterBars(state, lastChapter.id, practiceById)
    : null
  const lastLessonBars = lastLive
    ? lessonBars(state, lastLive.meta.id, lastLive.practice)
    : lastChapterLive
  const weak = weakLessons(state, practiceById)
  const nextTest = nextRecommendedTest(state)
  const continueHref = lastLesson
    ? state.lastPath && state.lastPath.includes(`/${lastLesson.slug}`)
      ? state.lastPath
      : lastLesson.live && lastChapter
        ? `/chapters/${lastChapter.slug}/${lastLesson.slug}/theory`
        : lastChapter
          ? `/chapters/${lastChapter.slug}`
          : '/library'
    : lastChapter
      ? `/chapters/${lastChapter.slug}`
      : '/library'
  const startChapter = getChapter(2)
  const startLesson = startChapter ? firstLiveLesson(startChapter, state.tier) : undefined

  return (
    <div className="space-y-6">
      <header className="space-y-2">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-teal-800">
          Practice Book
        </p>
        <h1 className="font-serif text-4xl leading-tight text-slate-900">GCSE Maths</h1>
        <p className="max-w-2xl text-slate-700">
          England GCSE Maths 9–1 shared content (AQA, Edexcel and OCR). Four parts, 18 chapters and
          80 lessons. Open a lesson for theory, worked examples, practice and a timed test. Progress
          stays on this device.
        </p>
        <div className="flex flex-wrap gap-2 pt-1">
          <Pill tone={state.tier === 'H' ? 'h' : 'f'}>
            {state.tier === 'H' ? 'Higher tier' : 'Foundation tier'}
          </Pill>
          <Pill>Chapters 1–5, 8 and 9 live</Pill>
        </div>
      </header>

      <div className="grid gap-4 md:grid-cols-2">
        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Continue</p>
          {lastChapter ? (
            <>
              <h2 className="mt-1 font-serif text-2xl">
                Chapter {lastChapter.id}: {lastChapter.title}
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                {lastLesson ? lastLesson.title : lastChapter.blurb}
              </p>
              {lastLessonBars && lastChapter.live ? (
                <div className="mt-4 space-y-2">
                  <Bar label="Theory" value={lastLessonBars.theory} />
                  <Bar label="Practice" value={lastLessonBars.practice} />
                  <Bar label="Test" value={lastLessonBars.test} />
                </div>
              ) : (
                <p className="mt-3 text-sm text-slate-600">This chapter is listed but not live yet.</p>
              )}
              <div className="mt-4">
                <PrimaryButton onClick={() => router.history.push(continueHref)}>
                  Continue last chapter
                </PrimaryButton>
              </div>
            </>
          ) : (
            <>
              <h2 className="mt-1 font-serif text-2xl">Start with Fractions</h2>
              <p className="mt-1 text-sm text-slate-600">
                Chapters 1–5, 8 and 9 are fully live. Work theory, then practice, then the lesson test.
              </p>
              {startChapter && startLesson ? (
                <Link
                  to="/chapters/$slug/$lessonSlug/theory"
                  params={{ slug: startChapter.slug, lessonSlug: startLesson.slug }}
                  className="mt-4 inline-flex"
                >
                  <PrimaryButton>Open Fractions</PrimaryButton>
                </Link>
              ) : null}
            </>
          )}
        </Card>

        <Card>
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
            Next recommended test
          </p>
          {nextTest && 'mock' in nextTest ? (
            <>
              <h2 className="mt-1 font-serif text-2xl">{nextTest.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{nextTest.reason}</p>
              <Link to="/mocks/$mockId" params={{ mockId: nextTest.mock }} className="mt-4 inline-flex">
                <PrimaryButton>Sit {nextTest.title}</PrimaryButton>
              </Link>
            </>
          ) : nextTest ? (
            <>
              <h2 className="mt-1 font-serif text-2xl">{nextTest.title}</h2>
              <p className="mt-1 text-sm text-slate-600">{nextTest.reason}</p>
              <Link
                to="/chapters/$slug/$lessonSlug/test"
                params={{
                  slug: getChapter(nextTest.chapterId)!.slug,
                  lessonSlug: getLesson(nextTest.lessonId)!.slug,
                }}
                className="mt-4 inline-flex"
              >
                <PrimaryButton>Open lesson test</PrimaryButton>
              </Link>
            </>
          ) : (
            <p className="mt-2 text-sm text-slate-600">Open the library to begin a live lesson.</p>
          )}
        </Card>
      </div>

      <Card>
        <h2 className="font-serif text-2xl">Revise these next</h2>
        {weak.length === 0 ? (
          <p className="mt-2 text-sm text-slate-600">
            Complete some practice or a test and this list will show lessons scoring under 70%.
          </p>
        ) : (
          <ul className="mt-3 space-y-2">
            {weak.map((item) => {
              const chapter = getChapter(item.chapterId)!
              const lesson = getLesson(item.id)!
              return (
                <li key={item.id} className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 px-3 py-3">
                  <div>
                    <p className="font-medium">
                      Ch {chapter.id} · {lesson.title}
                    </p>
                    <p className="text-sm text-slate-600">Combined score {item.score}%</p>
                  </div>
                  <Link
                    to="/chapters/$slug/$lessonSlug/theory"
                    params={{ slug: chapter.slug, lessonSlug: lesson.slug }}
                    className="min-h-11 text-sm font-semibold text-teal-800"
                  >
                    Review
                  </Link>
                </li>
              )
            })}
          </ul>
        )}
      </Card>

      <Card>
        <h2 className="font-serif text-2xl">Four parts</h2>
        <div className="mt-3 grid gap-3 sm:grid-cols-2">
          {PARTS.map((part) => {
            const chapters = CHAPTERS.filter(
              (chapter) => chapter.partId === part.id && chapterVisibleForTier(chapter, state.tier),
            )
            const live = chapters.filter((chapter) => chapter.live).length
            return (
              <Link
                key={part.id}
                to="/library"
                hash={`part-${part.id}`}
                className="rounded-xl border border-stone-200 px-4 py-3 hover:bg-stone-50"
              >
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                  {part.strand}
                </p>
                <p className="font-serif text-xl">{part.title}</p>
                <p className="text-sm text-slate-600">
                  {part.chapterRange}
                  {live ? ` · ${live} live` : ' · coming later'}
                </p>
              </Link>
            )
          })}
        </div>
      </Card>
    </div>
  )
}
