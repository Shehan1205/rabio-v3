// Derive intro geometry from the authentic PNG; no hand-drawn replacement emblem.
// Uses only Node built-ins. Run: node scripts/trace-rabio-logo.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { inflateSync } from 'node:zlib'
import { createHash } from 'node:crypto'

const png = readFileSync('public/brand/rabio-logo.png')
const width = png.readUInt32BE(16)
const height = png.readUInt32BE(20)
if (png[24] !== 8 || png[25] !== 6) throw new Error('Expected 8-bit RGBA PNG')
const chunks = []
for (let offset = 8; offset < png.length;) {
  const size = png.readUInt32BE(offset)
  if (png.toString('ascii', offset + 4, offset + 8) === 'IDAT') chunks.push(png.subarray(offset + 8, offset + 8 + size))
  offset += size + 12
}
const raw = inflateSync(Buffer.concat(chunks))
const stride = width * 4
const rgba = new Uint8Array(stride * height)
const paeth = (a, b, c) => {
  const p = a + b - c
  const distances = [Math.abs(p - a), Math.abs(p - b), Math.abs(p - c)]
  return distances[0] <= distances[1] && distances[0] <= distances[2] ? a : distances[1] <= distances[2] ? b : c
}
for (let y = 0; y < height; y++) {
  const filter = raw[y * (stride + 1)]
  for (let x = 0; x < stride; x++) {
    const i = y * stride + x
    const a = x >= 4 ? rgba[i - 4] : 0
    const b = y ? rgba[i - stride] : 0
    const c = y && x >= 4 ? rgba[i - stride - 4] : 0
    const predictor = [0, a, b, Math.floor((a + b) / 2), paeth(a, b, c)][filter]
    rgba[i] = (raw[y * (stride + 1) + 1 + x] + predictor) & 255
  }
}

function simplify(points, tolerance = 1.15) {
  if (points.length <= 2) return points
  const [a, b] = [points[0], points.at(-1)]
  const dx = b[0] - a[0], dy = b[1] - a[1], norm = dx * dx + dy * dy
  let max = tolerance * tolerance, index = -1
  for (let i = 1; i < points.length - 1; i++) {
    const p = points[i]
    const t = norm ? Math.max(0, Math.min(1, ((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / norm)) : 0
    const distance = (p[0] - a[0] - t * dx) ** 2 + (p[1] - a[1] - t * dy) ** 2
    if (distance > max) { max = distance; index = i }
  }
  return index < 0 ? [a, b] : [...simplify(points.slice(0, index + 1), tolerance).slice(0, -1), ...simplify(points.slice(index), tolerance)]
}

function contours(predicate, minimumArea) {
  const mask = new Uint8Array(width * height)
  for (let i = 0; i < mask.length; i++) {
    const p = i * 4
    mask[i] = rgba[p + 3] > 150 && predicate(rgba[p], rgba[p + 1], rgba[p + 2]) ? 1 : 0
  }
  // A 3×3 majority removes isolated compression/alpha noise without moving major contours.
  const clean = mask.slice()
  for (let y = 1; y < height - 1; y++) for (let x = 1; x < width - 1; x++) {
    let sum = 0
    for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) sum += mask[(y + dy) * width + x + dx]
    clean[y * width + x] = sum >= 5 ? 1 : 0
  }
  const edges = new Map()
  const key = (x, y) => y * (width + 1) + x
  const edge = (ax, ay, bx, by) => edges.set(key(ax, ay), key(bx, by))
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    if (!clean[y * width + x]) continue
    if (!y || !clean[(y - 1) * width + x]) edge(x, y, x + 1, y)
    if (x === width - 1 || !clean[y * width + x + 1]) edge(x + 1, y, x + 1, y + 1)
    if (y === height - 1 || !clean[(y + 1) * width + x]) edge(x + 1, y + 1, x, y + 1)
    if (!x || !clean[y * width + x - 1]) edge(x, y + 1, x, y)
  }
  const paths = []
  while (edges.size) {
    const first = edges.keys().next().value
    let next = first
    const points = []
    do {
      points.push([next % (width + 1), Math.floor(next / (width + 1))])
      const previous = next
      next = edges.get(next)
      edges.delete(previous)
    } while (next !== undefined && next !== first)
    if (next === undefined || points.length < 12) continue
    const area = Math.abs(points.reduce((sum, p, i) => { const q = points[(i + 1) % points.length]; return sum + p[0] * q[1] - q[0] * p[1] }, 0) / 2)
    if (area < minimumArea) continue
    // Start at the uppermost contour point so ear tips form first.
    let start = 0
    for (let i = 1; i < points.length; i++) if (points[i][1] < points[start][1]) start = i
    const rotated = [...points.slice(start), ...points.slice(0, start)]
    const halfway = Math.floor(rotated.length / 2)
    const simple = [...simplify(rotated.slice(0, halfway + 1)).slice(0, -1), ...simplify([...rotated.slice(halfway), rotated[0]])]
    paths.push({ area: Math.round(area), start: simple[0], d: `M${simple.map(p => p.join(' ')).join('L')}Z` })
  }
  return paths.sort((a, b) => b.area - a.area)
}

const silhouette = contours(() => true, 180)
const silver = contours((r, g, b) => Math.min(r, g, b) > 95 && Math.max(r, g, b) - Math.min(r, g, b) < 85, 650)
const cyan = contours((r, g, b) => g > 110 && g > r * 1.6 && b > r * 1.5, 1000)
const paths = [
  ...silhouette.map((path, i) => ({ ...path, id: `silhouette-${i}`, material: i % 2 ? 'violet' : 'cyan', group: 'silhouette' })),
  ...silver.map((path, i) => ({ ...path, id: `silver-${i}`, material: 'white', group: 'internal' })),
  ...cyan.map((path, i) => ({ ...path, id: `cyan-${i}`, material: 'cyan', group: 'internal' })),
]
const sourceHash = createHash('sha256').update(png).digest('hex')
mkdirSync('artifacts.local', { recursive: true })
const output = `// Generated by scripts/trace-rabio-logo.mjs from the original PNG.\n// Coordinates are source pixels; maximum polyline simplification error: 1.15px.\nexport const RABIO_GEOMETRY = ${JSON.stringify({ width, height, sourceHash, paths }, null, 2)} as const\n`
writeFileSync('src/rabio-geometry.ts', output)
writeFileSync('artifacts.local/rabio-trace.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}"><rect width="100%" height="100%" fill="#08090b"/><image href="../public/brand/rabio-logo.png" width="${width}" height="${height}" opacity=".25"/><g fill="none" stroke-width="2">${paths.map(p => `<path stroke="${p.material === 'white' ? '#fff' : p.material === 'cyan' ? '#66edff' : '#ad78ff'}" d="${p.d}"/>`).join('')}</g></svg>`)
console.log(JSON.stringify({ width, height, sourceHash, contours: paths.map(({ id, area, start, d }) => ({ id, area, start, points: d.split('L').length })) }, null, 2))
