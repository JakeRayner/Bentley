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
import { Tone, Ambient } from './CutLight.kit.jsx'

const W = id => ICC.find(p => p.id === id)
const Widget = ({ id, light }) => { const p = W(id); return p ? <div className="sfd-w pp-ex"><p.Render shellLight={light} exp="car" /></div> : null }
const row = kind => ROWS.find(r => r.kind === kind)

function Card({ glass, raised, title, children }) {
  return <section className={'sfd-card' + (raised ? ' is-raised' : '') + (glass ? ' cl-solid-light' + (raised ? '' : ' is-quiet') : '')}>{title && <h4 className="sfd-h">{title}</h4>}{children}</section>
}

function Controls({ glass }) {
  const name = useId()
  const [tab, setTab] = useState(0)
  const [seg, setSeg] = useState(2)
  const [sw, setSw] = useState([true, false, true])
  const [cell, setCell] = useState(0)
  const [cards, setCards] = useState([true, false, false])
  const [radio, setRadio] = useState(0)
  const [chk, setChk] = useState([true, false])
  return (
    <>
      <Card glass={glass} raised title="Torcal">
        <p className="sfd-p">Design yours, from the paint to the stitching.</p>
        <div className="sfd-btns">
          <button type="button" className="ctl-btn primary lg"><span>Create your own</span></button>
          <button type="button" className="ctl-btn secondary lg"><span>Book a test drive</span></button>
          <button type="button" className="ctl-btn tertiary lg"><span>Compare</span></button>
          <button type="button" className="ctl-btn text lg"><span>Not now</span></button>
        </div>
      </Card>
      <Card glass={glass} title="Settings">
        <div className="ctl-tabs" role="tablist" aria-label="Settings">
          {['Driving', 'Comfort', 'Lighting'].map((t, i) => <button key={t} type="button" role="tab" className="ctl-tab" aria-selected={tab === i} onClick={() => setTab(i)}><span>{t}</span></button>)}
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
      <Card glass={glass} title="Quick settings">
        <div className="sfd-cards">
          {[['gauge', 'Speed warning'], ['wifi', 'Wi-Fi hotspot'], ['seatHeat', 'Seat heating']].map(([ic, l], i) => (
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
      <Card glass={glass} title="Your details">
        <div className="sfd-inputs">
          <Field row={row('text')} state="filled" />
          <Field row={row('select')} state="filled" />
          <Field row={row('search')} state="default" />
        </div>
      </Card>
    </>
  )
}

const LEFT = ['widget-media', 'widget-navigation', 'widget-agenda', 'widget-weather', 'widget-calls']
const RIGHT = ['widget-range', 'widget-climate', 'widget-charging', 'widget-drive-mode', 'widget-energy', 'widget-seats', 'widget-assistant']

export default function SurfaceDemo({ surface, mode = 'bentley' }) {
  const glass = surface === 'glass', light = surface === 'white'
  const body = (
    <div className={'sfd-grid ctl-stage ctl-brand inp-stage inp-brand' + (glass ? ' sys-glass' : '')} data-theme={light ? 'daylight' : 'bentley'}>
      <div className="sfd-col">{LEFT.map(id => <Widget key={id} id={id} light={light} />)}</div>
      <div className="sfd-col sfd-mid"><Controls glass={glass} /></div>
      <div className="sfd-col">{RIGHT.map(id => <Widget key={id} id={id} light={light} />)}</div>
    </div>
  )
  if (glass) return <Tone dark mode={mode} className="sfd sfd-glass"><Ambient className="sfd-amb">{body}</Ambient></Tone>
  return <div className={'sfd sfd-' + surface} data-theme={light ? 'daylight' : 'bentley'}>{body}</div>
}
