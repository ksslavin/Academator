import type { AnswerSpec, MarkedPart, Question } from './types'
import { flattenParts } from './types'

function gcd(a: number, b: number): number {
  let x = Math.abs(a)
  let y = Math.abs(b)
  while (y) {
    const t = y
    y = x % y
    x = t
  }
  return x || 1
}

type ParsedFraction = {
  num: number
  den: number
  mixed: boolean
  whole: number
  fracNum: number
  fracDen: number
}

function parseMixedFraction(raw: string): ParsedFraction | null {
  const text = raw.trim().replace(/,/g, '')
  const mixed = text.match(/^(-?\d+)\s+(\d+)\s*\/\s*(-?\d+)$/)
  if (mixed) {
    const whole = Number(mixed[1])
    const fracNum = Number(mixed[2])
    const fracDen = Number(mixed[3])
    if (!fracDen) return null
    const sign = whole < 0 ? -1 : 1
    return {
      num: sign * (Math.abs(whole) * fracDen + fracNum),
      den: fracDen,
      mixed: true,
      whole,
      fracNum,
      fracDen,
    }
  }
  const frac = text.match(/^(-?\d+)\s*\/\s*(-?\d+)$/)
  if (frac) {
    const num = Number(frac[1])
    const den = Number(frac[2])
    if (!den) return null
    return { num, den, mixed: false, whole: 0, fracNum: num, fracDen: den }
  }
  return null
}

function stripDecor(value: string): string {
  return value
    .trim()
    .replace(/£/g, '')
    .replace(/%/g, '')
    .replace(/,/g, '')
    .replace(/×/g, 'x')
    .replace(/\s+/g, ' ')
}

function parseScientific(value: string): number | null {
  const compact = value.replace(/\s/g, '').replace('×', 'x').replace('*', 'x')
  const pow = compact.match(/^(-?\d*\.?\d+)x10\^(-?\d+)$/i)
  if (pow) return Number(pow[1]) * 10 ** Number(pow[2])
  const exp = compact.match(/^(-?\d*\.?\d+)e(-?\d+)$/i)
  if (exp) return Number(exp[1]) * 10 ** Number(exp[2])
  return null
}

export function normaliseNumeric(value: string): string {
  return stripDecor(value).toLowerCase()
}

function isIntegerString(value: string): boolean {
  return /^-?\d+$/.test(value)
}

function isNumericRatio(value: string): boolean {
  const parts = value.split(':').map((part) => part.trim())
  return parts.length > 1 && parts.every((part) => part.length > 0)
}

function isSimplestRatio(value: string): boolean {
  if (!isNumericRatio(value)) return false
  const parts = value.split(':').map((part) => part.trim())
  const ints = parts.map((part) => Number(part))
  if (ints.some((part) => !Number.isInteger(part))) return false
  const divisor = ints.reduce((acc, part) => gcd(acc, part), 0)
  return divisor === 1
}

function isSimplestFractionWriting(parsed: ParsedFraction): boolean {
  if (parsed.den <= 0) return false
  if (parsed.mixed) {
    if (parsed.fracDen <= 0) return false
    if (parsed.fracNum <= 0 || parsed.fracNum >= parsed.fracDen) return false
    return gcd(parsed.fracNum, parsed.fracDen) === 1
  }
  return gcd(parsed.num, parsed.den) === 1
}

function expectedNeedsSimplestNumericForm(expected: string): boolean {
  const text = normaliseNumeric(expected)
  if (isNumericRatio(text)) return true
  if (isIntegerString(text)) return true
  return parseMixedFraction(text) !== null
}

function userAnswerInSimplestForm(user: string, expected: string): boolean {
  const a = normaliseNumeric(user)
  const b = normaliseNumeric(expected)
  if (!a) return false
  if (isNumericRatio(b) || isNumericRatio(a)) {
    return isSimplestRatio(a)
  }
  if (isIntegerString(a)) return true
  const parsed = parseMixedFraction(a)
  if (!parsed) return false
  return isSimplestFractionWriting(parsed)
}

function fractionsMatchExactly(fracA: ParsedFraction, fracB: ParsedFraction): boolean {
  return fracA.num === fracB.num && fracA.den === fracB.den
}

function numericEqual(
  user: string,
  expected: string,
  tolerance = 0,
  exact = false,
): boolean {
  const a = normaliseNumeric(user)
  const b = normaliseNumeric(expected)
  if (!a) return false
  if (a === b) return true

  const ratioA = a.split(':').map((part) => part.trim())
  const ratioB = b.split(':').map((part) => part.trim())
  if (ratioA.length > 1 && ratioA.length === ratioB.length) {
    return ratioA.every((part, i) => numericEqual(part, ratioB[i] ?? '', 0, true))
  }

  const fracA = parseMixedFraction(a)
  const fracB = parseMixedFraction(b)
  if (fracA && fracB) {
    if (exact) {
      return fractionsMatchExactly(fracA, fracB)
    }
    return fracA.num * fracB.den === fracB.num * fracA.den
  }

  const asNumber = (input: string, fraction: ParsedFraction | null) => {
    if (fraction) return fraction.num / fraction.den
    const sci = parseScientific(input)
    if (sci !== null && Number.isFinite(sci)) return sci
    const n = Number(input)
    return Number.isFinite(n) ? n : null
  }

  const nA = asNumber(a, fracA)
  const nB = asNumber(b, fracB)
  if (nA === null || nB === null) {
    return a.replace(/\s/g, '') === b.replace(/\s/g, '')
  }
  if (exact && (fracA || fracB) && !(fracA && fracB)) {
    // Allow 3/2 vs 1.5 only when not exact.
    return false
  }
  return Math.abs(nA - nB) <= tolerance + 1e-9
}

function parseColumnVector(value: string): [number, number] | null {
  const compact = value.trim().replace(/\s+/g, '')
  const match = compact.match(/^\(?(-?\d+(?:\.\d+)?),(-?\d+(?:\.\d+)?)\)?$/)
  if (!match) return null
  const x = Number(match[1])
  const y = Number(match[2])
  if (!Number.isFinite(x) || !Number.isFinite(y)) return null
  return [x, y]
}

function vectorsMatch(user: string, expected: string): boolean {
  const a = parseColumnVector(user)
  const b = parseColumnVector(expected)
  if (!a || !b) return false
  return a[0] === b[0] && a[1] === b[1]
}

function matchesSpecValue(user: string, spec: Extract<AnswerSpec, { kind: 'numeric' }>): boolean {
  if (parseColumnVector(spec.answer) || (spec.accepted ?? []).some((alt) => parseColumnVector(alt))) {
    if (vectorsMatch(user, spec.answer)) return true
    return (spec.accepted ?? []).some((alt) => vectorsMatch(user, alt) || numericEqual(user, alt))
  }
  const simplest = Boolean(spec.simplestForm) && expectedNeedsSimplestNumericForm(spec.answer)
  if (simplest && !userAnswerInSimplestForm(user, spec.answer)) {
    return false
  }
  const exact = Boolean(spec.exact) || simplest
  if (numericEqual(user, spec.answer, spec.tolerance ?? 0, exact)) {
    return true
  }
  return (spec.accepted ?? []).some((alt) => {
    if (simplest && expectedNeedsSimplestNumericForm(alt) && !userAnswerInSimplestForm(user, alt)) {
      return false
    }
    return numericEqual(user, alt, spec.tolerance ?? 0, exact)
  })
}

export function markSpec(user: string, spec: AnswerSpec): boolean {
  if (spec.kind === 'mc') {
    const index = Number(user)
    return index === spec.correctIndex
  }
  return matchesSpecValue(user, spec)
}

export function markQuestion(
  question: Question,
  answers: Record<string, string>,
): { marksAwarded: number; marksAvailable: number; correct: boolean; parts: MarkedPart[] } {
  const parts = flattenParts(question).map((part) => {
    const ok = markSpec(answers[part.id] ?? '', part.spec)
    return {
      partId: part.id,
      marksAwarded: ok ? part.marks : 0,
      marksAvailable: part.marks,
      correct: ok,
    }
  })
  const marksAwarded = parts.reduce((sum, part) => sum + part.marksAwarded, 0)
  const marksAvailable = parts.reduce((sum, part) => sum + part.marksAvailable, 0)
  return {
    marksAwarded,
    marksAvailable,
    correct: marksAwarded === marksAvailable && marksAvailable > 0,
    parts,
  }
}

export function visibleForTier<T extends { tier: 'F' | 'H' | 'both' }>(
  items: T[],
  tier: 'F' | 'H',
): T[] {
  return items.filter((item) => item.tier === 'both' || item.tier === tier)
}
