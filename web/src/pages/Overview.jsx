import React from 'react'
import './overview.css'
import { Icon } from '../icons.jsx'
import { NAV } from '../docs/nav.js'
import { MODES } from '../data.js'
import { MATERIALS, Mat, MiniCar, MiniApp } from '../materials.jsx'

const crystal = { WebkitMaskImage: 'url(./img/crystal-alpha.png)', maskImage: 'url(./img/crystal-alpha.png)' }
const count = s => NAV.find(n => n[0] === s)[1].reduce((a, g) => a + g[1].length, 0)
const first = s => NAV.find(n => n[0] === s)[1][0][1][0][0]
const items = s => NAV.find(n => n[0] === s)[1].flatMap(g => g[1])
const Tiles = ({ list }) => <div className="ov-tiles">{list.map(([p, l, ext]) => <a key={p} href={ext ? p : '#' + p} className="ov-tile" {...(ext ? { target: '_blank', rel: 'noopener noreferrer' } : {})}><span>{l}</span><Icon name="arrowRight" size={20} /></a>)}</div>
const Row = ({ title, href, children }) => (
  <section className="ov-row">
    <div className="ov-rh"><h2>{title}</h2>{href && <a className="ov-go" href={href} aria-label={`Open ${title}`}><Icon name="arrowRight" size={24} /></a>}</div>
    <div className="ov-rb">{children}</div>
  </section>
)

export default function Overview() {
  return (
    <div className="ov">
      <section className="ov-hero" data-theme="bentley">
        <div className="ov-art" aria-hidden="true"><span className="ov-glow" /><span className="ov-crystal" style={crystal} /><span className="ov-sweep" style={crystal} /></div>
        <h1>Bentley<br />Design System</h1>
        <nav className="ov-start" aria-label="Sections">
          {['Foundations', 'Components', 'Examples'].map(s => <a key={s} href={'#' + first(s)}><span>{s}</span><small>{String(count(s)).padStart(2, '0')}</small><Icon name="arrowRight" size={24} /></a>)}
        </nav>
      </section>

      <Row title="Drive Modes" href="#/foundations/drive-modes">
        <div className="ov-modes">{MODES.map(m => <a key={m.id} href="#/foundations/drive-modes" className="ov-mode" data-theme={m.id}><span className="g" aria-hidden="true" /><span className="c" style={crystal} aria-hidden="true" /><span className="n"><Icon name={m.icon} size={20} />{m.name}</span></a>)}</div>
      </Row>

      <Row title="Materials" href="#/foundations/materials">
        <div className="ov-mats">{MATERIALS.map(m => (
          <a key={m.id} href="#/foundations/materials" className="ov-mat"><Mat m={m.id}><div className="ov-kit"><span className="row"><span className="switch" role="img" aria-label="On" aria-checked="true" /><span className="chip" aria-pressed="true">Torcal S</span></span><span className="row"><span className="btn primary">Create your own</span></span></div></Mat><span className="ov-cap">{m.name}</span></a>
        ))}</div>
      </Row>

      <Row title="Foundations" href={'#' + first('Foundations')}><Tiles list={items('Foundations')} /></Row>
      <Row title="Components" href={'#' + first('Components')}><Tiles list={items('Components')} /></Row>

      <Row title="Examples" href="#/examples">
        <div className="ov-ex">
          <a href="#/prototype/in-car" className="ov-exc car"><Mat m="glass"><MiniCar /></Mat><span className="ov-cap">In-Car Home<Icon name="arrowRight" size={20} /></span></a>
          <a href="#/prototype/app" className="ov-exc app"><span className="ov-phones"><Mat m="flat"><MiniApp light /></Mat><Mat m="glass"><MiniApp /></Mat></span><span className="ov-cap">App<Icon name="arrowRight" size={20} /></span></a>
          <a href="#/prototype/web" className="ov-exc web"><span className="ov-photo" role="img" aria-label="Torcal range page" style={{ backgroundImage: 'url(./img/web-hero.jpg)' }} /><span className="ov-cap">Website<Icon name="arrowRight" size={20} /></span></a>
        </div>
      </Row>

      <Row title="Resources">
        <Tiles list={[['https://brand.bentley.co.uk/hub/516', 'Brand Book', true], ['https://github.com/JakeRayner/Bentley', 'GitHub', true]]} />
      </Row>
    </div>
  )
}
