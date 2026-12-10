import React, { useState } from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'
import { DIRS, checks } from '../directions.js'
import { DirectionCard } from './appkit.jsx'

const TODAY = [
  ['./img/today-web.jpg', 'Web', 'Follows the brand book', ['White, flat and square', 'Bentley Green for every action', 'Photography leads, type stays quiet']],
  ['./img/today-app.jpg', 'App', 'Follows it loosely', ['The same palette, but its own tiles and shadows', 'A rounded tab bar the brand book does not have', 'No dark mode']],
  ['./img/today-car.jpg', 'In-car', 'A different language', ['Dark glass cells, lit from above', 'No Bentley Green anywhere', 'A grid of apps: nothing live on home']],
]
const ROWS = [
  ['Surface', 'Flat white', 'Flat white, soft shadows', 'Dark glass, lit from above'],
  ['Colour', 'Bentley Green on white', 'Bentley Green on white', 'Black, one accent per drive mode'],
  ['Shape', 'Square', 'Square tiles, rounded tab bar', 'Square cells'],
  ['Dark mode', 'None', 'None', 'Dark first'],
  ['Brand book', 'Followed', 'Followed loosely', 'Not followed'],
]
export function Today() {
  return (
    <Doc wide group="The story" title="Today" lead="Bentley has two visual languages that do not talk to each other. The website and the app follow the brand book. The car speaks dark glass.">
      <Sec>
        <div className="today">{TODAY.map(([src, n, verdict, notes]) => (
          <figure key={n}><div className="fr"><img src={src} alt={`${n} as it is today, rebuilt in Figma`} loading="lazy" /></div>
            <figcaption><h3>{n}</h3><span>{verdict}</span><ol>{notes.map(t => <li key={t}>{t}</li>)}</ol></figcaption></figure>
        ))}</div>
        <p className="cap">My Figma rebuilds of the live website, the My Bentley app and the production centre display.</p>
      </Sec>
      <Sec title="Where they disagree">
        <div className="scroll"><table><thead><tr><th /><th>Web</th><th>App</th><th>In-car</th></tr></thead>
          <tbody>{ROWS.map(r => <tr key={r[0]}>{r.map((c, i) => (i === 0 ? <th key={i} scope="row">{c}</th> : <td key={i}>{c}</td>))}</tr>)}</tbody></table></div>
      </Sec>
      <Sec title="The brand book does not simply go into the car">
        <p>Forcing the brand book into the cabin looks wrong: a white, flat page is built for daylight and a desk, not a dark cabin at night. That is why the car needs its own expression, and why it should still carry the brand book’s type, colour and tone.</p>
        <div className="duo">
          <figure style={{ margin: 0, display: 'grid', gap: 10 }}><img src="./deck/s/02.jpg" alt="In-car home drawn with flat brand book components" style={{ width: '100%', borderRadius: 12, display: 'block', boxShadow: '0 0 0 1px var(--stroke-hairline)' }} loading="lazy" /><figcaption>The brand book forced into the car</figcaption></figure>
          <figure style={{ margin: 0, display: 'grid', gap: 10 }}><img src="./deck/s/01.jpg" alt="In-car home in the Glass expression" style={{ width: '100%', borderRadius: 12, display: 'block' }} loading="lazy" /><figcaption>The Glass expression, on the same tokens</figcaption></figure>
        </div>
      </Sec>
      <Sec title="How to close the gap">
        <ol className="steps">
          <li><b>Align the app to the car first</b><span>Owners move between the two every day, so that is where the gap is felt.</span></li>
          <li><b>Formalise the in-car interface</b><span>Give it the brand book’s type, colour and tone, so it is one system with two expressions.</span></li>
          <li><b>Let the brand book learn from the car</b><span>Over time, dark mode and the Glass material flow back into the book.</span></li>
        </ol>
        <div className="row"><a className="ds-tb" href="#/directions">See the three directions for the app<Icon name="arrowRight" size={20} /></a></div>
      </Sec>
    </Doc>
  )
}

const Ratio = ({ v }) => <span className={'badge ' + (v >= 4.5 ? 'pass' : 'fail')}>{v.toFixed(1)} {v >= 4.5 ? 'pass' : 'fail'}</span>
export function ContrastTable({ opt, light }) {
  return (
    <table><thead><tr><th>Text</th><th>Indoors</th><th>Outdoors</th></tr></thead>
      <tbody>{checks(opt, light).map(c => <tr key={c.what}><td>{c.what}</td><td><Ratio v={c.indoors} /></td><td><Ratio v={c.outdoors} /></td></tr>)}</tbody></table>
  )
}
export function Directions({ shellLight }) {
  const [light, setLight] = useState(false)
  return (
    <Doc wide group="The story" title="Directions" lead="Three ways the app could take on the car’s material. The third is the recommendation.">
      <Sec>
        <div className="row"><div className="seg sm" role="group" aria-label="Preview theme"><button aria-pressed={!light} onClick={() => setLight(false)}>Dark</button><button aria-pressed={light} onClick={() => setLight(true)}>Light</button></div><span>The same home screen, re-skinned.</span></div>
        <div className="dirs">{DIRS.map(d => (
          <section key={d.id} className={'dir' + (d.pick ? ' pick' : '')}>
            <div className="row" style={{ justifyContent: 'space-between' }}><span className="upper">Option {d.id}</span>{d.pick && <span className="badge pick">Recommended</span>}</div>
            <h3>{d.name}<small>{d.kind}</small></h3>
            <div className="dir-phones">
              <figure><DirectionCard opt={d.id} light={light} /><figcaption>iOS</figcaption></figure>
              <figure><DirectionCard opt={d.id === 1 ? 'flat' : d.id} light={light} platform="android" /><figcaption>{d.id === 1 ? 'Android stays flat' : 'Android'}</figcaption></figure>
            </div>
            <p>{d.verdict}</p>
            <ContrastTable opt={d.id} light={light} />
          </section>
        ))}</div>
        <p className="cap">Ratios are calculated from the colours on screen, for the worst surface a line of text can land on. The target is WCAG AA, 4.5 to 1. Outdoors adds reflected daylight equal to 10% of screen white to both colours, about a phone in open shade. Calculated, not measured on a device.</p>
      </Sec>
      <Sec>
        <p className="quote">A Bentley-owned material works the same on iOS and Android. Platform glass does not.</p>
        <div className="row"><a className="btn primary" href="./?opt=3#/prototype/app">Open option 3 in the prototype</a><a className="ds-tb" href="#/glass/capture">How the crystal is captured</a></div>
      </Sec>
    </Doc>
  )
}
