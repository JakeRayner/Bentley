// Surfaces: what everything sits on. Two modes (16 Dec, late): Light (paper, the brand) and Dark (glass on black).
// Reduce transparency is a switch inside Dark: the same components, flat (#040404 canvas, #121212 surfaces, no blur).
// Each has its background, card and raised card, then Examples: the same screen of design system components on it.
// Each surface is a small page with the card that sits on it, drawn from the tokens, with its token and value underneath.
import React from 'react'
import './board.css'
import './Colour.css'
import './CutLight.css'
import './CutLight.page.css'
import './Surfaces.css'

// [id, name, use, rows: [label, token, value]]
const BRAND_WHITE = [
  ['background', 'Background', 'Pages and screens', [['Fill', '--surface-canvas', '#FFFFFF']]],
  ['heritage', 'Background, Heritage 50', 'Only where white cards need to show', [['Fill', '--c-core-heritage-50', '#FBFAF5']]],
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
// Dark: the dark infotainment style. Cards are Jake's dark widget style (Figma 712:1524 and NEW DESIGNS).
const GLASS = [
  ['Example box', 'A plain black box that holds examples on a page (Figma 860:4589). Never a background image inside a box', [['Fill', '--surface-canvas', '#040404']]],
  ['Background', 'The dark infotainment background: black with a soft fall of light from above (Figma 1038:204409)', [['Fill', '--surface-canvas', '#040404'], ['Image', 'ds/dark/menu-bg.jpg', 'Torcal / Light background']]],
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
            <div className={'col-sf-page sf-page ' + page} data-theme={theme} aria-hidden="true" style={id === 'heritage' ? { background: 'var(--c-core-heritage-50,#FBFAF5)' } : undefined}>
              {id !== 'background' && id !== 'heritage' && id !== 'stage' && <div className="col-sf-card" />}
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
function GlassSet() {
  return (
    <ul className="sf-grid">
      {GLASS.map(([name, use, rows], i) => (
        <li key={name} className="sf-item">
          <div className={'sf-page ' + (i === 0 ? 'sf-black' : 'sf-dk')} data-theme="bentley" aria-hidden="true">{i > 1 && <div className={'sf-dk-card' + (i === 3 ? ' is-raised' : '')} />}</div>
          <Info name={name} use={use} rows={rows} />
        </li>
      ))}
    </ul>
  )
}

const MODES = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']]
export default function Surfaces() {
  // 17 Dec (Jake): surfaces only, Light and Dark: the backgrounds and the tiles. No widgets, no examples.
  return (
    <article className="bd sf">
      <header><h1>Surfaces</h1></header>
      <section className="bd-sec">
        <h2>Light</h2>
        <p className="sf-lead">Bentley Green and Heritage White on white. White cards with a soft shadow. Heritage 50 is the page background only where white cards need to show.</p>
        <Brand list={BRAND_WHITE} theme="daylight" />
      </section>
      <section className="bd-sec">
        <h2>Dark</h2>
        <p className="sf-lead">The car look. The dark infotainment background is the page background; boxes that hold examples are plain black; tiles and cards are the dark widget style: a subtle black fill, a soft sheen and a bright top edge. With Reduce transparency on, the same tiles go flat: #121212 on #040404.</p>
        <GlassSet />
      </section>
    </article>
  )
}
