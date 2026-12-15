// Particle and cut geometry for the in-car artwork parts (light stream, crystal gauge).
// Figma holds these as thousands of tiny diamonds in a few vectors. They are rebuilt here from the
// measured counts, sizes and spread of each Figma layer, with a fixed seed so every render is the same.
const rng = seed => () => {
  seed = (seed + 0x6d2b79f5) | 0
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed)
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296
}
const f = n => Math.round(n * 10) / 10
const diamond = (x, y, r) => `M${f(x - r)} ${f(y)}L${f(x)} ${f(y - r)}L${f(x + r)} ${f(y)}L${f(x)} ${f(y + r)}Z`
const memo = fn => { let v; return () => v || (v = fn()) }

// Light stream, 640 x 120. The band starts thin on the left and opens downwards to the right.
// Layers as in Figma 148:11056 to 148:11059: [count, first x, smallest half width, largest half width].
const streamLayer = (rand, n, x0, r0, r1, ramp, tight) => {
  let d = ''
  for (let i = 0; i < n; i++) {
    const u = rand()
    const x = x0 + (640 - x0 - 20) * (ramp ? Math.sqrt(u) : u ** 0.85)
    const t = x / 640
    const top = 43 - 5 * t, bottom = 49 + 34 * t
    const bell = (rand() + rand()) / 2
    const y = tight ? (top + bottom) / 2 + 4 * t + (bell - 0.5) * (bottom - top) * 0.7 : top + (bottom - top) * bell
    d += diamond(x, y, r0 + (r1 - r0) * rand())
  }
  return d
}
export const streamPaths = memo(() => {
  const rand = rng(1919)
  return [
    streamLayer(rand, 751, 0, 0.4, 1.3, false, false),
    streamLayer(rand, 899, 5, 0.4, 1.3, false, false),
    streamLayer(rand, 550, 165, 0.4, 1.3, true, false),
    streamLayer(rand, 90, 184, 1.4, 3, false, true),
  ]
})

// Crystal gauge, 560 x 560, centre 280. Cuts: 220 hairlines across the ring, from radius 183 out to 203 to 209.
export const gaugeCuts = memo(() => {
  const rand = rng(87)
  let d = ''
  for (let i = 0; i < 220; i++) {
    const a = ((i * 360) / 220 + (rand() - 0.5) * 0.5) * (Math.PI / 180)
    const r1 = 203 + rand() * 6
    d += `M${f(280 + 183 * Math.cos(a))} ${f(280 + 183 * Math.sin(a))}L${f(280 + r1 * Math.cos(a))} ${f(280 + r1 * Math.sin(a))}`
  }
  return d
})
// Glitter: four Figma layers (138:3100 to 138:3103). [count, start angle, sweep, inner radius, outer radius], angles in degrees, 0 at three o'clock.
export const gaugeGlitter = memo(() => {
  const rand = rng(138)
  const layers = [[254, -125, 250, 178, 209], [429, 0, 360, 181, 211], [187, 115, 130, 181, 210], [30, 180, 60, 172, 268]]
  let d = ''
  for (const [n, a0, sweep, ri, ro] of layers) {
    for (let i = 0; i < n; i++) {
      const a = (a0 + sweep * rand()) * (Math.PI / 180)
      const r = ri + (ro - ri) * (ro > 220 ? rand() ** 2 : rand())
      d += diamond(280 + r * Math.cos(a), 280 + r * Math.sin(a), 0.3 + 0.7 * rand())
    }
  }
  return d
})
