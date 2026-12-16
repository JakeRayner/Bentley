// The new app (17 Dec, Jake): the pieces of the new app screens on PART 1 SCREENS, one component each, in Light and
// Dark (the page switch; Reduce transparency flattens Dark). Figma BY-26: app home 1040:32816 (Light) and 1040:32838
// (Dark): vehicle title, hero render, quick controls, widget grid; climate 1041:16568; doors 1041:42385;
// charging 1043:53053; Ask Bentley 1044:38663 (prompt pills and input); edit car home 1044:49640.
import React, { useState } from 'react'
import { Icon } from '../icons.jsx'
import { Widget } from './Widgets.jsx'
import { BatterySlab3D } from './Alerts.jsx'
import './AppNew.css'

const ORB = './ds/assistant/orb-default.webp', ORB_LIGHT = './ds/assistant/orb-app-light.png' /* Figma app home Light, Ask Bentley I1073:17091;1040:32820 */, CAR_34 = './ds/car/front34.webp', CAR_TOP = './ds/incar/car-top.webp', CAR_SIDE = './ds/car/side-right.webp'
const th = light => (light ? 'light' : 'glass')
// the 402 wide app column every piece is drawn in: white in Light, the dark background in Dark
const Col = ({ light, children, h }) => <div className={'an-col ' + (light ? 'an-light' : 'an-dark')} data-theme={light ? 'daylight' : 'bentley'} style={h ? { minHeight: h } : undefined}>{children}</div>
const Round = ({ icon, label, on, onClick }) => (
  <button type="button" className={'an-round' + (on ? ' on' : '')} aria-pressed={on} onClick={onClick}>
    <span className="an-round-c"><Icon name={icon} size={24} /></span>{label && <span className="an-round-l">{label}</span>}
  </button>
)

export function VehicleTitle({ light, name = 'Torcal', status = 'Parked and locked, updated 2 min ago' }) {
  return (
    <div className="an-title">
      <div><h3>{name}</h3><p>{status}</p></div>
      <button type="button" className="an-orb" aria-label="Ask Bentley"><img src={light ? ORB_LIGHT : ORB} alt="" width="48" height="48" /></button>
    </div>
  )
}
export function HeroRender({ light }) {
  return <div className="an-hero"><img src={CAR_34} alt="Torcal, front three-quarter view" width="350" height="165" /></div>
}
export function QuickControls() {
  const [lock, setLock] = useState(true)
  return (
    <div className="an-quick" role="group" aria-label="Quick controls">
      <Round icon={lock ? 'lock' : 'unlock'} label={lock ? 'Lock' : 'Unlock'} on={lock} onClick={() => setLock(!lock)} />
      <Round icon="fan" label="Climate" /><Round icon="door" label="Doors" />
    </div>
  )
}
export function WidgetGrid({ light }) {
  const t = th(light)
  return (
    <div className="an-grid">
      <Widget name="Range and charge" size="M" theme={t} />
      <div className="an-row"><Widget name="Cabin" size="S" theme={t} /><Widget name="Location" size="S" theme={t} /></div>
      <div className="an-row"><Widget name="Service" size="S" theme={t} /><Widget name="Weather at destination" size="S" theme={t} /></div>
    </div>
  )
}
export function ClimatePanel() {
  const [ctl, setCtl] = useState([true, false, false, false])
  return (
    <div className="an-climate">
      <div className="an-temps">
        {[['Max', '21.5'], ['Sync', '22.5']].map(([k, v]) => <div key={k}><span className="an-k">{k}</span><b>{v}</b></div>)}
      </div>
      <div className="an-seats">{['Seat heat, driver', 'Seat cooling, driver', 'Seat cooling, passenger', 'Seat heat, passenger'].map((l, i) => <span key={l} className={'an-seat ' + (i === 0 || i === 3 ? 'heat' : 'cool')} aria-label={l + ', level 3'}><Icon name={i === 0 || i === 3 ? 'seatHeated' : 'seatCooled'} size={24} /><i /><i /><i /></span>)}</div>
      <div className="an-quick">{[['fan', 'Auto'], ['snow', 'A/C'], ['sliders', 'Sync'], ['climate', 'Defrost']].map(([ic, l], i) => <Round key={l} icon={ic} label={l} on={ctl[i]} onClick={() => setCtl(s => s.map((x, k) => (k === i ? !x : x)))} />)}</div>
    </div>
  )
}
export function DoorsControl() {
  return (
    <div className="an-doors">
      <div className="an-doors-car">
        <img src={CAR_TOP} alt="Torcal from above" width="150" height="320" />
        {[['Bonnet', 'top'], ['Passenger', 'l1'], ['Driver', 'r1'], ['Rear left', 'l2'], ['Rear right', 'r2'], ['Boot', 'bottom'], ['Sunroof', 'mid']].map(([l, p]) => <span key={l} className={'an-door ' + p}><Round icon={l === 'Sunroof' ? 'sun' : l === 'Bonnet' || l === 'Boot' ? 'car' : 'key'} label={l} /></span>)}
      </div>
      <div className="an-btns">
        <button type="button" className="an-btn wide">Unlock and open</button>
        <div className="an-btn-row"><button type="button" className="an-btn">Close and lock</button><button type="button" className="an-btn">Open</button></div>
      </div>
    </div>
  )
}
// Climate Control (16 Dec, Jake, Figma climate screen 1073:24838): the car from above with a round seat control
// at each seat, the cabin temperature between minus and plus, when it is ready, then Start climate and Schedule.
export function ClimateControl() {
  const [t, setT] = useState(21.5)
  const [on, setOn] = useState([false, false, false, false])
  const seat = (i, label) => <Round key={i} icon="seatHeat" label={label} on={on[i]} onClick={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))} />
  return (
    <div className="an-cc">
      <div className="an-cc-car">
        <div className="an-cc-side">{seat(0, 'Driver')}{seat(1, 'Rear')}</div>
        <img src={CAR_TOP} alt="Torcal from above" width="150" height="330" />
        <div className="an-cc-side">{seat(2, 'Passenger')}{seat(3, 'Rear')}</div>
      </div>
      <div className="an-cc-temp">
        <Round icon="minus" onClick={() => setT(v => Math.max(16, +(v - 0.5).toFixed(1)))} />
        <b aria-live="polite">{t.toFixed(1)}°</b>
        <Round icon="plus" onClick={() => setT(v => Math.min(28, +(v + 0.5).toFixed(1)))} />
      </div>
      <p className="an-cc-ready">Ready in 12 min</p>
      <div className="an-btns"><button type="button" className="an-btn wide an-cc-start">Start climate</button><button type="button" className="an-btn wide">Schedule</button></div>
    </div>
  )
}
// Charging Header (16 Dec, Jake, Figma 1088:38253): the car from the side with the Battery Slab 3D across it,
// the charge in the centre, time to the limit, the bar, then power and range added.
export function ChargingHeader({ level = 70, time = '8 minutes', to = 80, power = '165 kW', added = '+142 mi added' }) {
  return (
    <div className="an-charge">
      <div className="an-charge-car"><img src={CAR_SIDE} alt="" width="350" height="140" /><span className="an-charge-slab"><BatterySlab3D value={level} label={'Battery ' + level + '%'} /></span></div>
      <b className="an-charge-v">{level}%</b>
      <p className="an-charge-t">{time}</p>
      <p className="an-charge-k">To {to}%</p>
      <div className="an-charge-bar" aria-hidden="true"><i style={{ width: level + '%' }} /></div>
      <div className="an-charge-row"><span>{power}</span><span>{added}</span></div>
    </div>
  )
}
export function AskBentleyPrompts({ light }) {
  const [q, setQ] = useState('')
  return (
    <div className="an-ask">
      <div className="an-ask-head"><img src={light ? ORB_LIGHT : ORB} alt="" width="48" height="48" /><span>Ask Bentley</span></div>
      <p className="an-ask-h">How can I help?</p>
      {/* Prompt pills (16 Dec, Jake, Figma 1098:40018): an icon and the prompt, no fill, a 1 px crystal edge, fully round */}
      <div className="an-pills">{[['battery', 'Find a charging station'], ['fan', 'Warm the cabin to 21°'], ['play', 'Play something calm']].map(([ic, p]) => <button key={p} type="button" className="an-pill" onClick={() => setQ(p)}><Icon name={ic} size={20} /><span>{p}</span></button>)}</div>
      <label className="an-input"><input value={q} onChange={e => setQ(e.target.value)} placeholder="Ask anything" aria-label="Ask Bentley anything" /><Icon name="mic" size={24} /></label>
    </div>
  )
}
export function EditCarHome({ light }) {
  const t = th(light)
  return (
    <div className="an-edit">
      <h3>Edit car home</h3>
      <p>Drag to reorder. The car updates when you tap Done.</p>
      <h4>On the car home</h4>
      <div className="an-edit-row">{[['Navigation', 'S'], ['Range and charge', 'S']].map(([n, s]) => <div key={n} className="an-edit-w"><Widget name={n} size={s} theme={t} /><button type="button" className="an-badge" aria-label={'Remove ' + n}><Icon name="minus" size={16} /></button></div>)}</div>
      <h4>Widget library</h4>
      <div className="an-edit-row">{[['Cabin', 'S'], ['Service', 'S']].map(([n, s]) => <div key={n} className="an-edit-w"><Widget name={n} size={s} theme={t} /><button type="button" className="an-badge" aria-label={'Add ' + n}><Icon name="plus" size={16} /></button></div>)}</div>
      <button type="button" className="an-btn wide">Done</button>
    </div>
  )
}

const P = (id, title, C, code) => ({ id, title, Render: ({ shellLight }) => <Col light={shellLight !== false}><C light={shellLight !== false} /></Col>, code })
export const PARTS = [
  P('vehicle-title', 'Vehicle Title', VehicleTitle, '<VehicleTitle name="Torcal" status="Parked and locked, updated 2 min ago" />'),
  P('hero-render', 'Hero Render', HeroRender, '<HeroRender view="front34" />'),
  P('quick-controls', 'Quick Controls', QuickControls, '<QuickControls items={["Lock", "Climate", "Doors"]} />'),
  P('widget-grid', 'Widget Grid', WidgetGrid, '<WidgetGrid>\n  <Widget name="Range and charge" size="M" />\n  <Widget name="Cabin" size="S" /><Widget name="Location" size="S" />\n  <Widget name="Service" size="S" /><Widget name="Weather at destination" size="S" />\n</WidgetGrid>'),
  P('climate', 'Climate Panel', ClimatePanel, '<ClimatePanel driver={21.5} passenger={22.5} />'),
  P('doors', 'Doors Control', DoorsControl, '<DoorsControl onOpen={open} onLock={lock} />'),
  P('climate-control', 'Climate Control', ClimateControl, '<ClimateControl temperature={21.5} ready="Ready in 12 min" onStart={start} onSchedule={schedule} />'),
  P('charging', 'Charging Header', ChargingHeader, '<ChargingHeader level={70} time="8 minutes" to={80} power="165 kW" added="+142 mi added" />'),
  P('ask-bentley', 'Ask Bentley Prompts', AskBentleyPrompts, '<AskBentleyPrompts prompts={[["battery", "Find a charging station"], ["fan", "Warm the cabin to 21°"], ["play", "Play something calm"]]} onAsk={ask} />'),
  P('edit-car-home', 'Edit Car Home', EditCarHome, '<EditCarHome onDone={save} />'),
]
export default function AppNew() { return null }
