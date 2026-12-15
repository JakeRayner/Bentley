// Surfaces, In Use: one screen of design system components on each surface. White and Black are the brand
// light and dark themes on their background and cards; Glass is black, lit by the drive mode, with every card
// and control in glass (solid/glass-system.css). Everything here is a design system component: widgets,
// buttons, tabs, segmented control, switches, cells, toggle cards, radios, checkboxes and inputs.
import React, { useState, useId } from 'react'
import './Controls.css'
import './Inputs.css'
import './InCarComponents.css'
import './SurfaceDemo.css'
import { Icon } from '../icons.jsx'
import { PARTS as ICC } from './InCarComponents.jsx'
import { Field, ROWS } from './Inputs.jsx'
import { useTabLine, TabLine } from './Controls.kit.jsx'
import { Widget as NewWidget } from './Widgets.jsx'

// 16 Dec 21:30: the examples use the new widget library (Widgets.jsx, Figma 712:1525 light, Jake's dark widgets)
const NEWW = { 'widget-media': ['Now playing', 'M'], 'widget-navigation': ['Navigation', 'M'], 'widget-weather': ['Weather at destination', 'S'], 'widget-assistant': ['Ask Bentley', 'M'], 'widget-agenda': ['Next appointment', 'M'], 'widget-drive-mode': ['Curation mood', 'M'], 'widget-calls': ['Favourites', 'M'], 'widget-range': ['Range and charge', 'M'], 'widget-climate': ['Climate', 'M'], 'widget-charging': ['Charging', 'M'], 'widget-energy': ['Trip energy', 'M'], 'widget-seats': ['Massage', 'S'] }
const Widget = ({ id, light, flat, mood }) => { const w = NEWW[id]; return w ? <div className="sfd-w"><NewWidget name={w[0]} size={w[1]} theme={light ? 'light' : flat ? 'dark' : 'glass'} mood={light ? 'bentley' : mood} /></div> : null }
const row = kind => ROWS.find(r => r.kind === kind)

// One card per surface: the white card, the dark tile (the same tile as the widgets), the glass block.
function Card({ raised, title, children }) {
  return <section className={'sfd-card' + (raised ? ' is-raised' : '')}>{title && <h4 className="sfd-h">{title}</h4>}{children}</section>
}

function Controls({ part, car }) {
  const name = useId()
  const [tab, setTab] = useState(0)
  const line = useTabLine(tab)
  const [seg, setSeg] = useState(2)
  const [sw, setSw] = useState([true, false, true])
  const [cell, setCell] = useState(0)
  const [cards, setCards] = useState([true, false])
  const [radio, setRadio] = useState(0)
  const [chk, setChk] = useState([true, false])
  if (part === 'a') return (
    <>
      <Card raised title="Torcal">
        <p className="sfd-p">Design yours, from the paint to the stitching.</p>
        <div className="sfd-btns">
          <button type="button" className="ctl-btn primary lg"><span>Create your own</span></button>
          <button type="button" className="ctl-btn secondary lg"><span>Book a test drive</span></button>
          <button type="button" className="ctl-btn tertiary lg"><span>Compare</span></button>
          <button type="button" className="ctl-btn text lg"><span>Not now</span></button>
        </div>
      </Card>
      <Card title="Quick settings">
        <div className="sfd-cards">
          {[['gauge', 'Speed warning'], ['wifi', 'Wi-Fi hotspot']].map(([ic, l], i) => (
            <button key={l} type="button" role="switch" className="ctl-card centred" aria-checked={cards[i]} onClick={() => setCards(s => s.map((x, n) => (n === i ? !x : x)))}>
              <span className="ctl-card-i"><Icon name={ic} size={32} /></span><span className="ctl-sw" data-on={cards[i]} /><span className="ctl-card-l">{l}</span>
            </button>
          ))}
        </div>
        <div className="sfd-two">
          <div role="radiogroup" aria-label="Climate" className="sfd-list">
            <p className="sfd-k">Climate</p>
            {['Automatic', 'Manual'].map((t, i) => <label key={t} className="ctl-radio"><input type="radio" name={name} checked={radio === i} onChange={() => setRadio(i)} /><i aria-hidden="true" /><span>{t}</span></label>)}
          </div>
          <div role="group" aria-label="Show on map" className="sfd-list">
            <p className="sfd-k">Show on map</p>
            {['Chargers', 'Dealers'].map((t, i) => <label key={t} className="ctl-check"><input type="checkbox" checked={chk[i]} onChange={() => setChk(s => s.map((x, k) => (k === i ? !x : x)))} /><i aria-hidden="true"><Icon name="check" size={20} /></i><span>{t}</span></label>)}
          </div>
        </div>
      </Card>
    </>
  )
  return (
    <>
      <Card title="Settings">
        <div ref={line} className="ctl-tabs has-line" role="tablist" aria-label="Settings">
          {['Driving', 'Comfort', 'Lighting'].map((t, i) => <button key={t} type="button" role="tab" className="ctl-tab" aria-selected={tab === i} onClick={() => setTab(i)}><span>{t}</span></button>)}
          <TabLine />
        </div>
        <p className="sfd-k">Headlights</p>
        <div className="ctl-segs" role="group" aria-label="Headlights">
          {['Off', 'On', 'Automatic'].map((t, i) => <button key={t} type="button" className="ctl-seg" aria-pressed={seg === i} onClick={() => setSeg(i)}><span>{t}</span></button>)}
        </div>
        <div className="sfd-list">
          {['Speed warning', 'Lane assist', 'Welcome lighting'].map((l, i) => (
            <div key={l} className="ctl-ex-row sfd-row"><span>{l}</span>
              <button type="button" role="switch" className="ctl-swbtn" aria-label={l} aria-checked={sw[i]} onClick={() => setSw(s => s.map((x, k) => (k === i ? !x : x)))}><span className="ctl-sw" data-on={sw[i]} /></button>
            </div>
          ))}
        </div>
        <div className="sfd-list">
          {[['Ambient lighting', 'Bentley'], ['Display brightness', 'Automatic']].map(([a, b], i) => (
            <button key={a} type="button" className="ctl-cell" aria-current={cell === i ? 'true' : undefined} onClick={() => setCell(i)}><b>{a}</b><span>{b}</span><Icon name="chevron" size={20} /></button>
          ))}
        </div>
      </Card>
      <Card title="Your details">
        <div className="sfd-inputs">
          <Field row={row('text')} state="filled" car={car} />
          <Field row={row('select')} state="filled" car={car} />
          <Field row={row('search')} state="default" car={car} />
        </div>
      </Card>
    </>
  )
}

// twelve widgets in four columns of 520; the columns wrap when the page is narrower
const C1 = ['widget-media', 'widget-navigation', 'widget-weather', 'widget-assistant']
const C2 = ['widget-agenda', 'widget-drive-mode']
const C3 = ['widget-calls']
const C4 = ['widget-range', 'widget-climate', 'widget-charging', 'widget-energy', 'widget-seats']
export default function SurfaceDemo({ surface, mode = 'bentley' }) {
  const glass = surface === 'glass', light = surface === 'white', flat = surface === 'black'
  // Light draws the brand controls; Black and Glass draw the vehicle's, the same ones the car uses
  const ctl = light ? 'ctl-stage ctl-brand inp-stage inp-brand' : 'ctl-stage ctl-car inp-stage inp-car hmi-stage' + ''
  // the control columns carry their own data-theme, so Glass is set on them too (or their cards fall back to the Black card)
  const grid = (
    <div className={'sfd-grid' + ''} data-theme={light ? 'daylight' : 'bentley'}>
      <div className="sfd-col">{C1.map(id => <Widget key={id} id={id} light={light} flat={flat} mood={mode} />)}</div>
      <div className={'sfd-col ' + ctl} data-theme={light ? 'daylight' : 'bentley'}><Controls part="a" car={!light} />{C2.map(id => <Widget key={id} id={id} light={light} flat={flat} mood={mode} />)}</div>
      <div className={'sfd-col ' + ctl} data-theme={light ? 'daylight' : 'bentley'}><Controls part="b" car={!light} />{C3.map(id => <Widget key={id} id={id} light={light} flat={flat} mood={mode} />)}</div>
      <div className="sfd-col">{C4.map(id => <Widget key={id} id={id} light={light} flat={flat} mood={mode} />)}</div>
    </div>
  )
  // drawn at real size, never scaled: every outline stays a true 1 px. The columns wrap to fit the page.
  // Dark: the infotainment background (plates.css .sfd-glass) and the dark cards; Reduce transparency: flat
  return <div className={'sfd sfd-' + surface + (flat ? ' rt-flat' : '')} data-theme={light ? 'daylight' : 'bentley'}>{grid}</div>
}
