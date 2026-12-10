import React from 'react'
import './board.css'
import './Kombi.css'
import { CrystalDial, DialDefs, Telltale, TELLTALE_NAMES, Ic } from './Kombi.dial.jsx'
import { MapView, AdasView, DoorView, MapBackground } from './Kombi.views.jsx'

// Board 13 Kombi cluster (Figma 208:11808). In-car only. Each part below is one component of the board.
const Stage = ({ shellLight, className = '', children }) => (
  <div className={'hmi-stage kb-stage' + (className ? ' ' + className : '')} data-theme={shellLight ? 'daylight' : 'bentley'}>{children}</div>
)

// Speed dial: 0 to 180 mph in steps of five. The light sweeps 1.5 degrees for each mph.
const SPEEDS = Array.from({ length: 37 }, (_, i) => i * 5)
export function SpeedDial({ value = 0, unit = 'mph', max = 180 }) {
  return <CrystalDial value={value} unit={unit} frac={value / max} />
}
// Power dial: the figure is kW, the light is the share of full power.
export function PowerDial({ value = 0, power = 0 }) {
  return <CrystalDial value={value} unit="kW" frac={power / 100} label={`${value} kilowatts, ${power} per cent of full power`} />
}

// IODs. tone sets the outline. icon: ['tt', telltale name] or ['ic', library icon name].
const IODS = {
  red: [
    ['Brake system', 'Stop safely. Brake fluid level is low.', ['tt', 'Brake system']],
    ['Seat belt', 'Please fasten your seat belt.', ['tt', 'Seat belt']],
    ['Steering fault', 'Stop safely. Steering may feel heavy.', ['tt', 'Steering fault']],
    ['High-voltage system fault', 'Stop safely and call Bentley Assistance.', ['tt', 'High-voltage fault']],
    ['Door open', 'The rear left door is open.', ['tt', 'Door open']],
    ['Airbag fault', 'Contact your Bentley retailer.', ['tt', 'Airbag']],
  ],
  amber: [
    ['Vehicle lighting fault', 'Service required', ['ic', 'Bulb']],
    ['Tyre pressure low', 'Front right 2.1 bar. Check soon.', ['tt', 'Tyre pressure']],
    ['Reduced power', 'The battery is cold. Performance is limited.', ['tt', 'Reduced power']],
    ['Charge low', '24 miles left. Charging stops are on your route.', ['tt', 'Low battery']],
    ['Stability control off', 'Traction is reduced.', ['tt', 'Stability control off']],
    ['Washer fluid low', 'Refill at your next stop.', ['tt', 'Washer fluid']],
    ['Key not detected', 'Place your phone or key in the cradle.', ['tt', 'Key not detected']],
    ['Lane assist unavailable', 'The camera view is restricted.', ['tt', 'Lane assist']],
    ['Frost warning', 'Outside 3°C. Roads may be icy.', ['tt', 'Frost']],
  ],
  info: [
    ['Doors lock automatically', 'Safelock activates in 10 seconds.', ['ic', 'Lock']],
    ['Service due', 'In 21 days. Book through My Bentley.', ['ic', 'Wrench']],
    ['Charging cable connected', 'Charging starts at 00:30.', ['tt', 'Charging cable']],
    ['Phone key recognised', 'Welcome back.', ['ic', 'Smartphone']],
    ['Time for a break?', 'Services in 6 miles.', ['ic', 'Clock']],
    ['Speed limit', '30 mph', ['ic', 'Gauge']],
  ],
  confirm: [
    ['Ready to drive', 'Select D or R.', ['tt', 'Ready']],
    ['Charge complete', '362 miles of range.', ['ic', 'Charging', 'green']],
    ['Adaptive cruise on', '60 mph, gap 3', ['tt', 'Adaptive cruise']],
  ],
  mode: [
    ['Bentley mode', 'A signature balance of performance and comfort.', ['ic', 'Bentley B']],
    ['Curated Experience on', 'The cabin follows the mode.', ['ic', 'Diamond']],
    ['Dirt & Trail', 'Ride height rising for rough ground.', ['ic', 'Car']],
  ],
}
export function Iod({ tone = 'info', title, body, icon }) {
  const big = tone === 'red'
  return (
    <div className="kb-iod" data-tone={tone} role="group" aria-label={`${title}. ${body}`}>
      <div className="kb-iod-top">
        <span className="kb-iod-back"><Ic name="Arrow Left" /></span>
        {icon && (icon[0] === 'tt'
          ? <Telltale name={icon[1]} size={big ? 44 : 34} k={2 / 3} decorative />
          : <span className={icon[2] ? 'kb-c-' + icon[2] : undefined}><Ic name={icon[1]} /></span>)}
      </div>
      <p className="kb-iod-t">{title}</p>
      <p className="kb-iod-b">{body}</p>
    </div>
  )
}
const IodRow = tone => function IodPart({ shellLight }) {
  return <Stage shellLight={shellLight}><div className="kb-iods">{IODS[tone].map(([t, b, i]) => <Iod key={t} tone={tone} title={t} body={b} icon={i} />)}</div></Stage>
}
// The empty slot: where a message sits in a Kombi template.
export const IodSlot = () => <div className="kb-iod-slot" role="img" aria-label="IOD slot. 400 wide, height hugs the message" />
function IodSlotPart({ shellLight }) {
  return <Stage shellLight={shellLight}><div className="kb-iods"><IodSlot /></div></Stage>
}

function SpeedDials({ shellLight }) {
  return (
    <Stage shellLight={shellLight}>
      <DialDefs />
      <div className="kb-dials">{SPEEDS.map(v => <SpeedDial key={v} value={v} />)}</div>
    </Stage>
  )
}
function Telltales({ shellLight }) {
  return (
    <Stage shellLight={shellLight}>
      <ul className="kb-tts">{TELLTALE_NAMES.map(n => <li key={n}><Telltale name={n} decorative /><span>{n}</span></li>)}</ul>
    </Stage>
  )
}
function CentreViews({ shellLight }) {
  return (
    <Stage shellLight={shellLight}>
      <div className="kb-set">
        <MapView />
        <MapView route />
        <AdasView />
        <DoorView />
        <MapBackground />
      </div>
    </Stage>
  )
}
function PowerDials({ shellLight }) {
  return (
    <Stage shellLight={shellLight}>
      <DialDefs />
      <div className="kb-set">
        <PowerDial value={42} power={42} />
        <PowerDial value={0} power={0} />
        <PowerDial value={150} power={80} />
      </div>
    </Stage>
  )
}

const G1 = 'Speed dial', G2 = 'IODs, driver information messages', G3 = 'Telltales', G4 = 'Two-dial'
export const PARTS = [
  { id: 'speed-dial', title: 'Speed Dial', group: G1, Render: SpeedDials, code: `<SpeedDial value={0} />\n<SpeedDial value={65} unit="mph" max={180} />\n<SpeedDial value={180} />` },
  { id: 'iod-red', title: 'IOD Red', group: G2, Render: IodRow('red'), code: `<Iod tone="red" title="Brake system"\n  body="Stop safely. Brake fluid level is low."\n  icon={['tt', 'Brake system']} />` },
  { id: 'iod-amber', title: 'IOD Amber', group: G2, Render: IodRow('amber'), code: `<Iod tone="amber" title="Tyre pressure low"\n  body="Front right 2.1 bar. Check soon."\n  icon={['tt', 'Tyre pressure']} />` },
  { id: 'iod-info', title: 'IOD Info', group: G2, Render: IodRow('info'), code: `<Iod tone="info" title="Service due"\n  body="In 21 days. Book through My Bentley."\n  icon={['ic', 'Wrench']} />` },
  { id: 'iod-confirm', title: 'IOD Confirm', group: G2, Render: IodRow('confirm'), code: `<Iod tone="confirm" title="Ready to drive"\n  body="Select D or R."\n  icon={['tt', 'Ready']} />` },
  { id: 'iod-mode', title: 'IOD Mode', group: G2, Render: IodRow('mode'), code: `<Iod tone="mode" title="Bentley mode"\n  body="A signature balance of performance and comfort."\n  icon={['ic', 'Bentley B']} />` },
  { id: 'iod-slot', title: 'IOD Slot', group: G2, Render: IodSlotPart, code: `<div className="kb-iods">\n  <IodSlot />\n</div>` },
  { id: 'telltales', title: 'Telltales', group: G3, Render: Telltales, code: `<Telltale name="Main beam" />\n<Telltale name="Brake system" />\n<Telltale name="Tyre pressure" size={34} k={2 / 3} />` },
  { id: 'centre-view', title: 'Centre View', group: G4, Render: CentreViews, code: `<MapView />\n<MapView route />\n<AdasView />\n<DoorView />\n<MapBackground />` },
  { id: 'power-dial', title: 'Power Dial', group: G4, Render: PowerDials, code: `<PowerDial value={42} power={42} />\n<PowerDial value={0} power={0} />\n<PowerDial value={150} power={80} />` },
]
const SECTIONS = [[G1, 'Speed Dial'], [G2, 'IODs, Driver Information Messages'], [G3, 'Telltales'], [G4, 'Two-Dial', 'kb-row']]

export default function Kombi(props) {
  return (
    <article className="bd kb">
      <header><h1>Kombi Cluster</h1></header>
      {SECTIONS.map(([g, title, cls]) => (
        <section className="bd-sec" key={g}>
          <h2>{title}</h2>
          <div className={'kb-parts' + (cls ? ' ' + cls : '')}>{PARTS.filter(p => p.group === g).map(p => <p.Render key={p.id} {...props} />)}</div>
        </section>
      ))}
    </article>
  )
}
