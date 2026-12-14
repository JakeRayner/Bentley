// Colour: the Figma board "01 Colour" (light 219:29993, dark 381:21045) as live swatches. Surfaces have their own page (Surfaces.jsx).
import React from 'react'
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

    </article>
  )
}
