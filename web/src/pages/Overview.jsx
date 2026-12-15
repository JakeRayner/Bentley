import React from 'react'
import './overview.css'
import { Icon } from '../icons.jsx'
import { NAV } from '../docs/nav.js'

// Home, as the Figma frame 525:2 (Home v3, light, 1440): the title and version beside a Bentley Green rule,
// six square entry tiles, the platforms, then resources. Each tile carries a small drawn graphic, not an icon:
// flat shapes, 1 px lines, fills from tokens. Every tile opens a page that is in the menu.
const sec = s => NAV.find(n => n[0] === s)
const first = s => sec(s)[1][0][1][0][0]
const FIGMA = 'https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26'
const BOOK = 'https://brand.bentley.co.uk/hub/516'

// Graphics. One family: a 1 px line in the text colour (.l), and three flat fills: Bentley Green (.a),
// Heritage White (.b) and the tile's own surface (.c). Drawn on whole pixels, shown at their real size.
const G = ({ w = 72, h = 48, children }) => <svg className="ov-gfx" width={w} height={h} viewBox={`0 0 ${w} ${h}`} fill="none" aria-hidden="true" focusable="false">{children}</svg>
const ART = {
  // Components: a few squares
  components: (
    <G>
      <rect className="l a" x="14.5" y="2.5" width="20" height="20" />
      <rect className="l" x="38.5" y="2.5" width="20" height="20" />
      <rect className="l" x="14.5" y="26.5" width="20" height="20" />
      <rect className="l b" x="38.5" y="26.5" width="20" height="20" />
    </G>
  ),
  // Colour: a palette of swatches
  colour: (
    <G>
      <rect className="a" x="8" y="4" width="14" height="40" />
      <rect className="b" x="22" y="4" width="14" height="40" />
      <rect className="w" x="36" y="4" width="14" height="40" />
      <rect className="k" x="50" y="4" width="14" height="40" />
      <path className="l" d="M22.5 4.5v39M36.5 4.5v39M50.5 4.5v39" />
      <rect className="l" x="8.5" y="4.5" width="55" height="39" />
    </G>
  ),
  // Typography: Aa in the Bentley typeface, on its baseline
  typography: (
    <G>
      <path className="l2" d="M6 40.5h60" />
      <text className="t" x="36" y="40" textAnchor="middle">Aa</text>
    </G>
  ),
  // Icon Library: a small grid of marks
  icons: (
    <G>
      <circle className="l" cx="12.5" cy="8.5" r="5" />
      <rect className="l a" x="23.5" y="3.5" width="10" height="10" />
      <path className="l" d="M39.5 13.5l5-10 5 10z" />
      <path className="l" d="M60.5 3.5v10M55.5 8.5h10" />
      <path className="l" d="M7.5 29.5l10-10M7.5 19.5l10 10" />
      <circle className="l b" cx="28.5" cy="24.5" r="5" />
      <rect className="l" x="39.5" y="19.5" width="10" height="10" />
      <path className="l" d="M60.5 19.5l5 5-5 5-5-5z" />
      <path className="l" d="M7.5 35.5h10M7.5 39.5h10M7.5 43.5h10" />
      <path className="l" d="M23.5 44.5a5 5 0 0 1 10 0zM28.5 34.5v5" />
      <circle className="l" cx="44.5" cy="39.5" r="5" /><circle className="l a" cx="44.5" cy="39.5" r="2" />
      <path className="l b" d="M55.5 34.5h10v10h-10z" /><path className="l" d="M55.5 44.5l10-10" />
    </G>
  ),
  // Layout: a measured width over a ruler
  layout: (
    <G>
      <rect className="b" x="12" y="3" width="32" height="8" />
      <path className="l2" d="M12.5 14.5v6M43.5 14.5v6M12.5 17.5h31" />
      <rect className="l" x="4.5" y="26.5" width="63" height="17" />
      <path className="l" d="M8.5 26.5v5M12.5 26.5v9M16.5 26.5v5M20.5 26.5v5M24.5 26.5v5M28.5 26.5v9M32.5 26.5v5M36.5 26.5v5M40.5 26.5v5M44.5 26.5v9M48.5 26.5v5M52.5 26.5v5M56.5 26.5v5M60.5 26.5v9M64.5 26.5v5" />
    </G>
  ),
  // Templates: device frames
  templates: (
    <G>
      <rect className="l" x="4.5" y="9.5" width="48" height="30" rx="2" />
      <path className="l" d="M9.5 15.5h14M9.5 19.5h9" />
      <rect className="l c" x="42.5" y="2.5" width="24" height="43" rx="4" />
      <rect className="a" x="46" y="8" width="17" height="12" />
      <path className="l" d="M46.5 24.5h16M46.5 28.5h10M51.5 41.5h6" />
    </G>
  ),
  // Platforms
  car: (
    <G w={56} h={40}>
      <path className="l" d="M3.5 28.5v-6l7-3 6-8h17l8 8 9 3v6z" />
      <path className="l" d="M10.5 19.5h31M25.5 11.5v8" />
      <circle className="l a" cx="14.5" cy="28.5" r="4" /><circle className="l a" cx="40.5" cy="28.5" r="4" />
      <path className="l2" d="M1 33.5h54" />
    </G>
  ),
  app: (
    <G w={56} h={40}>
      <rect className="l" x="17.5" y="1.5" width="21" height="37" rx="4" />
      <rect className="a" x="21" y="6" width="14" height="10" />
      <path className="l" d="M21.5 20.5h13M21.5 24.5h8M25.5 34.5h5" />
    </G>
  ),
  website: (
    <G w={56} h={40}>
      <rect className="l" x="4.5" y="4.5" width="47" height="31" />
      <path className="l" d="M4.5 11.5h47M8.5 8h10" />
      <rect className="a" x="8" y="15" width="18" height="17" />
      <path className="l" d="M30.5 17.5h17M30.5 21.5h17M30.5 25.5h10" />
    </G>
  ),
}
const TILES = [
  // every tile opens a page that is in the menu
  { t: 'Core Components', g: 'components', h: '#' + first('Core Components') },
  { t: 'Colour', g: 'colour', h: '#/foundations/colour' },
  { t: 'Typography', g: 'typography', h: '#/foundations/typography' },
  { t: 'Icon Library', g: 'icons', h: '#/foundations/icons' },
  { t: 'Layout', g: 'layout', h: '#/foundations/layout' },
  { t: 'Templates', g: 'templates', h: '#/examples/templates' },
]
const PLATFORMS = [
  { t: 'Car', g: 'car', h: '#/prototype/in-car' },
  { t: 'App', g: 'app', h: '#/prototype/app' },
  { t: 'Website', g: 'website', h: '#/prototype/web' },
]
const RES = [
  { t: 'Figma Library', h: FIGMA },
  { t: 'Brand Book', h: BOOK },
  { t: 'Themes', h: '#/foundations/themes', own: true },
  { t: 'Brand Book Audit', h: '#/foundations/brand-book-audit', own: true },
  { t: 'Presentation', h: '#/deck', own: true },
]

export default function Overview() {
  return (
    <div className="ov">
      <div className="ov-bg" aria-hidden="true"><span className="ov-car" style={{ backgroundImage: 'url(./img/home-car.jpg)' }} /><span className="ov-shade" /></div>
      <div className="ov-in">
        <header className="ov-head">
          <h1>Bentley<br />Design System</h1>
          <p className="ov-ver">Version 0.1</p>
        </header>
        <nav className="ov-grid" aria-label="Sections">
          {TILES.map(x => <a key={x.t} className="ov-g ov-tile" href={x.h}><span className="ov-art">{ART[x.g]}</span><h2>{x.t}</h2></a>)}
        </nav>
        <section className="ov-sec" aria-labelledby="ov-pl">
          <h2 className="ov-h" id="ov-pl">Platforms</h2>
          <div className="ov-rows">{PLATFORMS.map(x => <a key={x.t} className="ov-g ov-row" href={x.h}><span className="ov-ri">{ART[x.g]}</span><h3>{x.t}</h3><span className="ov-go" aria-hidden="true"><Icon name="arrowRight" size={16} /></span></a>)}</div>
        </section>
        <section className="ov-sec ov-res" aria-labelledby="ov-rs">
          <h2 className="ov-h" id="ov-rs">Resources</h2>
          <ul>{RES.map(x => <li key={x.t}><a href={x.h} {...(x.own ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{x.t}<Icon name="arrowRight" size={14} /></a></li>)}</ul>
        </section>
      </div>
    </div>
  )
}
