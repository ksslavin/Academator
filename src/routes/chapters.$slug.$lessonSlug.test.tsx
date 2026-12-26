import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { useCallback, useEffect } from 'react'
import { getLessonInChapter } from '../content/catalog'
import { getLiveLesson } from '../content'
import { PaperQuestion } from '../components/QuestionForm'
import { Timer } from '../components/Timer'
import { useProgress } from '../components/ProgressProvider'
import { Card, PrimaryButton, SecondaryButton } from '../components/ui'
import { buildAttempt, paperTotal } from '../lib/grades'
import { visibleForTier } from '../lib/marking'
import { chapterProgress, recordTest, upsertChapter } from '../lib/progress'

export const Route = createFileRoute('/chapters/$slug/$lessonSlug/test')({
  component: TestPage,
})

function TestPage() {
  const { slug, lessonSlug } = Route.useParams()
  const resolved = getLessonInChapter(slug, lessonSlug)
  const live = resolved ? getLiveLesson(resolved.lesson.id) : undefined
  const { state, update } = useProgress()
  const navigate = useNavigate()
  const questions = live ? visibleForTier(live.test.questions, state.tier) : []
  const progress = resolved ? chapterProgress(state, resolved.lesson.id) : undefined
  const draft = progress?.testDraft

  useEffect(() => {
    if (!resolved) return
    const lastPath = `/chapters/${resolved.chapter.slug}/${resolved.lesson.slug}/test`
    update((current) => {
      if (current.lastLessonId === resolved.lesson.id && current.lastPath === lastPath) return current
      return { ...upsertChapter(current, resolved.lesson.id, {}), lastPath }
    })
  }, [resolved, update])

  const submit = useCallback(() => {
    if (!resolved || !live || !draft) return
    const result = buildAttempt({
      questions,
      answers: draft.answers,
      startedAt: draft.startedAt,
    })
    update((current) => recordTest(current, resolved.lesson.id, result))
    void navigate({
      to: '/chapters/$slug/$lessonSlug/results',
      params: { slug: resolved.chapter.slug, lessonSlug: resolved.lesson.slug },
    })
  }, [draft, live, navigate, questions, resolved, update])

  if (!resolved || !live) return null

  const total = paperTotal(live.test.questions, state.tier)

  if (!draft) {
    const last = progress?.tests[0]
    return (
      <Card className="space-y-4">
        <h2 className="font-serif text-2xl">Lesson test</h2>
        <p className="text-slate-700">
          Timed {live.test.durationMinutes} minutes · {total} marks on{' '}
          {state.tier === 'H' ? 'Higher' : 'Foundation'}. Solutions stay hidden until you submit.
        </p>
        {last ? (
          <p className="text-sm text-slate-600">
            Last result {last.marks}/{last.total} ({last.percent}%, band {last.band}).
          </p>
        ) : null}
        <div className="flex flex-wrap gap-2">
          <PrimaryButton
            onClick={() => {
              const startedAt = Date.now()
              update((current) =>
                upsertChapter(current, resolved.lesson.id, {
                  testDraft: {
                    startedAt,
                    endsAt: startedAt + live.test.durationMinutes * 60 * 1000,
                    answers: {},
                  },
                }),
              )
            }}
          >
            Start timed test
          </PrimaryButton>
          {last ? (
            <Link
              to="/chapters/$slug/$lessonSlug/results"
              params={{ slug: resolved.chapter.slug, lessonSlug: resolved.lesson.slug }}
            >
              <SecondaryButton>View last results</SecondaryButton>
            </Link>
          ) : null}
        </div>
      </Card>
    )
  }

  return (
    <div className="space-y-4">
      <div className="sticky top-[4.25rem] z-20 flex items-center justify-between gap-3 rounded-2xl border border-stone-200 bg-[rgba(246,241,232,0.95)] px-4 py-3">
        <div>
          <p className="text-sm font-semibold">Lesson test</p>
          <p className="text-xs text-slate-600">{total} marks · mark on submit</p>
        </div>
        <div className="flex items-center gap-2">
          <Timer endsAt={draft.endsAt} onExpire={submit} />
          <PrimaryButton onClick={submit}>Submit</PrimaryButton>
        </div>
      </div>
      {questions.map((question, index) => (
        <PaperQuestion
          key={question.id}
          question={question}
          index={index}
          total={questions.length}
          answers={draft.answers}
          onChange={(partId, value) =>
            update((current) => {
              const existing = chapterProgress(current, resolved.lesson.id).testDraft
              if (!existing) return current
              return upsertChapter(current, resolved.lesson.id, {
                testDraft: {
                  ...existing,
                  answers: { ...existing.answers, [partId]: value },
                },
              })
            })
          }
        />
      ))}
      <PrimaryButton className="w-full" onClick={submit}>
        Submit test
      </PrimaryButton>
    </div>
  )
}
