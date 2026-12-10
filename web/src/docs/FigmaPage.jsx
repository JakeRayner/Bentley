import React, { useEffect, useState } from 'react'

// Each page is a board from the Figma file, shown section by section exactly as drawn.
let cache
const load = () => (cache || (cache = fetch('./figma/manifest.json').then(r => (r.ok ? r.json() : { boards: [] })).catch(() => ({ boards: [] }))))
// v: { brand: { light, dark }, car: { light, dark } } or { any: { light, dark } }, values are Figma board ids
export function pick(v, exp, light) {
  const order = [[exp, light], [exp, !light], ['any', light], ['any', !light], [exp === 'brand' ? 'car' : 'brand', light], [exp === 'brand' ? 'car' : 'brand', !light]]
  for (const [e, l] of order) { const id = v[e] && v[e][l ? 'light' : 'dark']; if (id) return { id, exp: e, light: l } }
  return null
}
export default function FigmaPage({ title, v, exp, shellLight, setLight, only, heads }) {
  const [m, setM] = useState(null)
  const [zoom, setZoom] = useState(null)
  useEffect(() => { let on = true; load().then(x => on && setM(x)); return () => { on = false } }, [])
  const res = pick(v, exp, shellLight)
  // keep the page and the board in the same appearance
  useEffect(() => { if (res && res.light !== shellLight && setLight) setLight(res.light) }, [res && res.id, shellLight])
  useEffect(() => { if (!zoom) return; const k = e => { if (e.key === 'Escape') setZoom(null) }; window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k) }, [zoom])
  const board = m && res && m.boards.find(b => b.id === res.id)
  const sections = board ? board.sections.filter(s => !only || only.includes(s.name)) : []
  return (
    <article className="fig">
      <header className="doc-head"><h1>{title}</h1></header>
      {!m && <div className="loading" role="status">Loading</div>}
      {m && !board && <p>This board has not been exported from Figma yet.</p>}
      {sections.map(s => (
        <section key={s.file} className="fig-s">
          {heads && heads[s.name] && <h2>{heads[s.name][0]}</h2>}
          <button className="fig-b" onClick={() => setZoom(s)} aria-label={`${s.name}, open at full size`} style={{ maxWidth: s.w }}>
            <span className="fig-c" style={heads && heads[s.name] ? { aspectRatio: `${s.w} / ${s.h - heads[s.name][1]}` } : undefined}><img src={'./' + s.file} width={s.w} height={s.h} alt={`${title}: ${s.name}`} loading="lazy" decoding="async" style={heads && heads[s.name] ? { marginTop: `-${heads[s.name][1] / s.w * 100}%` } : undefined} /></span>
          </button>
        </section>
      ))}
      {zoom && <div className="fig-z" role="dialog" aria-label={zoom.name} onClick={() => setZoom(null)}><img src={'./' + zoom.file} width={zoom.w} height={zoom.h} alt={zoom.name} /></div>}
    </article>
  )
}
