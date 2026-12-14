// Example: the car, built only from design system parts, as the Figma screens on 1 Car (Now, Design System Applied):
// The Kombi (left) and the head unit (right), always together as in the car. Kombi: Park, Drive, Map, Assisted Driving; head unit: Home, Menu, Settings, Alert.
// The drive mode switch relights every screen. Inspect: click any part to see what it is and open its page.
import React, { useState, useRef, useLayoutEffect } from 'react'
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

function CarMenu({ mode, s }) {
  const name = MODES.find(m => m[0] === mode)[1]
  return (
    <HeadUnit label="Car menu, Driving" divider s={s}>
      <Rail active="Driving" items={[['car', 'Driving'], ['seat', 'Comfort'], ['sun', 'Lighting'], ['lock', 'Doors and windows'], ['gauge', 'Assistance'], ['bolt', 'Charging']]} />
      <div className="cx-col">
        <Title>Driving</Title>
        <I n="Segmented Buttons" to={C + 'alerts/segmented-buttons'}><div className="cx-seg"><SegmentedButtons items={['Comfort', 'Normal', 'Sport']} /></div></I>
        <Rows rows={[['Drive mode', name], ['Steering', 'Comfort'], ['Ride height', 'Normal'], ['Regenerative braking', 'Automatic']]} />
      </div>
    </HeadUnit>
  )
}
function Settings({ s }) {
  return (
    <HeadUnit label="Settings, Approach and exit" divider s={s}>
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
function AlertScreen({ s }) {
  return (
    <div className="cx-stack">
      <InCarHome s={s} />
      <div className="cx-scrim" />
      <I n="Alert" to={C + 'alerts/alert'}><div className="cx-alert" style={{ transform: `translateX(-50%) scale(${s})` }}><Alert title="Emergency stop" secondary="Cancel" action="OK">The car is stopping safely. Hazard lights are on.</Alert></div></I>
    </div>
  )
}
function KombiPark({ s }) { return <I n="Kombi, Resting" to={C + 'collections/dials'}><div><WingDefs /><Kombi s={s} label="Kombi, park" gear="P" telltales={false} iods={RESTING}><Wing /><Wing right /></Kombi></div></I> }
function KombiDrive({ s }) { return <I n="Speed Dial" to={C + 'collections/dials'}><div><Kombi s={s} label="Kombi, drive" gear="D" iods={OPERATIONAL}><Dial x={710} value={65} unit="mph" frac={.36} /></Kombi></div></I> }
function KombiMap({ s }) {
  return (
    <Kombi s={s} label="Kombi, two dials, map" gear="D">
      <Dial x={110} value={65} unit="mph" frac={.36} />
      <I n="Centre View" to={C + 'kombi/centre-view'}><div className="cx-kc"><MapView route /></div></I>
      <Dial x={1310} value={42} unit="kW" frac={.3} />
    </Kombi>
  )
}
function KombiAdas({ s }) {
  return (
    <Kombi s={s} label="Kombi, two dials, assisted driving" gear="D">
      <Dial x={110} value={65} unit="mph" frac={.36} />
      <I n="Centre View, ADAS" to={C + 'kombi/centre-view'}><div className="cx-kc"><AdasView /></div></I>
      <Dial x={1310} value={30} unit="kW" frac={.2} />
    </Kombi>
  )
}

const HU = [['home', 'Home'], ['menu', 'Menu'], ['settings', 'Settings'], ['alert', 'Alert']]
const KO = [['park', 'Park'], ['drive', 'Drive'], ['map', 'Map'], ['adas', 'Assisted Driving']]
const GAP = 40
export default function InCar({ shellLight }) {
  const [mode, setMode] = useState('bentley')
  // Light mode draws the car in its daylight theme, where the drive mode has one (Bentley, Comfort, Sport, Refresh)
  const DAY = { bentley: 'daylight', comfort: 'daylight-comfort', sport: 'daylight-sport', refresh: 'daylight-refresh' }
  const theme = shellLight && DAY[mode] ? DAY[mode] : mode
  const [hu, setHu] = useState('home')
  const [ko, setKo] = useState('drive')
  const ref = useRef(null)
  const [k, setK] = useState(.28)
  useLayoutEffect(() => {
    const el = ref.current; if (!el) return
    const fit = () => setK(Math.max(.12, (el.clientWidth - GAP) / (1920 + 1668)))
    fit(); const ro = new ResizeObserver(fit); ro.observe(el); return () => ro.disconnect()
  }, [])
  const head = { home: <I n="Glass Tile" to={C + 'in-car/glass-tile'}><div><InCarHome s={k} /></div></I>, menu: <CarMenu mode={mode} s={k} />, settings: <Settings s={k} />, alert: <AlertScreen s={k} /> }[hu]
  const kombi = { park: <KombiPark s={k} />, drive: <KombiDrive s={k} />, map: <KombiMap s={k} />, adas: <KombiAdas s={k} /> }[ko]
  const Seg = ({ label, items, value, set }) => <div className="cx-ctl"><span className="cx-lab">{label}</span><div className="pp-seg" role="group" aria-label={label}>{items.map(([id, l]) => <button key={id} type="button" aria-pressed={value === id} onClick={() => set(id)}>{l}</button>)}</div></div>
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>In-Car</h1><p className="pp-desc">The Kombi and the head unit together, as in the car, built from the in-car components only. Switch each screen and the drive mode; click any part to see what it is.</p></header>
      <div className="pp-bar cx-bar">
        <Seg label="Kombi" items={KO} value={ko} set={setKo} />
        <Seg label="Head unit" items={HU} value={hu} set={setHu} />
        <Seg label="Drive mode" items={MODES} value={mode} set={setMode} />
      </div>
      <Inspector>
        <div className="pp-ex pp-car hmi-stage cx-stage" data-theme={theme}><DialDefs />
          <div ref={ref} className="ctl-stage ctl-car hmi-stage cx-pair" data-theme={theme}>
            <div className="cx-kombi">{kombi}</div>
            <div className="cx-hu">{head}</div>
          </div>
        </div>
      </Inspector>
    </article>
  )
}
