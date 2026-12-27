const INK = '#0f172a'
const MUTED = '#475569'
const TEAL = '#0f766e'
const TEAL_FILL = '#ccfbf1'
const AMBER = '#b45309'
const AMBER_FILL = '#fde68a'
const ROSE = '#be123c'
const ROSE_FILL = '#fecdd3'
const SLATE_FILL = '#f8fafc'
const GRID = '#cbd5e1'

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function svg(width: number, height: number, label: string, inner: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" style="max-width:${width}px;height:auto" role="img" aria-label="${escapeXml(label)}">${inner}</svg>`
}

function text(
  x: number,
  y: number,
  value: string,
  options?: { size?: number; anchor?: 'start' | 'middle' | 'end'; fill?: string; weight?: number },
): string {
  const size = options?.size ?? 12
  const anchor = options?.anchor ?? 'middle'
  const fill = options?.fill ?? INK
  const weight = options?.weight ?? 600
  return `<text x="${x}" y="${y}" text-anchor="${anchor}" font-size="${size}" font-family="ui-sans-serif, system-ui, sans-serif" font-weight="${weight}" fill="${fill}">${escapeXml(value)}</text>`
}

export function sampleSpaceGrid(options: {
  rowLabels: string[]
  colLabels: string[]
  cells: string[][]
  caption: string
}): string {
  const left = 56
  const top = 36
  const cellW = 52
  const cellH = 32
  const width = left + options.colLabels.length * cellW + 16
  const height = top + options.rowLabels.length * cellH + 28
  let inner = `<rect x="0" y="0" width="${width}" height="${height}" fill="${SLATE_FILL}" rx="12"/>`
  options.colLabels.forEach((label, col) => {
    inner += text(left + col * cellW + cellW / 2, 24, label, { size: 11, fill: TEAL })
  })
  options.rowLabels.forEach((label, row) => {
    inner += text(left - 10, top + row * cellH + 21, label, { size: 11, anchor: 'end', fill: TEAL })
    options.cells[row]?.forEach((cell, col) => {
      const x = left + col * cellW
      const y = top + row * cellH
      inner += `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" fill="white" stroke="${GRID}"/>`
      inner += text(x + cellW / 2, y + 21, cell, { size: 11, weight: 500 })
    })
  })
  inner += text(width / 2, height - 8, options.caption, { size: 10, fill: MUTED, weight: 500 })
  return svg(width, height, options.caption, inner)
}

export function twoWayTable(options: {
  headers: string[]
  rows: string[][]
  caption: string
}): string {
  const cellW = 78
  const cellH = 30
  const width = options.headers.length * cellW + 16
  const height = (options.rows.length + 1) * cellH + 36
  let inner = `<rect x="0" y="0" width="${width}" height="${height}" fill="${SLATE_FILL}" rx="12"/>`
  options.headers.forEach((header, col) => {
    const x = 8 + col * cellW
    inner += `<rect x="${x}" y="10" width="${cellW}" height="${cellH}" fill="${TEAL_FILL}" stroke="${GRID}"/>`
    inner += text(x + cellW / 2, 30, header, { size: 11, fill: TEAL })
  })
  options.rows.forEach((row, rowIndex) => {
    row.forEach((cell, col) => {
      const x = 8 + col * cellW
      const y = 10 + (rowIndex + 1) * cellH
      inner += `<rect x="${x}" y="${y}" width="${cellW}" height="${cellH}" fill="white" stroke="${GRID}"/>`
      inner += text(x + cellW / 2, y + 20, cell, { size: 11, weight: col === 0 ? 700 : 500 })
    })
  })
  inner += text(width / 2, height - 8, options.caption, { size: 10, fill: MUTED, weight: 500 })
  return svg(width, height, options.caption, inner)
}

type TreeBranch = {
  label: string
  value: string
  children?: Array<{ label: string; value: string }>
}

export function probabilityTree(options: { branches: TreeBranch[]; caption: string }): string {
  const width = 460
  const height = 250
  const rootX = 36
  const midX = 190
  const endX = 340
  let inner = `<rect x="0" y="0" width="${width}" height="${height}" fill="${SLATE_FILL}" rx="12"/>`
  inner += `<circle cx="${rootX}" cy="120" r="5" fill="${TEAL}"/>`
  const firstYs = options.branches.length === 2 ? [70, 170] : [50, 120, 190]
  options.branches.forEach((branch, index) => {
    const y = firstYs[index] ?? 120
    inner += `<line x1="${rootX}" y1="120" x2="${midX}" y2="${y}" stroke="${TEAL}" stroke-width="2"/>`
    inner += text((rootX + midX) / 2, (120 + y) / 2 - 8, branch.value, { size: 11, fill: AMBER })
    inner += text(midX + 8, y + 4, branch.label, { size: 12, anchor: 'start' })
    const children = branch.children ?? []
    const childYs =
      children.length === 2 ? [y - 28, y + 28] : children.map((_, childIndex) => y - 24 + childIndex * 24)
    children.forEach((child, childIndex) => {
      const childY = childYs[childIndex] ?? y
      inner += `<line x1="${midX + 36}" y1="${y}" x2="${endX}" y2="${childY}" stroke="${ROSE}" stroke-width="2"/>`
      inner += text((midX + endX) / 2 + 10, (y + childY) / 2 - 6, child.value, { size: 11, fill: AMBER })
      inner += text(endX + 8, childY + 4, child.label, { size: 12, anchor: 'start' })
    })
  })
  inner += text(width / 2, height - 10, options.caption, { size: 10, fill: MUTED, weight: 500 })
  return svg(width, height, options.caption, inner)
}

export function vennTwo(options: {
  leftLabel: string
  rightLabel: string
  onlyLeft: string
  both: string
  onlyRight: string
  outside: string
  caption: string
}): string {
  const width = 420
  const height = 230
  let inner = `<rect x="8" y="8" width="404" height="190" fill="white" stroke="${INK}" rx="8"/>`
  inner += text(28, 28, 'ξ', { size: 14, anchor: 'start' })
  inner += `<circle cx="160" cy="108" r="70" fill="${TEAL_FILL}" fill-opacity="0.85" stroke="${TEAL}" stroke-width="2"/>`
  inner += `<circle cx="250" cy="108" r="70" fill="${ROSE_FILL}" fill-opacity="0.7" stroke="${ROSE}" stroke-width="2"/>`
  inner += text(118, 112, options.onlyLeft, { size: 16 })
  inner += text(205, 112, options.both, { size: 16 })
  inner += text(292, 112, options.onlyRight, { size: 16 })
  inner += text(360, 176, options.outside, { size: 14 })
  inner += text(160, 32, options.leftLabel, { size: 12, fill: TEAL })
  inner += text(250, 32, options.rightLabel, { size: 12, fill: ROSE })
  inner += text(width / 2, 220, options.caption, { size: 10, fill: MUTED, weight: 500 })
  return svg(width, height, options.caption, inner)
}

export function cumulativeFrequencyChart(options: {
  points: Array<{ x: number; y: number }>
  xMax: number
  yMax: number
  xLabel: string
  yLabel: string
  caption: string
  guides?: Array<{ x?: number; y?: number; label: string }>
}): string {
  const width = 440
  const height = 292
  const left = 58
  const bottom = 236
  const plotW = 344
  const plotH = 176
  const xOf = (x: number) => left + (x / options.xMax) * plotW
  const yOf = (y: number) => bottom - (y / options.yMax) * plotH
  let inner = `<rect x="0" y="0" width="${width}" height="${height}" fill="${SLATE_FILL}" rx="12"/>`
  inner += `<line x1="${left}" y1="${bottom}" x2="${left + plotW}" y2="${bottom}" stroke="${INK}" stroke-width="1.5"/>`
  inner += `<line x1="${left}" y1="${bottom}" x2="${left}" y2="${bottom - plotH}" stroke="${INK}" stroke-width="1.5"/>`
  for (let i = 0; i <= 4; i += 1) {
    const yValue = (options.yMax / 4) * i
    const y = yOf(yValue)
    inner += `<line x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}" stroke="${GRID}"/>`
    inner += text(left - 8, y + 4, String(Math.round(yValue)), { size: 10, anchor: 'end', fill: MUTED, weight: 500 })
  }
  for (let i = 0; i <= 5; i += 1) {
    const xValue = (options.xMax / 5) * i
    const x = xOf(xValue)
    inner += text(x, bottom + 16, String(Math.round(xValue)), { size: 10, fill: MUTED, weight: 500 })
  }
  const path = options.points
    .map((point, index) => `${index === 0 ? 'M' : 'L'} ${xOf(point.x)} ${yOf(point.y)}`)
    .join(' ')
  inner += `<path d="${path}" fill="none" stroke="${TEAL}" stroke-width="2.5"/>`
  options.points.forEach((point) => {
    inner += `<circle cx="${xOf(point.x)}" cy="${yOf(point.y)}" r="3.5" fill="${TEAL}"/>`
  })
  options.guides?.forEach((guide) => {
    if (guide.y !== undefined) {
      const y = yOf(guide.y)
      inner += `<line x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}" stroke="${AMBER}" stroke-dasharray="4 3"/>`
    }
    if (guide.x !== undefined) {
      const x = xOf(guide.x)
      inner += `<line x1="${x}" y1="${bottom}" x2="${x}" y2="${bottom - plotH}" stroke="${ROSE}" stroke-dasharray="4 3"/>`
      inner += text(x, bottom - plotH - 6, guide.label, { size: 10, fill: ROSE })
    }
  })
  inner += text(left + plotW / 2, height - 12, options.xLabel, { size: 11, fill: MUTED, weight: 500 })
  inner += text(left, 34, options.yLabel, { size: 11, anchor: 'start', fill: MUTED, weight: 500 })
  inner += text(width / 2, 16, options.caption, { size: 11, fill: MUTED, weight: 500 })
  return svg(width, height, options.caption, inner)
}

export function boxPlotChart(options: {
  min: number
  q1: number
  median: number
  q3: number
  max: number
  axisMin: number
  axisMax: number
  caption: string
  second?: { min: number; q1: number; median: number; q3: number; max: number; label: string }
  label?: string
}): string {
  const width = 440
  const height = options.second ? 210 : 150
  const left = 40
  const plotW = 360
  const xOf = (value: number) =>
    left + ((value - options.axisMin) / (options.axisMax - options.axisMin)) * plotW
  const drawBox = (
    stats: { min: number; q1: number; median: number; q3: number; max: number },
    y: number,
    fill: string,
    stroke: string,
  ) => {
    let part = `<line x1="${xOf(stats.min)}" y1="${y}" x2="${xOf(stats.max)}" y2="${y}" stroke="${stroke}" stroke-width="2"/>`
    part += `<line x1="${xOf(stats.min)}" y1="${y - 12}" x2="${xOf(stats.min)}" y2="${y + 12}" stroke="${stroke}" stroke-width="2"/>`
    part += `<line x1="${xOf(stats.max)}" y1="${y - 12}" x2="${xOf(stats.max)}" y2="${y + 12}" stroke="${stroke}" stroke-width="2"/>`
    part += `<rect x="${xOf(stats.q1)}" y="${y - 18}" width="${Math.max(2, xOf(stats.q3) - xOf(stats.q1))}" height="36" fill="${fill}" stroke="${stroke}" stroke-width="2"/>`
    part += `<line x1="${xOf(stats.median)}" y1="${y - 18}" x2="${xOf(stats.median)}" y2="${y + 18}" stroke="${INK}" stroke-width="2.5"/>`
    return part
  }
  let inner = `<rect x="0" y="0" width="${width}" height="${height}" fill="${SLATE_FILL}" rx="12"/>`
  const axisY = height - 36
  inner += `<line x1="${left}" y1="${axisY}" x2="${left + plotW}" y2="${axisY}" stroke="${INK}"/>`
  for (let i = 0; i <= 5; i += 1) {
    const value = options.axisMin + ((options.axisMax - options.axisMin) / 5) * i
    const x = xOf(value)
    inner += `<line x1="${x}" y1="${axisY}" x2="${x}" y2="${axisY + 6}" stroke="${INK}"/>`
    inner += text(x, axisY + 20, String(Math.round(value)), { size: 10, fill: MUTED, weight: 500 })
  }
  inner += drawBox(options, options.second ? 58 : 62, TEAL_FILL, TEAL)
  if (options.label) inner += text(18, options.second ? 62 : 66, options.label, { size: 11, anchor: 'start' })
  if (options.second) {
    inner += drawBox(options.second, 118, AMBER_FILL, AMBER)
    inner += text(18, 122, options.second.label, { size: 11, anchor: 'start' })
  }
  inner += text(width / 2, 18, options.caption, { size: 11, fill: MUTED, weight: 500 })
  return svg(width, height, options.caption, inner)
}

export function histogramChart(options: {
  bars: Array<{ from: number; to: number; density: number }>
  xMax: number
  yMax: number
  xLabel: string
  caption: string
}): string {
  const width = 440
  const height = 286
  const left = 58
  const bottom = 230
  const plotW = 344
  const plotH = 166
  const xOf = (x: number) => left + (x / options.xMax) * plotW
  const yOf = (y: number) => bottom - (y / options.yMax) * plotH
  let inner = `<rect x="0" y="0" width="${width}" height="${height}" fill="${SLATE_FILL}" rx="12"/>`
  inner += `<line x1="${left}" y1="${bottom}" x2="${left + plotW}" y2="${bottom}" stroke="${INK}" stroke-width="1.5"/>`
  inner += `<line x1="${left}" y1="${bottom}" x2="${left}" y2="${bottom - plotH}" stroke="${INK}" stroke-width="1.5"/>`
  for (let i = 0; i <= 4; i += 1) {
    const yValue = (options.yMax / 4) * i
    const y = yOf(yValue)
    inner += `<line x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}" stroke="${GRID}"/>`
    inner += text(left - 8, y + 4, String(Number(yValue.toFixed(1))), { size: 10, anchor: 'end', fill: MUTED, weight: 500 })
  }
  options.bars.forEach((bar) => {
    const x = xOf(bar.from)
    const w = xOf(bar.to) - xOf(bar.from)
    const y = yOf(bar.density)
    inner += `<rect x="${x}" y="${y}" width="${w}" height="${bottom - y}" fill="${TEAL_FILL}" stroke="${TEAL}" stroke-width="1.5"/>`
  })
  for (let i = 0; i <= 4; i += 1) {
    const xValue = (options.xMax / 4) * i
    inner += text(xOf(xValue), bottom + 16, String(Math.round(xValue)), { size: 10, fill: MUTED, weight: 500 })
  }
  inner += text(left + plotW / 2, height - 12, options.xLabel, { size: 11, fill: MUTED, weight: 500 })
  inner += text(left, 34, 'Frequency density', { size: 11, anchor: 'start', fill: MUTED, weight: 500 })
  inner += text(width / 2, 16, options.caption, { size: 11, fill: MUTED, weight: 500 })
  return svg(width, height, options.caption, inner)
}
