const INK = '#1e293b'
const TEAL = '#0f766e'
const AMBER = '#b45309'
const ROSE = '#be123c'
const SLATE = '#64748b'
const GRID = '#cbd5e1'
const PAPER = '#fffdf8'
const FILL = '#ccfbf1'

function wrap(width: number, height: number, label: string, inner: string): string {
  const safe = label.replace(/"/g, '')
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="100%" role="img" aria-label="${safe}" style="max-width:${width}px;height:auto;display:block;background:${PAPER};border:1px solid #e7e5e4;border-radius:12px">${inner}</svg>`
}

function arrow(x1: number, y1: number, x2: number, y2: number, colour: string, label?: string): string {
  const dx = x2 - x1
  const dy = y2 - y1
  const len = Math.hypot(dx, dy) || 1
  const ux = dx / len
  const uy = dy / len
  const px = -uy
  const py = ux
  const hx = x2 - ux * 10
  const hy = y2 - uy * 10
  const left = `${hx + px * 4},${hy + py * 4}`
  const right = `${hx - px * 4},${hy - py * 4}`
  const midX = (x1 + x2) / 2 + px * 12
  const midY = (y1 + y2) / 2 + py * 12
  const text = label
    ? `<text x="${midX}" y="${midY}" fill="${colour}" font-size="12" font-family="Georgia, serif" text-anchor="middle">${label}</text>`
    : ''
  return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${colour}" stroke-width="2.4" /><polygon points="${x2},${y2} ${left} ${right}" fill="${colour}" />${text}`
}

export function columnVectorGrid(options: {
  dx: number
  dy: number
  label?: string
}): string {
  const size = 28
  const originX = 56
  const originY = 196
  const cols = 8
  const rows = 7
  let grid = ''
  for (let i = 0; i <= cols; i += 1) {
    const x = originX + i * size
    grid += `<line x1="${x}" y1="${originY - rows * size}" x2="${x}" y2="${originY}" stroke="${GRID}" />`
  }
  for (let j = 0; j <= rows; j += 1) {
    const y = originY - j * size
    grid += `<line x1="${originX}" y1="${y}" x2="${originX + cols * size}" y2="${y}" stroke="${GRID}" />`
  }
  const x2 = originX + options.dx * size
  const y2 = originY - options.dy * size
  const inner = `
    ${grid}
    <line x1="${originX}" y1="${originY}" x2="${originX + cols * size}" y2="${originY}" stroke="${INK}" stroke-width="1.6" />
    <line x1="${originX}" y1="${originY}" x2="${originX}" y2="${originY - rows * size}" stroke="${INK}" stroke-width="1.6" />
    <text x="${originX - 14}" y="${originY + 16}" fill="${SLATE}" font-size="11" font-family="Georgia, serif">O</text>
    ${arrow(originX, originY, x2, y2, TEAL, options.label ?? 'a')}
    <circle cx="${originX}" cy="${originY}" r="3" fill="${INK}" />
  `
  return wrap(300, 230, 'Column vector on a grid', inner)
}

export function triangleJourney(): string {
  const inner = `
    <polygon points="50,190 250,190 150,50" fill="${FILL}" stroke="${INK}" stroke-width="2" />
    ${arrow(50, 190, 250, 190, TEAL, 'a')}
    ${arrow(250, 190, 150, 50, AMBER, 'b')}
    ${arrow(50, 190, 150, 50, ROSE, 'a+b')}
    <text x="42" y="208" fill="${INK}" font-size="13" font-family="Georgia, serif">A</text>
    <text x="256" y="208" fill="${INK}" font-size="13" font-family="Georgia, serif">B</text>
    <text x="150" y="40" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">C</text>
  `
  return wrap(300, 230, 'Triangle journey with vectors', inner)
}

export function parallelogramVectors(): string {
  const inner = `
    <polygon points="50,180 210,180 250,70 90,70" fill="${FILL}" stroke="${INK}" stroke-width="2" />
    ${arrow(50, 180, 210, 180, TEAL, 'a')}
    ${arrow(50, 180, 90, 70, AMBER, 'b')}
    <line x1="50" y1="180" x2="250" y2="70" stroke="${ROSE}" stroke-width="1.8" stroke-dasharray="5 4" />
    <text x="40" y="198" fill="${INK}" font-size="13" font-family="Georgia, serif">A</text>
    <text x="214" y="198" fill="${INK}" font-size="13" font-family="Georgia, serif">B</text>
    <text x="256" y="66" fill="${INK}" font-size="13" font-family="Georgia, serif">C</text>
    <text x="78" y="64" fill="${INK}" font-size="13" font-family="Georgia, serif">D</text>
    <text x="150" y="118" fill="${ROSE}" font-size="12" font-family="Georgia, serif">a+b</text>
  `
  return wrap(300, 220, 'Parallelogram with vectors a and b', inner)
}

export function ratioPointDiagram(): string {
  const inner = `
    <line x1="40" y1="120" x2="280" y2="120" stroke="${INK}" stroke-width="2" />
    <circle cx="40" cy="120" r="4" fill="${INK}" />
    <circle cx="136" cy="120" r="4" fill="${TEAL}" />
    <circle cx="280" cy="120" r="4" fill="${INK}" />
    <text x="40" y="148" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">A</text>
    <text x="136" y="148" fill="${TEAL}" font-size="13" font-family="Georgia, serif" text-anchor="middle">P</text>
    <text x="280" y="148" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">B</text>
    <text x="88" y="104" fill="${SLATE}" font-size="12" font-family="Georgia, serif" text-anchor="middle">2</text>
    <text x="208" y="104" fill="${SLATE}" font-size="12" font-family="Georgia, serif" text-anchor="middle">3</text>
    <text x="160" y="40" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">AP : PB = 2 : 3</text>
  `
  return wrap(320, 170, 'Point P dividing AB in the ratio 2 to 3', inner)
}

export function barChart(options: {
  title: string
  labels: string[]
  values: number[]
  yMax: number
  yLabel?: string
}): string {
  const width = 340
  const height = 230
  const left = 42
  const bottom = 188
  const top = 36
  const plotW = 270
  const plotH = bottom - top
  const gap = 16
  const barW = (plotW - gap * (options.labels.length + 1)) / options.labels.length
  let bars = ''
  options.labels.forEach((label, index) => {
    const value = options.values[index] ?? 0
    const h = (value / options.yMax) * plotH
    const x = left + gap + index * (barW + gap)
    const y = bottom - h
    bars += `<rect x="${x}" y="${y}" width="${barW}" height="${h}" fill="${TEAL}" />`
    bars += `<text x="${x + barW / 2}" y="${bottom + 16}" fill="${INK}" font-size="11" font-family="Georgia, serif" text-anchor="middle">${label}</text>`
    bars += `<text x="${x + barW / 2}" y="${y - 6}" fill="${INK}" font-size="11" font-family="Georgia, serif" text-anchor="middle">${value}</text>`
  })
  const ticks = [0, 0.5, 1].map((t) => {
    const value = options.yMax * t
    const y = bottom - t * plotH
    return `<line x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}" stroke="${GRID}" /><text x="${left - 6}" y="${y + 4}" fill="${SLATE}" font-size="10" font-family="Georgia, serif" text-anchor="end">${value}</text>`
  })
  const inner = `
    <text x="${width / 2}" y="22" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">${options.title}</text>
    ${ticks.join('')}
    <line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="${INK}" />
    <line x1="${left}" y1="${bottom}" x2="${left + plotW}" y2="${bottom}" stroke="${INK}" />
    ${bars}
    ${options.yLabel ? `<text x="14" y="${(top + bottom) / 2}" fill="${SLATE}" font-size="11" font-family="Georgia, serif" transform="rotate(-90 14 ${(top + bottom) / 2})">${options.yLabel}</text>` : ''}
  `
  return wrap(width, height, options.title, inner)
}

export function pieChart(options: {
  title: string
  slices: Array<{ label: string; value: number; colour: string }>
}): string {
  const total = options.slices.reduce((sum, slice) => sum + slice.value, 0) || 1
  const cx = 110
  const cy = 120
  const r = 72
  let angle = -Math.PI / 2
  let paths = ''
  options.slices.forEach((slice) => {
    const sweep = (slice.value / total) * Math.PI * 2
    const x1 = cx + r * Math.cos(angle)
    const y1 = cy + r * Math.sin(angle)
    const next = angle + sweep
    const x2 = cx + r * Math.cos(next)
    const y2 = cy + r * Math.sin(next)
    const large = sweep > Math.PI ? 1 : 0
    paths += `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${large} 1 ${x2} ${y2} Z" fill="${slice.colour}" stroke="${PAPER}" stroke-width="2" />`
    angle = next
  })
  const legend = options.slices
    .map((slice, index) => {
      const y = 58 + index * 22
      return `<rect x="210" y="${y - 10}" width="12" height="12" fill="${slice.colour}" /><text x="228" y="${y}" fill="${INK}" font-size="12" font-family="Georgia, serif">${slice.label}</text>`
    })
    .join('')
  const inner = `
    <text x="170" y="22" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">${options.title}</text>
    ${paths}
    ${legend}
  `
  return wrap(340, 220, options.title, inner)
}

export function stemAndLeaf(options: { title: string; rows: Array<{ stem: string; leaves: string }>; key: string }): string {
  const height = 70 + options.rows.length * 22
  const rows = options.rows
    .map((row, index) => {
      const y = 52 + index * 22
      return `<text x="70" y="${y}" fill="${INK}" font-size="14" font-family="Georgia, serif" text-anchor="end">${row.stem}</text><text x="88" y="${y}" fill="${TEAL}" font-size="14" font-family="Georgia, serif">${row.leaves}</text>`
    })
    .join('')
  const inner = `
    <text x="150" y="22" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">${options.title}</text>
    <line x1="80" y1="36" x2="80" y2="${height - 28}" stroke="${INK}" />
    ${rows}
    <text x="24" y="${height - 10}" fill="${SLATE}" font-size="11" font-family="Georgia, serif">${options.key}</text>
  `
  return wrap(300, height, options.title, inner)
}

export function scatterGraph(options: {
  title: string
  points: Array<{ x: number; y: number }>
  xMax: number
  yMax: number
  xLabel: string
  yLabel: string
  xTick?: number
  yTick?: number
  line?: { x1: number; y1: number; x2: number; y2: number }
}): string {
  const width = 340
  const left = 46
  const bottom = 196
  const top = 36
  const plotW = 260
  const plotH = bottom - top
  const sx = (x: number) => left + (x / options.xMax) * plotW
  const sy = (y: number) => bottom - (y / options.yMax) * plotH
  const dots = options.points
    .map((point) => `<circle cx="${sx(point.x)}" cy="${sy(point.y)}" r="4" fill="${TEAL}" />`)
    .join('')
  const line = options.line
    ? `<line x1="${sx(options.line.x1)}" y1="${sy(options.line.y1)}" x2="${sx(options.line.x2)}" y2="${sy(options.line.y2)}" stroke="${ROSE}" stroke-width="2" />`
    : ''
  const xStep = options.xTick ?? options.xMax / 5
  const yStep = options.yTick ?? options.yMax / 5
  const xTicks = Array.from({ length: Math.floor(options.xMax / xStep) + 1 }, (_, index) => index * xStep)
    .map((value) => {
      const x = sx(value)
      return `<line x1="${x}" y1="${bottom}" x2="${x}" y2="${bottom + 4}" stroke="${INK}" /><text x="${x}" y="${bottom + 16}" fill="${SLATE}" font-size="10" font-family="Georgia, serif" text-anchor="middle">${value}</text>`
    })
    .join('')
  const yTicks = Array.from({ length: Math.floor(options.yMax / yStep) + 1 }, (_, index) => index * yStep)
    .map((value) => {
      const y = sy(value)
      return `<line x1="${left - 4}" y1="${y}" x2="${left}" y2="${y}" stroke="${INK}" /><line x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}" stroke="${GRID}" /><text x="${left - 6}" y="${y + 3}" fill="${SLATE}" font-size="10" font-family="Georgia, serif" text-anchor="end">${value}</text>`
    })
    .join('')
  const inner = `
    <text x="${width / 2}" y="22" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">${options.title}</text>
    ${yTicks}
    ${xTicks}
    <line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="${INK}" />
    <line x1="${left}" y1="${bottom}" x2="${left + plotW}" y2="${bottom}" stroke="${INK}" />
    ${dots}
    ${line}
    <text x="${left + plotW / 2}" y="232" fill="${SLATE}" font-size="11" font-family="Georgia, serif" text-anchor="middle">${options.xLabel}</text>
    <text x="14" y="${(top + bottom) / 2}" fill="${SLATE}" font-size="11" font-family="Georgia, serif" transform="rotate(-90 14 ${(top + bottom) / 2})">${options.yLabel}</text>
  `
  return wrap(width, 248, options.title, inner)
}

export function timeSeriesChart(options: {
  title: string
  labels: string[]
  values: number[]
  yMax: number
  yLabel: string
  yTick?: number
}): string {
  const width = 350
  const height = 230
  const left = 52
  const bottom = 186
  const top = 36
  const plotW = 270
  const plotH = bottom - top
  const step = plotW / Math.max(options.values.length - 1, 1)
  const points = options.values.map((value, index) => {
    const x = left + index * step
    const y = bottom - (value / options.yMax) * plotH
    return { x, y, value, label: options.labels[index] ?? '' }
  })
  const polyline = points.map((point) => `${point.x},${point.y}`).join(' ')
  const dots = points
    .map((point, index) => {
      const labelX = index === 0 ? point.x + 12 : point.x
      const anchor = index === 0 ? 'start' : 'middle'
      return `<circle cx="${point.x}" cy="${point.y}" r="3.5" fill="${TEAL}" /><text x="${labelX}" y="${point.y - 8}" fill="${INK}" font-size="9" font-family="Georgia, serif" text-anchor="${anchor}">${point.value}</text><text x="${point.x}" y="${bottom + 16}" fill="${INK}" font-size="10" font-family="Georgia, serif" text-anchor="middle">${point.label}</text>`
    })
    .join('')
  const yStep = options.yTick ?? options.yMax / 5
  const yTicks = Array.from({ length: Math.floor(options.yMax / yStep) + 1 }, (_, index) => index * yStep)
    .map((value) => {
      const y = bottom - (value / options.yMax) * plotH
      return `<line x1="${left}" y1="${y}" x2="${left + plotW}" y2="${y}" stroke="${GRID}" /><text x="${left - 6}" y="${y + 3}" fill="${SLATE}" font-size="10" font-family="Georgia, serif" text-anchor="end">${value}</text>`
    })
    .join('')
  const inner = `
    <text x="${width / 2}" y="22" fill="${INK}" font-size="13" font-family="Georgia, serif" text-anchor="middle">${options.title}</text>
    ${yTicks}
    <line x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" stroke="${INK}" />
    <line x1="${left}" y1="${bottom}" x2="${left + plotW}" y2="${bottom}" stroke="${INK}" />
    <polyline points="${polyline}" fill="none" stroke="${TEAL}" stroke-width="2.2" />
    ${dots}
    <text x="14" y="${(top + bottom) / 2}" fill="${SLATE}" font-size="11" font-family="Georgia, serif" transform="rotate(-90 14 ${(top + bottom) / 2})">${options.yLabel}</text>
  `
  return wrap(width, height, options.title, inner)
}

export const PIE_COLOURS = [TEAL, AMBER, ROSE, '#4338ca', SLATE]
