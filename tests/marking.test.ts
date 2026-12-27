import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { liveLessonsForChapter } from '../src/content/index.ts'
import { EXAMS } from '../src/content/exams/index.ts'
import { MOCKS } from '../src/content/index.ts'
import { markQuestion, markSpec } from '../src/lib/marking.ts'
import { flattenParts } from '../src/lib/types.ts'
import type { NumericSpec, Question } from '../src/lib/types.ts'
import { chapter04 } from '../src/content/chapters/ch04-fractions.ts'

const simplest: NumericSpec = {
  kind: 'numeric',
  answer: '3/4',
  simplestForm: true,
}

const equivalentOk: NumericSpec = {
  kind: 'numeric',
  answer: '3/4',
}

function numericQuestion(id: string, spec: NumericSpec): Question {
  return {
    id,
    prompt: 'test',
    tier: 'both',
    skill: 'test',
    marks: 1,
    spec,
    solution: [],
  }
}

describe('simplest-form fraction marking', () => {
  it('accepts the reduced fraction and harmless whitespace', () => {
    assert.equal(markSpec('3/4', simplest), true)
    assert.equal(markSpec('3 / 4', simplest), true)
    assert.equal(markSpec('  3/4  ', simplest), true)
  })

  it('rejects unsimplified equivalents, decimals, and negative denominators', () => {
    assert.equal(markSpec('6/8', simplest), false)
    assert.equal(markSpec('9/12', simplest), false)
    assert.equal(markSpec('0.75', simplest), false)
    assert.equal(markSpec('3/-4', { ...simplest, answer: '-3/4' }), false)
    assert.equal(markSpec('-3/4', { ...simplest, answer: '-3/4' }), true)
    assert.equal(markSpec('4/2', { kind: 'numeric', answer: '2', simplestForm: true }), false)
    assert.equal(markSpec('2', { kind: 'numeric', answer: '2', simplestForm: true }), true)
  })

  it('marks Fractions practice Q1 and Q5 from the live lesson', () => {
    const q1 = chapter04.practice.find((question) => question.id === 'f-p1')
    const q5 = chapter04.practice.find((question) => question.id === 'f-p5')
    assert.ok(q1?.spec && q1.spec.kind === 'numeric')
    assert.ok(q5?.spec && q5.spec.kind === 'numeric')
    assert.equal(markSpec('6/8', q1.spec), false)
    assert.equal(markSpec('3/4', q1.spec), true)
    assert.equal(markSpec('3 / 4', q1.spec), true)
    assert.equal(markSpec('26/40', q5.spec), false)
    assert.equal(markSpec('13/20', q5.spec), true)
    assert.equal(markSpec('13 / 20', q5.spec), true)
    assert.equal(markSpec('0.65', q5.spec), false)

    const q1Result = markQuestion(q1, { 'f-p1': '6/8' })
    assert.equal(q1Result.correct, false)
    assert.equal(markQuestion(q1, { 'f-p1': '3/4' }).correct, true)
    const q5Result = markQuestion(q5, { 'f-p5': '26/40' })
    assert.equal(q5Result.correct, false)
    assert.equal(markQuestion(q5, { 'f-p5': '13/20' }).correct, true)
  })
})

describe('probability fractions in simplest form', () => {
  it('rejects unsimplified probability answers from Chapter 17', () => {
    const lesson = liveLessonsForChapter(17).find((item) => item.meta.id === 'c17-l01')
    const question = lesson?.practice.find((item) => item.id === 'ssp-p2')
    assert.ok(question?.spec && question.spec.kind === 'numeric')
    assert.equal(question.spec.simplestForm, true)
    assert.equal(markSpec('4/10', question.spec), false)
    assert.equal(markSpec('2/5', question.spec), true)
    assert.equal(markSpec('2 / 5', question.spec), true)
    assert.equal(markQuestion(question, { 'ssp-p2': '4/10' }).correct, false)
    assert.equal(markQuestion(question, { 'ssp-p2': '2/5' }).correct, true)
  })
})

describe('mixed numbers in simplest form', () => {
  const mixed: NumericSpec = {
    kind: 'numeric',
    answer: '1 3/4',
    accepted: ['7/4'],
    simplestForm: true,
  }

  it('accepts simplified mixed and improper forms listed by the question', () => {
    assert.equal(markSpec('1 3/4', mixed), true)
    assert.equal(markSpec('1  3 / 4', mixed), true)
    assert.equal(markSpec('7/4', mixed), true)
  })

  it('rejects unsimplified or improper fractional parts', () => {
    assert.equal(markSpec('1 6/8', mixed), false)
    assert.equal(markSpec('1 5/4', mixed), false)
    assert.equal(markSpec('2 4/8', { kind: 'numeric', answer: '2 1/2', simplestForm: true }), false)
    assert.equal(markSpec('1.75', mixed), false)
  })
})

describe('questions that do not require simplest form', () => {
  it('still accepts equivalent unsimplified fractions and decimals', () => {
    assert.equal(markSpec('6/8', equivalentOk), true)
    assert.equal(markSpec('0.75', equivalentOk), true)
    assert.equal(markSpec('3/4', equivalentOk), true)
  })

  it('keeps Fractions practice Q6 accepting 3/6 for 1/2', () => {
    const q6 = chapter04.practice.find((question) => question.id === 'f-p6')
    assert.ok(q6?.spec && q6.spec.kind === 'numeric')
    assert.equal(q6.spec.simplestForm, undefined)
    assert.equal(markSpec('3/6', q6.spec), true)
    assert.equal(markSpec('1/2', q6.spec), true)
  })
})

describe('ratio simplest form', () => {
  const ratio: NumericSpec = {
    kind: 'numeric',
    answer: '3:4',
    simplestForm: true,
  }

  it('accepts the simplified ratio with optional spaces', () => {
    assert.equal(markSpec('3:4', ratio), true)
    assert.equal(markSpec('3 : 4', ratio), true)
  })

  it('rejects unsimplified equivalent ratios', () => {
    assert.equal(markSpec('6:8', ratio), false)
    assert.equal(markSpec('18:24', ratio), false)
  })
})

describe('content audit for simplest-form flags', () => {
  const phrase = /simplest form|lowest terms|fully simplified/i
  const simplifyNumeric = /simplify\s+(\$\\dfrac|\$?\d+\s*:)/i

  function collectSpecs() {
    const rows: Array<{ id: string; prompt: string; spec: NumericSpec }> = []
    for (let chapterId = 1; chapterId <= 18; chapterId += 1) {
      for (const lesson of liveLessonsForChapter(chapterId)) {
        for (const question of [...lesson.practice, ...lesson.test.questions]) {
          for (const part of flattenParts(question)) {
            if (part.spec.kind !== 'numeric') continue
            rows.push({
              id: part.id,
              prompt: `${question.prompt} ${part.prompt}`,
              spec: part.spec,
            })
          }
        }
      }
    }
    for (const mock of MOCKS) {
      for (const question of mock.questions) {
        for (const part of flattenParts(question)) {
          if (part.spec.kind !== 'numeric') continue
          rows.push({
            id: part.id,
            prompt: `${question.prompt} ${part.prompt}`,
            spec: part.spec,
          })
        }
      }
    }
    for (const exam of EXAMS) {
      for (const paper of exam.papers) {
        for (const question of paper.questions) {
          for (const part of flattenParts(question)) {
            if (part.spec.kind !== 'numeric') continue
            rows.push({
              id: part.id,
              prompt: `${question.prompt} ${part.prompt}`,
              spec: part.spec,
            })
          }
        }
      }
    }
    return rows
  }

  function isNumericSimplestTarget(answer: string): boolean {
    const text = answer.trim()
    return /^-?\d+$/.test(text) || /^-?\d+\s*\/\s*-?\d+$/.test(text) || /^-?\d+\s+\d+\s*\/\s*\d+$/.test(text) || text.includes(':')
  }

  it('sets simplestForm on every numeric question that asks for simplest form, lowest terms, or to simplify a fraction or ratio', () => {
    const missing = collectSpecs().filter((row) => {
      if (!isNumericSimplestTarget(row.spec.answer)) return false
      const asks = phrase.test(row.prompt) || simplifyNumeric.test(row.prompt)
      return asks && row.spec.simplestForm !== true
    })
    assert.deepEqual(
      missing.map((row) => row.id),
      [],
    )
  })

  it('does not treat a correct simplified answer as wrong', () => {
    const broken = collectSpecs().filter(
      (row) => row.spec.simplestForm && !markSpec(row.spec.answer, row.spec),
    )
    assert.deepEqual(
      broken.map((row) => `${row.id}:${row.spec.answer}`),
      [],
    )
  })
})

describe('column vector marking', () => {
  const vector: NumericSpec = {
    kind: 'numeric',
    answer: '(3, -2)',
    accepted: ['3,-2'],
  }

  it('accepts bracketed and comma-separated column vectors', () => {
    assert.equal(markSpec('(3, -2)', vector), true)
    assert.equal(markSpec('(3,-2)', vector), true)
    assert.equal(markSpec('3, -2', vector), true)
    assert.equal(markSpec('3,-2', vector), true)
  })

  it('rejects a swapped or incomplete vector', () => {
    assert.equal(markSpec('(-2, 3)', vector), false)
    assert.equal(markSpec('(3, 2)', vector), false)
    assert.equal(markSpec('3', vector), false)
  })
})

describe('markQuestion aggregation', () => {
  it('awards marks only when the simplest-form answer is reduced', () => {
    const question = numericQuestion('demo', simplest)
    assert.equal(markQuestion(question, { demo: '6/8' }).marksAwarded, 0)
    assert.equal(markQuestion(question, { demo: '3/4' }).marksAwarded, 1)
  })
})
