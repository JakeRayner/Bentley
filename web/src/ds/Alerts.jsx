import React, { useState } from 'react'
import './board.css'
import './Alerts.css'
import { AIC } from './Alerts.icons.js'
import { Stage, Spec, Vars, Var } from './Controls.kit.jsx'

// Board 14 Page templates, alerts and controls (Figma 260:77948). In-car only.
const CAR = './ds/kombi/car-top.webp'
const St = ({ shellLight, children }) => <Stage exp="car" shellLight={shellLight} cls="al">{children}</Stage>
// Icons as placed on the board: 1 px line at any size.
export function Ai({ name, size }) {
  const [box, parts] = AIC[name]
  return (
    <svg className="al-ic" width={size || box} height={size || box} viewBox={`0 0 ${box} ${box}`} fill="none" aria-hidden="true">
      {parts.map(([d, x, y], i) => <path key={i} d={d} transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}
const Close = ({ size = 40 }) => <button type="button" className="al-x" aria-label="Close"><Ai name="Close" size={size} /></button>

export function Toast({ children }) {
  return (
    <div className="al-glass al-strong al-toast" role="status">
      <Ai name="Info" />
      <p>{children}</p>
      <Close />
    </div>
  )
}
export function Alert({ title, children, secondary, action = 'OK' }) {
  return (
    <div className="al-glass al-strong al-alert" role="group" aria-label={title}>
      <div className="al-alert-h"><Ai name="Warning" /><h4>{title}</h4><Close /></div>
      <p>{children}</p>
      <div className="al-alert-a">
        <button type="button" className="al-link">{secondary}</button>
        <button type="button" className="al-btn">{action}</button>
      </div>
    </div>
  )
}
export function NotificationCard({ source, time, title, children }) {
  return (
    <div className="al-glass al-note" role="group" aria-label={`${source}, ${time}`}>
      <div className="al-note-s"><Ai name="Bolt" /><span>{source}</span><time>{time}</time><Close size={32} /></div>
      <h4>{title}</h4>
      <p>{children}</p>
    </div>
  )
}
export function QuickTile({ label = 'Lock', icon = 'Lock', on: on0 = false }) {
  const [on, setOn] = useState(on0)
  return <button type="button" className={'al-glass al-tile' + (on ? ' al-on' : '')} aria-pressed={on} onClick={() => setOn(!on)}><Ai name={icon} /><span>{label}</span></button>
}
// The track is 612 px long in Figma. The value is the length of the fill.
export function Slider({ value = 400, label = 'Brightness' }) {
  const [v, setV] = useState(value)
  return (
    <div className="al-slider" style={{ '--al-x': v + 'px' }}>
      <span className="al-sl-lo"><Ai name="Sun" size={32} /></span>
      <div className="al-sl-track">
        <div className="al-sl-fill" />
        <input type="range" min="0" max="612" value={v} onChange={e => setV(+e.target.value)} aria-label={label} aria-valuetext={Math.round(v / 6.12) + ' per cent'} />
        <div className="al-sl-knob" />
      </div>
      <span className="al-sl-hi"><Ai name="Sun" size={44} /></span>
    </div>
  )
}
// Battery Slab (15 Dec, BY DESIGN for Jake): the charge level, 560 x 40. The track is the ink at 8% with a 1 px inside
// line at 28%; the charge is Status Green, 55% to 95%, with a soft green glow; a 2 px edge in the ink marks the level.
export function BatterySlab({ value = 80, label = 'Charge' }) {
  const v = Math.max(0, Math.min(100, value))
  return (
    <div className="al-slab" role="meter" aria-label={label} aria-valuemin="0" aria-valuemax="100" aria-valuenow={v} style={{ '--al-v': v + '%' }}>
      {v > 0 && <span className="al-slab-charge" />}
      {v > 0 && v < 100 && <span className="al-slab-edge" />}
    </div>
  )
}
function Segment({ children }) {
  const [on, setOn] = useState(true)
  return <button type="button" className={'al-glass al-seg' + (on ? ' al-on' : '')} aria-pressed={on} onClick={() => setOn(!on)}>{children}</button>
}
export function SegmentedButtons({ items }) {
  return <div className="al-segs" role="group" aria-label="Seat">{items.map(x => <Segment key={x}>{x}</Segment>)}</div>
}
export function DoorTile({ label = 'Driver door', open: open0 = false }) {
  const [open, setOpen] = useState(open0)
  return <button type="button" className={'al-glass al-door' + (open ? ' al-on' : '')} aria-pressed={open} onClick={() => setOpen(!open)}><Ai name="Door" /><b>{label}</b><span>{open ? 'Open' : 'Closed'}</span></button>
}
export function RoofOption({ label = 'Frosted front', selected: s0 = false }) {
  const [s, setS] = useState(s0)
  return <button type="button" className={'al-glass al-roofopt' + (s ? ' al-on' : '')} aria-pressed={s} onClick={() => setS(!s)}><Ai name="Roof" /><span>{label}</span></button>
}
// Seven diamonds across each pane, 26 px apart, as in Figma. The outer two are cut by the pane edge.
const DIAMONDS = [-20, 6, 32, 58, 84, 110, 136].map(x => { const cx = x + 7.07, cy = 20.5, r = 6.01; return `M${cx - r} ${cy}L${cx} ${cy - r}L${cx + r} ${cy}L${cx} ${cy + r}Z` }).join('')
const SHADES = { clear: ['Clear', []], front: ['Frosted front', [0]], diamond: ['Frosted diamond', [0, 1, 2]] }
export function RoofVisual({ shade = 'clear' }) {
  const [name, frosted] = SHADES[shade]
  return (
    <div className="al-roof" role="img" aria-label={`Roof shade, ${name.toLowerCase()}`}>
      <img src={CAR} alt="" width="272" height="576" />
      {[240.27, 305.27, 370.27].map((y, i) => (
        <i key={y} className={'al-pane' + (frosted.includes(i) ? ' al-frost' : '')} style={{ top: y }}>
          {shade === 'diamond' && <svg width="142" height="61" viewBox="0 0 142 61" fill="none" aria-hidden="true"><path d={DIAMONDS} stroke="currentColor" strokeWidth="1.5" /></svg>}
        </i>
      ))}
    </div>
  )
}

const part = C => function Part({ shellLight }) { return <St shellLight={shellLight}><C /></St> }
// Tiles sit 16 apart. A variant is named only where the tile does not say its state itself.
const Pair = ({ children }) => <Vars className="al-pair">{children}</Vars>
const G1 = 'Messages', G2 = 'Controls', G3 = 'Doors and roof'
export const PARTS = [
  { id: 'toast', title: 'Toast', label: 'HMI / Toast', group: G1,
    Render: part(() => <Toast>Lane guidance is paused while the seatbelt is unfastened</Toast>),
    code: `<Toast>\n  Lane guidance is paused while the seatbelt is unfastened\n</Toast>` },
  { id: 'alert', title: 'Alert', label: 'HMI / Alert', group: G1,
    Render: part(() => <Alert title="Initiate emergency stop?" secondary="Don't show again">Press and hold the warning light button for three seconds to activate an emergency stop.</Alert>),
    code: `<Alert title="Initiate emergency stop?" secondary="Don't show again" action="OK">\n  Press and hold the warning light button for three seconds to activate an emergency stop.\n</Alert>` },
  { id: 'notification-card', title: 'Notification Card', label: 'HMI / Notification card', group: G1,
    Render: part(() => <NotificationCard source="Charging" time="12:56" title="Charged to 80% at Pyms Lane">276 miles of range. Unplug within 20 minutes to avoid an idle fee.</NotificationCard>),
    code: `<NotificationCard source="Charging" time="12:56" title="Charged to 80% at Pyms Lane">\n  276 miles of range. Unplug within 20 minutes to avoid an idle fee.\n</NotificationCard>` },
  { id: 'quick-setting-tile', title: 'Quick Setting Tile', label: 'HMI / Quick setting tile', group: G2,
    Render: part(() => <Pair><Var name="Off"><QuickTile /></Var><Var name="On"><QuickTile on /></Var></Pair>),
    code: `<QuickTile label="Lock" icon="Lock" />\n<QuickTile label="Lock" icon="Lock" on />` },
  { id: 'slider', title: 'Slider', label: 'HMI / Slider', group: G2,
    Render: part(() => <Slider />),
    code: `<Slider\n  value={400}\n  label="Brightness" />` },
  { id: 'battery-slab', title: 'Battery Slab', label: 'HMI / Battery slab', group: G2,
    Render: part(() => <Vars col>{[0, 20, 40, 60, 80, 100].map(v => <Var key={v} name={v + '%'}><BatterySlab value={v} /></Var>)}</Vars>),
    code: `<BatterySlab value={80} label="Charge" />` },
  { id: 'segmented-buttons', title: 'Segmented Buttons', label: 'HMI / Segmented buttons', group: G2,
    Render: part(() => <SegmentedButtons items={['Driver', 'Passenger', 'Rear left']} />),
    code: `<SegmentedButtons\n  items={['Driver', 'Passenger', 'Rear left']} />` },
  { id: 'door-control-tile', title: 'Door Control Tile', label: 'HMI / Door control tile', group: G3,
    Render: part(() => <Pair><DoorTile /><DoorTile open /></Pair>),
    code: `<DoorTile label="Driver door" />\n<DoorTile label="Driver door" open />` },
  { id: 'roof-shade-option', title: 'Roof Shade Option', label: 'HMI / Roof shade option', group: G3,
    Render: part(() => <Pair><Var name="Default"><RoofOption /></Var><Var name="Selected"><RoofOption selected /></Var></Pair>),
    code: `<RoofOption label="Frosted front" />\n<RoofOption label="Frosted front" selected />` },
  { id: 'roof-visual', title: 'Roof Visual', label: 'HMI / Roof visual', group: G3,
    Render: part(() => <Vars w={272}>{Object.entries(SHADES).map(([k, [name]]) => <Var key={k} name={name}><RoofVisual shade={k} /></Var>)}</Vars>),
    code: `<RoofVisual shade="clear" />\n<RoofVisual shade="front" />\n<RoofVisual shade="diamond" />` },
]
const SECTIONS = [[G1, 'Messages'], [G2, 'Controls'], [G3, 'Doors and Roof']]

export default function Alerts(props) {
  return (
    <article className="bd al">
      <header><h1>Alerts and Controls</h1></header>
      {SECTIONS.map(([g, title]) => (
        <section className="bd-sec" key={g}>
          <h2 className="bd-h">{title}</h2>
          <div className="bd-specs">
            {PARTS.filter(p => p.group === g).map(p => <Spec key={p.id} title={p.title}><p.Render {...props} /></Spec>)}
          </div>
        </section>
      ))}
    </article>
  )
}
