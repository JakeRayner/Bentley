import React from 'react'
import './overview.css'
import { Icon } from '../icons.jsx'
import { NAV } from '../docs/nav.js'

// Landing page: the title and version, the entry points as frosted glass tiles, the platforms, then resources.
// Behind it all, the Torcal (still from Bentley's launch film), blurred.
const sec = s => NAV.find(n => n[0] === s)
const first = s => sec(s)[1][0][1][0][0]
const FIGMA = 'https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26'
const BOOK = 'https://brand.bentley.co.uk/hub/516'
const TILES = [
  // every tile opens a page that is in the menu
  { t: 'Components', i: 'grid', h: '#' + first('Components') },
  { t: 'Colour', i: 'sun', h: '#/foundations/colour' },
  { t: 'Typography', i: 'menu', h: '#/foundations/typography' },
  { t: 'Icon Library', i: 'bell', h: '#/foundations/icons' },
  { t: 'Layout and Frames', i: 'sliders', h: '#/foundations/layout' },
  { t: 'Templates', i: 'home', h: '#/examples/templates' },
]
const PLATFORMS = [
  { t: 'In-Car', i: 'car', h: '#/prototype/in-car' },
  { t: 'App', i: 'smartphone', h: '#/prototype/app' },
  { t: 'Website', i: 'wifi', h: '#/prototype/web' },
]
const RES = [
  { t: 'Figma Library', h: FIGMA },
  { t: 'Brand Book', h: BOOK },
  { t: 'Presentation', h: '#/deck', own: true },
]
const Go = () => <span className="ov-go" aria-hidden="true"><Icon name="arrowRight" size={16} /></span>

export default function Overview() {
  return (
    <div className="ov">
      <div className="ov-bg" aria-hidden="true"><span className="ov-car" style={{ backgroundImage: "url(./img/home-car.jpg)" }} /><span className="ov-shade" /></div>
      <div className="ov-in">
        <header className="ov-head">
          <h1>Bentley<br />Design System</h1>
          <p className="ov-ver">Version 0.1</p>
        </header>
        <nav className="ov-grid" aria-label="Sections">
          {TILES.map(x => <a key={x.t} className="ov-g ov-tile" href={x.h}><span className="ov-art"><Icon name={x.i} size={56} /></span><h2>{x.t}</h2><Go /></a>)}
        </nav>
        <section aria-labelledby="ov-pl">
          <h2 className="ov-h" id="ov-pl">Platforms</h2>
          <div className="ov-rows">{PLATFORMS.map(x => <a key={x.t} className="ov-g ov-row" href={x.h}><span className="ov-ri"><Icon name={x.i} size={40} /></span><h3>{x.t}</h3><Go /></a>)}</div>
        </section>
        <section className="ov-res" aria-labelledby="ov-rs">
          <h2 className="ov-h" id="ov-rs">Resources</h2>
          <ul>{RES.map(x => <li key={x.t}><a href={x.h} {...(x.own ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{x.t}<Icon name="arrowRight" size={14} /></a></li>)}</ul>
        </section>
      </div>
    </div>
  )
}
