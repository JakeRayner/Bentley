// Colour: the Figma board "01 Colour" (light 219:29993, dark 381:21045) as live swatches, then Surfaces (285:31773).
import React, { useEffect, useRef, useState } from 'react'
import './board.css'
import './Colour.css'

const PRIMARY = [
  ['Bentley Green', '#183319'],
  ['Heritage White', '#DCD8C0'],
  ['White', '#FFFFFF'],
  ['Black', '#040404'],
]
// [name, hex, tag shown on the swatch, tag colour]
const SHADES = [
  ['Bentley Green scale', [
    ['Green 50', '#EFF8EF'], ['Green 100', '#D9EAD9'], ['Green 200', '#B7D4B7'], ['Green 300', '#8AB18A'],
    ['Green 400', '#628D62'], ['Green 500', '#466F47'], ['Green 600', '#345734'], ['Green 700', '#254325'],
    ['Green 800', '#183319', 'Bentley Green', 'var(--c-core-white)'], ['Green 900', '#0F2210'], ['Green 950', '#071307'],
  ]],
  ['Whites and Heritage', [
    ['White', '#FFFFFF'], ['Heritage 50', '#FBFAF5'], ['Heritage 100', '#F1EFE3'],
    ['Heritage 200', '#DCD8C0', 'Heritage White', 'var(--c-core-black)'], ['Heritage 300', '#C2BEAA'],
  ]],
  ['Greys', [
    ['Heritage 400', '#A19F90'], ['Heritage 500', '#7D7B6F'], ['Heritage 600', '#5D5B52'], ['Heritage 700', '#414039'],
  ]],
  ['Mono', [
    ['Black (ink 0)', '#040404'], ['Ink 50', '#0F0E0B'], ['Ink 100', '#181714'],
    ['Ink 200', '#21201D'], ['Ink 300', '#2C2B28'], ['Ink 400', '#393835'],
  ]],
]
const STATUS = [
  ['Dark', 'dark', [['Red', '#F2453D'], ['Yellow', '#FFB020'], ['Green', '#3FCF6E'], ['Blue', '#3D7DFF'], ['White', '#FFFFFF']]],
  ['Light', 'light', [['Red', '#D32021'], ['Yellow', '#946300'], ['Green', '#007D38'], ['Blue', '#2563E3'], ['Ink', '#040404']]],
]

// Surfaces: the Figma board "E Materials" (285:31773, frames Dark and Daylight) as live specimens.
// Each specimen is a small page with the card that sits on it. The page and the card are filled from the tokens
// themselves, inside the theme they belong to, and the values under each one are read back from the page.
// page / card: [name, token, value]. A value with a second token is a top to bottom blend.
const SURFACES = [
  ['Light', 'daylight', [
    { id: 'paper', name: 'Paper', use: 'Cards and tiles on white', page: ['White', '--surface-canvas', '#FFFFFF'], card: ['White, soft shadow', '--surface-canvas', '#FFFFFF'] },
    { id: 'flat', name: 'Flat', use: 'App screens', page: ['Heritage 50', '--c-core-heritage-50', '#FBFAF5'], card: ['White, no shadow', '--surface-canvas', '#FFFFFF'] },
    { id: 'paper-raised', name: 'Paper raised', use: 'Sheets, menus, toasts on white', page: ['White', '--surface-canvas', '#FFFFFF'], card: ['White, deep shadow', '--surface-overlay', '#FFFFFF'] },
  ]],
  ['Dark', 'bentley', [
    { id: 'raised', name: 'Raised', page: ['Black', '--surface-canvas', '#040404'], card: ['Ink 100', '--surface-raised', '#181714'] },
    { id: 'overlay', name: 'Overlay', page: ['Black', '--surface-canvas', '#040404'], card: ['Ink 200', '--surface-overlay', '#21201D'] },
    { id: 'sunken', name: 'Sunken', page: ['Black', '--surface-canvas', '#040404'], card: ['Ink 50', '--surface-sunken', '#0F0E0B'] },
  ]],
  ['In-Car', 'bentley', [
    { id: 'background', name: 'Background', use: 'HMI, Kombi, dark app', lit: true, page: ['Black, mode light', '--surface-canvas', '#040404'] },
    { id: 'stage', name: 'Stage', use: 'For a car asset: Home, app hero, configurator, web', page: ['Black, light cast', '--surface-canvas', '#040404'] },
    { id: 'glass', name: 'Glass', use: 'Tiles, cards, widgets, glass buttons, bars', lit: true, page: ['Background', '--surface-canvas', '#040404'], card: ['Glass', '--glass-tint-top', '#FFFFFF 7%', '--glass-tint-bottom', '#FFFFFF 2%'] },
    { id: 'glass-raised', name: 'Glass raised', use: 'Toast, alert, notification, sheets & modals', lit: true, page: ['Background', '--surface-canvas', '#040404'], card: ['Glass raised', '--glass-tint-strong', '#FFFFFF 16%', '--glass-tint-top', '#FFFFFF 7%'] },
    { id: 'accent', name: 'Accent', use: 'Selected Segment and Primary Button', page: ['Black', '--surface-canvas', '#040404'], card: ['Accent', '--accent-neon-start', '#FFFFFF', '--accent-neon-end', '#C9CDD3'] },
    { id: 'accent-flat', name: 'Accent flat', use: 'App, web and watch selections', page: ['Black', '--surface-canvas', '#040404'], card: ['Accent flat', '--accent-strong', '#E6E8EB'] },
    { id: 'accent-glow', name: 'Accent + Glow', use: 'Super Primary Action, elevated above primary', page: ['Black', '--surface-canvas', '#040404'], card: ['Accent, glow', '--accent-neon-start', '#FFFFFF', '--accent-glow', '#F2F4F7'] },
    { id: 'highlight', name: 'Highlight', use: 'Selected cell, menu row, tab', page: ['Black', '--surface-canvas', '#040404'], card: ['Highlight', '--accent-glow', '#F2F4F7'] },
  ]],
]
// #rrggbbaa reads as the colour and its opacity
const show = v => { const x = v.trim().toUpperCase(); return /^#[0-9A-F]{8}$/.test(x) ? x.slice(0, 7) + ' ' + Math.round(parseInt(x.slice(7), 16) / 2.55) + '%' : x }
function Surface({ s, theme }) {
  const box = useRef(null)
  const [live, setLive] = useState({})
  // the values shown are the ones the specimen is drawn with
  useEffect(() => {
    const cs = getComputedStyle(box.current), out = {}
    for (const row of [s.page, s.card]) if (row) for (const t of [row[1], row[3]]) if (t) { const v = cs.getPropertyValue(t); if (v.trim()) out[t] = show(v) }
    setLive(out)
  }, [s])
  const Row = ({ k, row }) => (
    <div className="col-sf-row">
      <dt>{k}</dt>
      <dd>
        <span className="col-sf-n">{row[0]}</span>
        <span className="col-sf-t"><code>{row[1]}</code><span>{live[row[1]] || row[2]}</span></span>
        {row[3] && <span className="col-sf-t"><code>{row[3]}</code><span>{live[row[3]] || row[4]}</span></span>}
      </dd>
    </div>
  )
  return (
    <li className="col-sf">
      <div ref={box} className={'col-sf-page col-sf-' + s.id + (s.lit ? ' col-sf-lit' : '')} data-theme={theme} aria-hidden="true">
        <span className="col-sf-k">Page</span>
        {s.card && <div className="col-sf-card"><span className="col-sf-k">Card</span></div>}
      </div>
      <h4 className="col-sf-name">{s.name}</h4>
      {s.use && <p className="col-sf-use">{s.use}</p>}
      <dl className="col-sf-tok">
        <Row k="Page" row={s.page} />
        {s.card && <Row k="Card" row={s.card} />}
      </dl>
    </li>
  )
}

function Swatch({ name, hex, tag, tagColour }) {
  const edge = hex === '#FFFFFF' ? ' col-white' : hex === '#040404' ? ' col-black' : ''
  return (
    <li className="col-item">
      <div className={'col-sw' + edge} style={{ background: hex }} aria-hidden="true">
        {tag && <span className="col-tag" style={{ color: tagColour }}>{tag}</span>}
      </div>
      <p className="col-cap"><span className="col-name">{name}</span><span className="col-hex">{hex}</span></p>
    </li>
  )
}

export default function Colour() {
  return (
    <article className="bd col">
      <header><h1>Colour</h1></header>

      <section className="bd-sec">
        <h2>Primary Colours</h2>
        <ul className="col-row col-primary">
          {PRIMARY.map(([name, hex]) => <Swatch key={name} name={name} hex={hex} />)}
        </ul>
      </section>

      <section className="bd-sec">
        <h2>Shades</h2>
        <div className="col-groups">
          {SHADES.map(([label, list]) => (
            <div key={label} className="col-group">
              <h3 className="col-lab">{label}</h3>
              <ul className="col-row col-shade">
                {list.map(([name, hex, tag, tagColour]) => <Swatch key={name} name={name} hex={hex} tag={tag} tagColour={tagColour} />)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bd-sec">
        <h2>Status and Telltales</h2>
        <div className="col-status">
          {STATUS.map(([label, mode, list]) => (
            <div key={mode} className={'col-panel col-panel-' + mode}>
              <h3 className="col-lab">{label}</h3>
              <ul className="col-row col-tell">
                {list.map(([name, hex]) => <Swatch key={name} name={name} hex={hex} />)}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="bd-sec">
        <h2>Surfaces</h2>
        <div className="col-groups">
          {SURFACES.map(([label, theme, list]) => (
            <div key={label} className="col-group col-sf-group">
              <h3 className="col-lab">{label}</h3>
              <ul className="col-sfs">
                {list.map(s => <Surface key={s.id} s={s} theme={theme} />)}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </article>
  )
}
