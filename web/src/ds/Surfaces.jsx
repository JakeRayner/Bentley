// Surfaces: what everything sits on. Brand in white and in black, the in-car surfaces, then the two new directions
// for the car and app screens: Bentley Knurled (the textured field with embossed cards) and Bentley Glass (solid light).
// Each surface is a small page with the card that sits on it, drawn from the tokens, with its token and value underneath.
import React, { useState } from 'react'
import './board.css'
import './Colour.css'
import './CutLight.css'
import './CutLight.page.css'
import './Surfaces.css'
import { Tone, FacetField, Emboss, Ambient, SolidLight } from './CutLight.kit.jsx'
import { TOGETHER, Together } from './CutLight.jsx'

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
const IN_CAR = [
  ['background', 'Background', 'HMI and Kombi', [['Fill', '--surface-canvas', '#040404'], ['Light', '--accent-glow', 'mode colour 70% to 24%']]],
  ['stage', 'Stage', 'Under a car render', [['Fill', '--surface-canvas', '#040404'], ['Light', '--accent-glow', 'cast 70%, floor 70%']]],
  ['glass', 'Glass', 'Tiles, widgets, bars, buttons', [['Fill', '--glass-tint-top', '#FFFFFF 7% to 2%'], ['Blur', '--blur-md', '24']]],
  ['glass-raised', 'Glass Raised', 'Toasts, alerts, sheets', [['Fill', '--glass-tint-dark', '#040404 62% to 48%'], ['Over', '--glass-tint-strong', '#FFFFFF 16% to 7%']]],
]
const KNURLED = {
  dark: [
    ['Background', 'The knurled field', [['Fill', '--kn-background', '#050505'], ['Facets', '--kn-facet', '#FFFFFF 4% to 10%']]],
    ['Card', 'Raised out of the field', [['Fill', '--kn-card', '#0A0A0A'], ['Emboss', '--kn-emboss', '8 8 24 #000 70%, -4 -4 16 #FFF 7%']]],
    ['Card Raised', 'Focal card, sheets', [['Fill', '--kn-card-raised', '#0E0E0E'], ['Emboss', '--kn-emboss-raised', '16 16 40 #000 80%, -6 -6 22 #FFF 9%']]],
  ],
  light: [
    ['Background', 'The knurled field', [['Fill', '--kn-background', '#F1F0EC'], ['Facets', '--kn-facet', '#000000 3% to 7%']]],
    ['Card', 'Raised out of the field', [['Fill', '--kn-card', '#F6F5F2'], ['Emboss', '--kn-emboss', '10 10 30 #000 12%, -8 -8 24 #FFF']]],
    ['Card Raised', 'Focal card, sheets', [['Fill', '--kn-card-raised', '#FAF9F7'], ['Emboss', '--kn-emboss-raised', '18 18 48 #000 16%, -12 -12 32 #FFF']]],
  ],
}
const GLASS = {
  dark: [
    ['Background', 'Lit by the drive mode', [['Fill', '--gl-background', '#050505'], ['Wash', '--gl-wash', 'mode colour 40%']]],
    ['Card', 'Quiet blocks', [['Fill', '--gl-card', '#FFFFFF 8%, blur 60'], ['Light', '--gl-glow-quiet', 'mode colour 20%']]],
    ['Card Raised', 'The one focal block', [['Fill', '--gl-card-raised', '#FFFFFF 8%, blur 60'], ['Light', '--gl-glow', 'mode colour 38%']]],
  ],
  light: [
    ['Background', 'Lit by the drive mode', [['Fill', '--gl-background', '#FFFFFF'], ['Wash', '--gl-wash', 'mode colour 36%']]],
    ['Card', 'Quiet blocks', [['Fill', '--gl-card', '#FFFFFF 62%, blur 60'], ['Light', '--gl-glow-quiet', 'mode colour 18%']]],
    ['Card Raised', 'The one focal block', [['Fill', '--gl-card-raised', '#FFFFFF 62%, blur 60'], ['Light', '--gl-glow', 'mode colour 52%']]],
  ],
}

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

// The two directions: background, card and raised card, dark and light
function Direction({ kind, sets, mode }) {
  return (
    <div className="sf-dir">
      {['dark', 'light'].map(t => (
        <div key={t} className="sf-tone">
          <h3 className="sf-lab">{t === 'dark' ? 'Dark' : 'Light'}</h3>
          <ul className="sf-grid">
            {sets[t].map(([name, use, rows], i) => (
              <li key={name} className="sf-item">
                <Tone dark={t === 'dark'} mode={mode} className="sf-page sf-cl" aria-hidden="true">
                  {kind === 'knurled' ? (
                    <FacetField className="sf-fill">{i > 0 && <Emboss className={'sf-card' + (i === 2 ? ' is-raised' : '')} />}</FacetField>
                  ) : (
                    <Ambient className="sf-fill">{i > 0 && <SolidLight quiet={i === 1} className="sf-card" />}</Ambient>
                  )}
                </Tone>
                <Info name={name} use={use} rows={rows} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  )
}

const MODES = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']]
export default function Surfaces({ shellLight }) {
  const [mode, setMode] = useState('sport')
  const knurled = TOGETHER.find(t => t.id === 'emboss'), glass = TOGETHER.find(t => t.id === 'lightrim')
  return (
    <article className="bd sf" data-cl-mode={mode}>
      <header><h1>Surfaces</h1></header>

      <section className="bd-sec">
        <h2>White Brand</h2>
        <Brand list={BRAND_WHITE} theme="daylight" />
      </section>
      <section className="bd-sec">
        <h2>Black Brand</h2>
        <Brand list={BRAND_BLACK} theme="bentley" />
      </section>
      <section className="bd-sec">
        <h2>In-Car</h2>
        <Brand list={IN_CAR} theme="bentley" lit />
      </section>

      <section className="bd-sec sf-new">
        <h2>Bentley Knurled</h2>
        <p className="sf-lead">New direction for the car and app screens. A knurled field, with flat cards raised out of it and pressed in when selected.</p>
        <Together t={{ ...knurled, name: 'In Use' }} shellLight={shellLight} mode={mode} setMode={setMode} />
        <Direction kind="knurled" sets={KNURLED} mode={mode} />
      </section>

      <section className="bd-sec sf-new">
        <h2>Bentley Glass</h2>
        <p className="sf-lead">New direction for the car and app screens. Solid blocks of frosted glass, lit from within by the drive mode. One focal block, the rest quieter.</p>
        <Together t={{ ...glass, name: 'In Use' }} shellLight={shellLight} mode={mode} setMode={setMode} />
        <Direction kind="glass" sets={GLASS} mode={mode} />
      </section>
    </article>
  )
}
