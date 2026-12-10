import React from 'react'
import { Icon } from '../icons.jsx'
const TILES = [
  ['Shared foundation', 'Tokens, colour, type, logo, icons and tone. One source for both expressions.', '#/tokens', null],
  ['Brand expression', 'The app and the web, in light and dark, on the brand book.', '#/components/button', './img/web-torcal.jpg'],
  ['Glass expression', 'The in-car interface: dark glass that carries the same type, colour and tone.', '#/hmi/drive-modes', './deck/s/01.jpg'],
  ['Today', 'Two visual languages that do not talk to each other.', '#/today', './img/today-car.jpg'],
  ['Directions', 'Three ways the app could take on the car’s material, and the one to choose.', '#/directions', './deck/s/05.jpg'],
  ['Prototypes', 'In-car, app and website, with the presentation.', '#/prototype/in-car', './deck/s/10.jpg'],
]
export default function Overview({ exp, setExp }) {
  return (
    <div className="home">
      <div className="home-hero" role="img" aria-label="The Bentley Torcal in light green, driving" style={{ backgroundImage: 'url(./img/web-hero.jpg)' }} />
      <section className="home-band">
        <h1>Bentley Design System</h1>
        <p>One system, two expressions. A shared foundation, a Brand expression for the app and the web, and a Glass expression for the car.</p>
      </section>
      <div className="home-tiles">
        {TILES.map(([t, d, h, im]) => (
          <a key={t} href={h} className={'home-tile' + (im ? '' : ' spec')} style={im ? { backgroundImage: `url(${im})` } : undefined}>
            {!im && <span className="specimen" aria-hidden="true"><span>Bentley Light</span><span style={{ fontWeight: 400 }}>Bentley Regular</span><span style={{ fontWeight: 600 }}>Bentley SemiBold</span><span className="x">Bentley Expanded</span></span>}
            <span className="tx"><b>{t}</b><span>{d}</span></span>
          </a>
        ))}
      </div>
      <article className="doc">
        <section className="sec"><h2>One system, two expressions</h2>
          <p className="lead">The same button, input and toggle, drawn from the same tokens. Switch the whole site between the two with the control at the top, or press G.</p>
          <div className="duo">
            {[['brand', 'Brand', 'App and web. Flat, light first, Bentley Green for action.', 'daylight', ''], ['glass', 'Glass', 'In-car. Dark glass, lit from above, one accent per drive mode.', 'bentley', ' hmi-stage glass-skin']].map(([id, n, d, th, cls]) => (
              <div key={id} className={'duo-c' + (exp === id ? ' on' : '')}>
                <div className={'duo-stage' + cls} data-theme={th}>{id === 'glass' && <div className="streaks" />}
                  <div className="duo-in"><label className="field"><span>Find a retailer</span><input placeholder="Town, postcode or city" readOnly /></label>
                    <div className="row"><span className="switch" role="img" aria-label="Toggle, on" aria-checked="true" /><span>Pre-condition the cabin</span></div>
                    <div className="row"><span className="btn primary">Create your own</span><span className="btn secondary">Compare</span></div></div>
                </div>
                <div className="duo-cap"><span><b>{n}</b><span>{d}</span></span><button className="ds-tb" aria-pressed={exp === id} onClick={() => setExp(id)}>{exp === id ? 'Showing' : 'Switch to ' + n}</button></div>
              </div>
            ))}
          </div>
        </section>
        <section className="sec"><h2>What is real and what is a proposal</h2>
          <div className="scroll"><table><thead><tr><th>Part</th><th>Source</th></tr></thead><tbody>
            <tr><td>Four primary colours, typeface, logo, imagery and tone rules</td><td>Public Bentley brand book</td></tr>
            <tr><td>Drive modes, mode names and the centre display size</td><td>The production car and the brief</td></tr>
            <tr><td>Extended colour ramps, light themes, components and layouts</td><td>Proposal</td></tr>
            <tr><td>Glass, cut from photographed crystal</td><td>Proposal, future direction</td></tr>
          </tbody></table></div>
        </section>
        <a className="ds-card flat" href="#/deck"><span><b>Presentation</b><span>Eight slides, fifteen minutes</span></span><Icon name="arrowRight" size={24} /></a>
      </article>
    </div>
  )
}
