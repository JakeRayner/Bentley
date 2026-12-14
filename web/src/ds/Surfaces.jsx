// Surfaces: what everything sits on. Three surfaces, one per mode: White, Black and Glass (black only).
// Each has its background, card and raised card, then In Use: the same screen of design system components on it.
// Each surface is a small page with the card that sits on it, drawn from the tokens, with its token and value underneath.
import React, { useState } from 'react'
import './board.css'
import './Colour.css'
import './CutLight.css'
import './CutLight.page.css'
import './Surfaces.css'
import { Tone, Ambient, SolidLight } from './CutLight.kit.jsx'
import SurfaceDemo from './SurfaceDemo.jsx'

// [id, name, use, rows: [label, token, value]]
const BRAND_WHITE = [
  ['background', 'Background', 'Pages and screens', [['Fill', '--surface-canvas', '#FFFFFF']]],
  ['card', 'Card', 'Cards and tiles', [['Fill', '--surface-canvas', '#FFFFFF'], ['Shadow', '--elevation-1', '0 1 2 #040404 3%, 0 8 24 #040404 5%']]],
  ['raised', 'Card Raised', 'Sheets, menus, toasts', [['Fill', '--surface-overlay', '#FFFFFF'], ['Shadow', '--elevation-2', '0 2 4 #040404 3%, 0 16 48 #040404 7%']]],
]
const BRAND_BLACK = [
  ['background', 'Background', 'Pages and screens', [['Fill', '--surface-canvas', '#040404']]],
  ['card', 'Card', 'Cards and tiles', [['Fill', '--surface-raised', '#181714']]],
  ['raised', 'Card Raised', 'Sheets, menus, toasts', [['Fill', '--surface-overlay', '#21201D']]],
]
const GLASS = [
  ['Background', 'Black, lit by the drive mode', [['Fill', '--gl-background', '#050505'], ['Haze', '--gl-wash', 'mode colour, blur 80']]],
  ['Card', 'Quiet blocks', [['Fill', '--gl-card', '#FFFFFF 8%, blur 60'], ['Light', '--gl-glow-quiet', 'mode colour 20%']]],
  ['Card Raised', 'The one focal block', [['Fill', '--gl-card-raised', '#FFFFFF 8%, blur 60'], ['Light', '--gl-glow', 'mode colour 38%'], ['Edge', '--gl-rim', '#FFFFFF 10%']]],
]

function Info({ name, use, rows }) {
  return (
    <>
      <h4 className="sf-name">{name}</h4>
      {use && <p className="sf-use">{use}</p>}
      <dl className="sf-tok">
        {rows.map(([k, t, v]) => <div key={k} className="sf-row"><dt>{k}</dt><dd><code>{t}</code><span>{v}</span></dd></div>)}
      </dl>
    </>
  )
}

// Brand and in-car: the Colour page specimens (col-sf-*), drawn in their own theme
function Brand({ list, theme, lit }) {
  return (
    <ul className="sf-grid">
      {list.map(([id, name, use, rows]) => {
        const cls = { background: '', card: 'col-sf-paper', raised: 'col-sf-paper-raised' }[id]
        const dark = theme !== 'daylight'
        const page = lit ? 'col-sf-' + id + (id !== 'stage' ? ' col-sf-lit' : '') : dark ? (id === 'raised' ? 'col-sf-overlay' : '') : cls
        return (
          <li key={id} className="sf-item">
            <div className={'col-sf-page sf-page ' + page} data-theme={theme} aria-hidden="true">
              {id !== 'background' && id !== 'stage' && <div className="col-sf-card" />}
              {id === 'stage' && <img className="sf-car" src="./ds/incar/car-front.webp" alt="" />}
            </div>
            <Info name={name} use={use} rows={rows} />
          </li>
        )
      })}
    </ul>
  )
}

// Glass: black only. Background, card and raised card.
function GlassSet({ mode }) {
  return (
    <ul className="sf-grid">
      {GLASS.map(([name, use, rows], i) => (
        <li key={name} className="sf-item">
          <Tone dark mode={mode} className="sf-page sf-cl" aria-hidden="true">
            <Ambient className="sf-fill">{i > 0 && <SolidLight quiet={i === 1} className="sf-card" />}</Ambient>
          </Tone>
          <Info name={name} use={use} rows={rows} />
        </li>
      ))}
    </ul>
  )
}

const MODES = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']]
export default function Surfaces() {
  const [mode, setMode] = useState('bentley')
  return (
    <article className="bd sf" data-cl-mode={mode}>
      <header><h1>Surfaces</h1></header>
      <section className="bd-sec">
        <h2>White</h2>
        <Brand list={BRAND_WHITE} theme="daylight" />
        <h3 className="sf-h3">In Use</h3>
        <SurfaceDemo surface="white" />
      </section>
      <section className="bd-sec">
        <h2>Black</h2>
        <Brand list={BRAND_BLACK} theme="bentley" />
        <h3 className="sf-h3">In Use</h3>
        <SurfaceDemo surface="black" />
      </section>
      <section className="bd-sec">
        <h2>Glass</h2>
        <p className="sf-lead">Glass is black only. Frosted blocks on a black field, lit from behind by the drive mode.</p>
        <GlassSet mode={mode} />
        <h3 className="sf-h3">In Use</h3>
        <div className="pp-bar sf-bar"><div className="pp-seg" role="group" aria-label="Drive mode">{MODES.map(([id, l]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{l}</button>)}</div></div>
        <SurfaceDemo surface="glass" mode={mode} />
      </section>
    </article>
  )
}
