// Surfaces: what everything sits on. Two modes (16 Dec, late): Light (paper, the brand) and Dark (glass on black).
// Reduce transparency is a switch inside Dark: the same components, flat (#040404 canvas, #121212 surfaces, no blur).
// Each has its background, card and raised card, then Examples: the same screen of design system components on it.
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
// Reduce transparency: Dark, flattened. Not a theme: a switch inside Dark (iOS Reduce Transparency, the Android
// equivalent, or the HMI setting for people who prefer it). No blur, no transparency.
const BRAND_BLACK = [
  ['background', 'Background', 'Plain black, no light streaks', [['Fill', '--rt-canvas', '#040404']]],
  ['card', 'Card', 'Tiles, widgets, cards: solid', [['Fill', '--rt-surface', '#121212'], ['Edge', '--rt-edge', '#FFFFFF 10%, 1 px']]],
  ['raised', 'Card Raised', 'Sheets, menus, toasts: solid', [['Fill', '--rt-surface-raised', '#1C1C1C'], ['Blur', 'none', 'no blur, no transparency']]],
]
// Dark: the glass, the car today and the app in dark mode. Aligned to the widget library (Figma 712:1524).
const GLASS = [
  ['Background', 'Black, lit by light streaks in the mood colour', [['Fill', '--surface-canvas', '#040404'], ['Light', '--accent-glow', 'mode colour, blurred streaks']]],
  ['Card', 'Tiles, widgets, cards, bars', [['Fill', '--glass-fill', '#040404 22%'], ['Sheen', '--glass-sheen-top', '#FFFFFF 7.5% to 2%'], ['Blur', 'backdrop-filter', '24, saturate 140%'], ['Top edge', '--glass-specular', '#FFFFFF 14%, 1 px'], ['Outline', '--glass-outline', 'none, 10% at most']]],
  ['Card Raised', 'Toasts, alerts, sheets', [['Fill', '--glass-tint-dark', '#040404 62% to 48%'], ['Top edge', '--glass-specular', '#FFFFFF 14%, 1 px']]],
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
        <h2>Light</h2>
        <p className="sf-lead">Bentley Green and Heritage White on white. Paper with a soft shadow. You get this when the phone is in light mode.</p>
        <Brand list={BRAND_WHITE} theme="daylight" />
        <h4 className="sf-name sf-ex">Examples</h4>
        <SurfaceDemo surface="white" />
      </section>
      <section className="bd-sec">
        <h2>Dark</h2>
        <p className="sf-lead">The shiny dark glass on black: how the car looks today, and the app when the phone is in dark mode. A subtle black fill, background blur, a soft sheen and a bright top edge, over light streaks. The Curation mood lights the streaks; it never changes legibility.</p>
        <GlassSet mode={mode} />
        <h4 className="sf-name sf-ex">Examples</h4>
        <div className="pp-bar sf-bar"><div className="pp-seg" role="group" aria-label="Drive mode">{MODES.map(([id, l]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{l}</button>)}</div></div>
        <SurfaceDemo surface="glass" mode={mode} />
      </section>
      <section className="bd-sec">
        <h2>Dark, reduce transparency</h2>
        <p className="sf-lead">Not a theme: a switch inside Dark. The same components, flat: a plain black #040404 canvas, #121212 solid surfaces, no blur, no transparency. It appears when someone turns on Reduce Transparency (iOS Accessibility, Display and Text Size; Android has a similar option), and the HMI offers it as a setting for people who prefer it.</p>
        <Brand list={BRAND_BLACK} theme="bentley" />
        <h4 className="sf-name sf-ex">Examples</h4>
        <SurfaceDemo surface="black" />
      </section>
    </article>
  )
}
