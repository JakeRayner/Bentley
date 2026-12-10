import React from 'react'
import { Icon } from '../icons.jsx'
import { NAV } from '../docs/nav.js'
const TILES = [
  ['Foundations', 'Colour, typography, logo, icons, tone, drive modes and materials.', '#/brand/colour', null],
  ['Components', 'Every button, input and control, in three themes.', '#/components/button', './img/web-torcal.jpg'],
  ['Examples', 'Whole screens for the car, the app and the web.', '#/examples', './deck/s/01.jpg'],
]
const THEMES = [['brand', 'Brand', 'App and web. Flat, light first, Bentley Green for action.', 'daylight', ''], ['car', 'In-car', 'The centre display. Dark glass, lit from above, one accent per drive mode.', 'bentley', ' hmi-stage glass-skin'], ['crystal', 'Crystal', 'The future direction. Cut, not frosted, with text on a solid plate.', 'bentley', ' crystal-skin']]
export default function Overview({ exp, setExp }) {
  return (
    <div className="home">
      <div className="home-hero" role="img" aria-label="The Bentley Torcal in light green, driving" style={{ backgroundImage: 'url(./img/web-hero.jpg)' }} />
      <section className="home-band">
        <h1>Bentley Design System</h1>
        <p>One system for the car, the app and the web. Foundations, components and examples, in three themes.</p>
      </section>
      <div className="home-tiles">
        {TILES.map(([t, d, h, im]) => (
          <a key={t} href={h} className={'home-tile' + (im ? '' : ' spec')} style={im ? { backgroundImage: `url(${im})` } : undefined}>
            {!im && <span className="specimen" aria-hidden="true"><span>Bentley Light</span><span style={{ fontWeight: 400 }}>Bentley Regular</span><span style={{ fontWeight: 600 }}>Bentley SemiBold</span><span className="x">Bentley Expanded</span></span>}
            <span className="tx"><b>{t}</b><span>{d}</span></span>
          </a>
        ))}
      </div>
      <article className="doc wide">
        <section className="sec"><h2>Three themes</h2>
          <p className="lead">The same components, drawn from the same tokens. Switch the whole site with the control at the top, or press G. Press L for light and dark.</p>
          <div className="duo three">
            {THEMES.map(([id, n, d, th, cls]) => (
              <div key={id} className={'duo-c' + (exp === id ? ' on' : '')}>
                <div className={'duo-stage' + cls} data-theme={th}>{id === 'car' && <div className="streaks" />}
                  <div className="duo-in"><label className="field"><span>Find a retailer</span><input placeholder="Town, postcode or city" readOnly /></label>
                    <div className="row"><span className="switch" role="img" aria-label="Toggle, on" aria-checked="true" /><span>Pre-condition the cabin</span></div>
                    <div className="row"><span className="btn primary">Create your own</span><span className="btn secondary">Compare</span></div></div>
                </div>
                <div className="duo-cap"><span><b>{n}</b><span>{d}</span></span><button className="ds-tb" aria-pressed={exp === id} onClick={() => setExp(id)}>{exp === id ? 'Showing' : 'Show'}</button></div>
              </div>
            ))}
          </div>
        </section>
        {NAV.slice(0, 2).map(([sec, gs]) => (
          <section className="sec" key={sec}><h2>{sec}</h2>
            <div className="idx">{gs.map(([g, items], k) => <div key={k}><h3>{g || 'Brand'}</h3><ul>{items.map(([p, l]) => <li key={p}><a href={'#' + p}>{l}<Icon name="arrowRight" size={16} /></a></li>)}</ul></div>)}</div>
          </section>
        ))}
      </article>
    </div>
  )
}
