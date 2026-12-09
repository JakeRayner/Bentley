import React, { useEffect, useMemo, useState, createContext, useContext } from 'react'

// "Cut, not frosted": facets, bevel lines and a specular sweep. No backdrop blur.
// Text always sits on the plate (near solid), so contrast does not depend on what is behind.
const GlassCtx = createContext({ images: {}, reduce: false })
let manifestPromise
function loadManifest() {
  if (!manifestPromise) {
    manifestPromise = fetch('./assets/glass-capture/manifest.json')
      .then(r => (r.ok ? r.json() : { images: [] }))
      .catch(() => ({ images: [] }))
  }
  return manifestPromise
}
export function GlassProvider({ children, reduceTransparency = false }) {
  const [images, setImages] = useState({})
  useEffect(() => {
    let live = true
    loadManifest().then(m => {
      if (!live) return
      const out = {}
      for (const im of m.images || []) if (im && im.role && im.file) out[im.role] = './assets/glass-capture/' + im.file
      setImages(out)
    })
    return () => { live = false }
  }, [])
  const sys = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-transparency: reduce)').matches
  return <GlassCtx.Provider value={{ images, reduce: reduceTransparency || sys }}>{children}</GlassCtx.Provider>
}
// Works with or without a GlassProvider above it: without one, the component loads the photo manifest itself.
function useOwnImages(skip) {
  const [images, setImages] = useState({})
  useEffect(() => {
    if (skip) return
    let live = true
    loadManifest().then(m => {
      if (!live) return
      const out = {}
      for (const im of m.images || []) if (im && im.role && im.file) out[im.role] = './assets/glass-capture/' + im.file
      setImages(out)
    })
    return () => { live = false }
  }, [skip])
  return images
}
export const useGlass = () => {
  const ctx = useContext(GlassCtx)
  const has = Object.keys(ctx.images || {}).length > 0
  const own = useOwnImages(has)
  const sys = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-transparency: reduce)').matches
  return { images: has ? ctx.images : own, reduce: ctx.reduce || sys }
}

// Deterministic pseudo random so the cut is the same on every render.
function rnd(seed) { let s = seed * 9301 + 49297; return () => { s = (s * 9301 + 49297) % 233280; return s / 233280 } }

export function Facets({ cols = 14, rows = 6, seed = 7, className = '' }) {
  const tris = useMemo(() => {
    const r = rnd(seed), out = [], W = 100 / cols, H = 100 / rows
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const x0 = x * W, y0 = y * H, cx = x0 + W / 2, cy = y0 + H / 2
      // each cell is a diamond cut into four facets, like a hobnail cut
      const pts = [[x0, y0], [x0 + W, y0], [x0 + W, y0 + H], [x0, y0 + H]]
      for (let i = 0; i < 4; i++) {
        const a = pts[i], b = pts[(i + 1) % 4], v = r()
        // most facets are quiet, a few catch the light hard: that is what makes it read as cut
        const o = v > 0.93 ? 0.55 + r() * 0.3 : v > 0.7 ? 0.16 + r() * 0.12 : 0.02 + r() * 0.07
        out.push({ d: `M${a[0]} ${a[1]}L${b[0]} ${b[1]}L${cx} ${cy}Z`, o: +o.toFixed(3) })
      }
    }
    return out
  }, [cols, rows, seed])
  return (
    <svg className={'facets ' + className} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {tris.map((t, i) => <path key={i} d={t.d} fill="currentColor" fillOpacity={t.o} stroke="currentColor" strokeOpacity="0.22" strokeWidth="0.6" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

export default function CutGlass({ as: Tag = 'div', variant = 'card', edge = 10, cols, rows, seed = 7, className = '', children, style, ...rest }) {
  const { images, reduce } = useGlass()
  const c = cols || (variant === 'panel' ? 18 : 12), r = rows || (variant === 'panel' ? 9 : 5)
  const cls = ['cutglass', 'cutglass-' + variant, reduce ? 'is-solid' : '', className].join(' ')
  return (
    <Tag className={cls} style={{ '--edge': edge + 'px', ...style }} {...rest}>
      {!reduce && (
        <span className="cutglass-layer" aria-hidden="true">
          {images.facet
            ? <span className="cutglass-photo" style={{ backgroundImage: `url(${images.facet})` }} />
            : <Facets cols={c} rows={r} seed={seed} />}
          {images.caustic && <span className="cutglass-caustic" style={{ backgroundImage: `url(${images.caustic})` }} />}
          <span className="cutglass-tint" />
          <span className="cutglass-sweep" />
        </span>
      )}
      {!reduce && <span className="cutglass-bevel" aria-hidden="true" style={images.edge ? { backgroundImage: `url(${images.edge})` } : undefined} />}
      {variant === 'panel' ? children : <span className="cutglass-plate">{children}</span>}
    </Tag>
  )
}
