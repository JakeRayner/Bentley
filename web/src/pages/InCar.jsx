// Example: the car, built only from design system parts, as the Figma screens on 1 Car (Now, Design System Applied):
// Core screens (Home, Car menu, Experience Mode, Detox, Settings, Alert) and the Kombi (park, drive, two-dial views).
// The drive mode switch relights every screen. Inspect: click any part to see what it is and open its page.
import React, { useState } from 'react'
import '../ds/board.css'
import '../ds/Controls.css'
import '../ds/InCarComponents.css'
import '../ds/Alerts.css'
import '../ds/Detox.css'
import '../ds/Kombi.css'
import { Icon } from '../icons.jsx'
import { HeadUnit, InCarHome, Kombi, Dial, Wing, WingDefs, RESTING, OPERATIONAL } from '../ds/Templates.jsx'
import { DialDefs } from '../ds/Kombi.dial.jsx'
import { MapView, AdasView } from '../ds/Kombi.views.jsx'
import { Alert, SegmentedButtons, Slider, DoorTile } from '../ds/Alerts.jsx'
import { BreathingRing, AnalogueDial, ClockWidget } from '../ds/Detox.jsx'
import { Inspector, I } from '../docs/Inspect.jsx'
import './incarx.css'

const MODES = [['bentley', 'Bentley', 'b'], ['comfort', 'Comfort', 'comfort'], ['sport', 'Sport', 'sport'], ['refresh', 'Refresh', 'refresh'], ['dirt-trail', 'Dirt & Trail', 'dirt'], ['snow-grass', 'Snow & Grass', 'snow']]
const C = '/components/'
const Rail = ({ items, active }) => (
  <I n="Menu Row" to={C + 'in-car/menu-row'}>
    <div className="cx-rail">{items.map(([ic, l]) => <button key={l} type="button" className="icc-row" aria-current={l === active ? 'true' : undefined}>{l === active && <span className="icc-ug" aria-hidden="true" />}<Icon name={ic} size={36} /><span>{l}</span>{l === active && <><span className="icc-sg" /><span className="icc-sh" /></>}</button>)}</div>
  </I>
)
const Rows = ({ rows }) => <I n="Settings Row" to={C + 'in-car/settings-row'}><div className="cx-rows">{rows.map(([l, v]) => <button key={l} type="button" className="icc-srow"><span className="icc-grow">{l}</span>{v && <span className="cx-v">{v}</span>}<Icon name="chevron" size={32} /></button>)}</div></I>
const Title = ({ children }) => <I n="Heading" to={C + 'in-car/heading'}><h3 className="cx-h">{children}</h3></I>

function CarMenu({ mode }) {
  const name = MODES.find(m => m[0] === mode)[1]
  return (
    <HeadUnit label="Car menu, Driving" divider s={.62}>
      <Rail active="Driving" items={[['car', 'Driving'], ['seat', 'Comfort'], ['sun', 'Lighting'], ['lock', 'Doors and windows'], ['gauge', 'Assistance'], ['bolt', 'Charging']]} />
      <div className="cx-col">
        <Title>Driving</Title>
        <I n="Segmented Buttons" to={C + 'alerts/segmented-buttons'}><div className="cx-seg"><SegmentedButtons items={['Comfort', 'Normal', 'Sport']} /></div></I>
        <Rows rows={[['Drive mode', name], ['Steering', 'Comfort'], ['Ride height', 'Normal'], ['Regenerative braking', 'Automatic']]} />
      </div>
    </HeadUnit>
  )
}
function Experience({ mode, setMode }) {
  const i = MODES.findIndex(m => m[0] === mode)
  return (
    <HeadUnit label="Experience Mode" s={.62}>
      <div className="cx-exp">
        <I n="Mode Selector" to={C + 'in-car/mode-selector'}>
          <div className="icc-selector cx-sel" role="radiogroup" aria-label="Drive mode">
            {[-2, -1, 0, 1, 2].map(o => { const m = MODES[(i + o + MODES.length) % MODES.length]; return <button key={m[0]} type="button" role="radio" aria-checked={o === 0} aria-label={m[1]} className={'icc-mode' + (m[0] === 'bentley' ? ' icc-mode-b' : '')} data-theme={m[0]} onClick={() => setMode(m[0])}><Icon name={m[2]} size={40} /></button> })}
          </div>
        </I>
        <Title>{MODES[i][1]}</Title>
        <p className="cx-p">The light, the sound and the ride, curated for this mode.</p>
        <I n="Pill Toggle" to={C + 'in-car/pill-toggle'}><div className="icc-pill icc-glass cx-pill"><span>Curated Experience</span><button className="icc-switch" role="switch" aria-checked="true" aria-label="Curated Experience" /></div></I>
      </div>
    </HeadUnit>
  )
}
function DetoxScreen() {
  return (
    <HeadUnit label="Detox" s={.62}>
      <div className="cx-detox">
        <I n="Breathing Ring" to={C + 'collections/dials'}><div className="cx-ring"><BreathingRing size={520} /></div></I>
        <div className="cx-detox-side">
          <I n="Analogue Dial" to={C + 'collections/dials'}><div><AnalogueDial size={300} /></div></I>
          <I n="Detox Widget" to={C + 'collections/widgets'}><div className="cx-clock"><ClockWidget /></div></I>
        </div>
      </div>
    </HeadUnit>
  )
}
function Settings() {
  return (
    <HeadUnit label="Settings, Approach and exit" divider s={.62}>
      <Rail active="Approach and exit" items={[['gear', 'General'], ['user', 'Profiles'], ['lock', 'Approach and exit'], ['volume', 'Sound'], ['smartphone', 'Connectivity'], ['info', 'About']]} />
      <div className="cx-col">
        <Title>Approach and exit</Title>
        <Rows rows={[['Welcome lighting', 'On'], ['Powered doors', 'Automatic'], ['Mirror fold', 'On lock']]} />
        <I n="Door Control Tile" to={C + 'alerts/door-control-tile'}><div className="cx-doors"><DoorTile label="Driver door" /><DoorTile label="Boot" open /></div></I>
        <I n="Slider" to={C + 'alerts/slider'}><div className="cx-slider"><Slider label="Puddle light" /></div></I>
      </div>
    </HeadUnit>
  )
}
function AlertScreen() {
  return (
    <div className="cx-stack">
      <InCarHome s={.62} />
      <div className="cx-scrim" />
      <I n="Alert" to={C + 'alerts/alert'}><div className="cx-alert"><Alert title="Emergency stop" secondary="Cancel" action="OK">The car is stopping safely. Hazard lights are on.</Alert></div></I>
    </div>
  )
}
const K = .54
function KombiPark() { return <I n="Kombi, Resting" to={C + 'collections/dials'}><div><WingDefs /><Kombi s={K} label="Kombi, park" gear="P" telltales={false} iods={RESTING}><Wing /><Wing right /></Kombi></div></I> }
function KombiDrive() { return <I n="Speed Dial" to={C + 'collections/dials'}><div><Kombi s={K} label="Kombi, drive" gear="D" iods={OPERATIONAL}><Dial x={710} value={65} unit="mph" frac={.36} /></Kombi></div></I> }
function KombiMap() {
  return (
    <Kombi s={K} label="Kombi, two dials, map" gear="D">
      <Dial x={110} value={65} unit="mph" frac={.36} />
      <I n="Centre View" to={C + 'kombi/centre-view'}><div className="cx-kc"><MapView route /></div></I>
      <Dial x={1310} value={42} unit="kW" frac={.3} />
    </Kombi>
  )
}
function KombiAdas() {
  return (
    <Kombi s={K} label="Kombi, two dials, assisted driving" gear="D">
      <Dial x={110} value={65} unit="mph" frac={.36} />
      <I n="Centre View, ADAS" to={C + 'kombi/centre-view'}><div className="cx-kc"><AdasView /></div></I>
      <Dial x={1310} value={30} unit="kW" frac={.2} />
    </Kombi>
  )
}

const SCREENS = [['home', 'Home'], ['menu', 'Car Menu'], ['exp', 'Experience Mode'], ['detox', 'Detox'], ['settings', 'Settings'], ['alert', 'Alert'], ['park', 'Kombi, Park'], ['drive', 'Kombi, Drive'], ['map', 'Kombi, Map'], ['adas', 'Kombi, ADAS']]
export default function InCar() {
  const [mode, setMode] = useState('bentley')
  const [screen, setScreen] = useState('home')
  const S = { home: <I n="Glass Tile" to={C + 'in-car/glass-tile'}><div><InCarHome s={.62} /></div></I>, menu: <CarMenu mode={mode} />, exp: <Experience mode={mode} setMode={setMode} />, detox: <DetoxScreen />, settings: <Settings />, alert: <AlertScreen />, park: <KombiPark />, drive: <KombiDrive />, map: <KombiMap />, adas: <KombiAdas /> }[screen]
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>In-Car</h1><p className="pp-desc">The head unit and the Kombi, built from the in-car components only, as the Figma designs. Switch the drive mode; click any part to see what it is.</p></header>
      <div className="pp-bar cx-bar">
        <div className="pp-seg" role="group" aria-label="Screen">{SCREENS.map(([k, l]) => <button key={k} type="button" aria-pressed={screen === k} onClick={() => setScreen(k)}>{l}</button>)}</div>
        <div className="pp-seg" role="group" aria-label="Drive mode">{MODES.map(([id, l]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{l}</button>)}</div>
      </div>
      <Inspector>
        <div className="pp-ex pp-car hmi-stage cx-stage" data-theme={mode}><DialDefs /><div className="ctl-stage ctl-car hmi-stage" data-theme={mode}>{S}</div></div>
      </Inspector>
    </article>
  )
}
