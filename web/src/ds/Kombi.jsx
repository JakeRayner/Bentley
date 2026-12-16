import React from 'react'
import './board.css'
import './Kombi.css'
import { CrystalDial, DialDefs, Telltale, TELLTALE_NAMES, Ic } from './Kombi.dial.jsx'
import { MapView, AdasView, DoorView, MapBackground } from './Kombi.views.jsx'
import { Stage, Spec, Vars, Var } from './Controls.kit.jsx'
import { TT_SIZE, TT_SLOTS, K_TEXT } from './Kombi.layout.js'
import { Icon } from '../icons.jsx'

// Board 13 Kombi cluster (Figma 208:11808). In-car only. Each part below is one component of the board.
const St = ({ shellLight, children }) => <Stage exp="car" shellLight={shellLight} cls="kb">{children}</Stage>

// Speed dial: 0 to 180 mph in steps of five. The light sweeps 1.5 degrees for each mph.
const SPEEDS = Array.from({ length: 37 }, (_, i) => i * 5)
export function SpeedDial({ value = 0, unit = 'mph', max = 180, ...rest }) {
  return <CrystalDial value={value} unit={unit} frac={value / max} {...rest} />
}
// Power dial: the figure is kW, the light is the share of full power.
export function PowerDial({ value = 0, power = 0, ...rest }) {
  return <CrystalDial value={value} unit="kW" frac={power / 100} label={`${value} kilowatts, ${power} per cent of full power`} {...rest} />
}
// A set of dials is drawn small: the 560 dial without its glow margin, in a 192 box.
const SMALL = { size: 192, inset: 48 }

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
    ['176 mi range', '74% charge. Averaging 3.1 mi/kWh.', ['ic', 'Battery']],
    ['In 200 yd, turn left', 'Onto Pyms Lane, Crewe.', ['ic', 'Navigate']],
    ['Clair de Lune', 'Debussy', ['ic', 'Music']],
    ['Home', 'Call in progress, 02:14', ['ic', 'Phone']],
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
  return <St shellLight={shellLight}><Vars w={400}>{IODS[tone].map(([t, b, i]) => <Iod key={t} tone={tone} title={t} body={b} icon={i} />)}</Vars></St>
}
// IODs by position (Figma "Kombi / IOD by position"). Left and Right are the side slots, 400 x 184, the message at the top.
// Centre is the space between the two dials, 400 x 400: the map fills it, a message sits in the middle.
const INFO = Object.fromEntries(IODS.info.map(([t, b, i]) => [t, { title: t, body: b, icon: i }]))
export const IodPos = ({ pos, children }) => <div className="kb-pos" data-pos={pos.toLowerCase()}>{children}</div>
function IodPositions({ shellLight }) {
  return (
    <St shellLight={shellLight}>
      <Vars className="kb-pos-row">
        <Var name="Left, next turn"><IodPos pos="Left"><Iod {...INFO['In 200 yd, turn left']} /></IodPos></Var>
        <Var name="Right, now playing"><IodPos pos="Right"><Iod {...INFO['Clair de Lune']} /></IodPos></Var>
        <Var name="Centre, map with route"><IodPos pos="Centre"><MapView route /></IodPos></Var>
        <Var name="Centre, message"><IodPos pos="Centre"><Iod tone="confirm" title="Adaptive cruise on" body="60 mph, gap 3" icon={['tt', 'Adaptive cruise']} /></IodPos></Var>
      </Vars>
    </St>
  )
}
// The empty slot is the empty state only: screens always show a real message.
export const IodSlot = () => <div className="kb-iod-slot" role="img" aria-label="IOD slot, empty state. 400 wide, height hugs the message" />
function IodSlotPart({ shellLight }) {
  return (
    <>
      <IodPositions shellLight={shellLight} />
      <St shellLight={shellLight}><Var name="Empty state, never a screen example"><IodSlot /></Var></St>
    </>
  )
}

// board: on the board the dials are a small set. On its own page a part shows one dial at full size first.
function SpeedDials({ shellLight, board }) {
  return (
    <>
      {!board && <St shellLight={shellLight}><DialDefs /><SpeedDial value={65} /></St>}
      <St shellLight={shellLight}>
        {board && <DialDefs />}
        <Vars w={SMALL.size}>{SPEEDS.map(v => <Var key={v} name={v + ' mph'}><SpeedDial value={v} {...SMALL} /></Var>)}</Vars>
      </St>
    </>
  )
}
// Where the telltales sit on the Kombi, as in the car: drawn at 1920 x 506 and shown at 0.58.
const KS = 0.58
function TelltaleLayout() {
  return (
    <div className="kb-lay-fit" style={{ width: 1920 * KS, height: 506 * KS }}>
      <div className="kb-lay" style={{ transform: `scale(${KS})` }} role="img" aria-label="Telltale layout on the Kombi: lighting at the left end, driver assistance under the left dial, time and warnings under the right dial, seat belt, airbag, brakes, hazard, mode and gear at the right end. The driver camera area at the bottom centre stays empty.">
        <div className="kb-lay-range" style={{ left: K_TEXT.range[0], top: K_TEXT.range[1] }}><Ic name="Battery" size={24} /><span>176 mi</span></div>
        <span className="kb-lay-time" style={{ left: K_TEXT.time[0], top: K_TEXT.time[1] }}>19:19</span>
        <span className="kb-lay-mode" style={{ left: K_TEXT.mode[0], top: K_TEXT.mode[1] }}>Bentley</span>
        <span className="kb-lay-gear" style={{ left: K_TEXT.gear[0], top: K_TEXT.gear[1] }}>D</span>
        {TT_SLOTS.map(([n, x, y]) => <span key={n} className="kb-lay-tt" style={{ left: x, top: y }}><Telltale name={n} size={TT_SIZE} k={.34} decorative /></span>)}
        {['car', 'nav', 'play'].map((n, i) => <span key={n} className="kb-lay-short" style={{ left: 908 + 40 * i }}><Icon name={n} size={24} /></span>)}
        <svg className="kb-lay-notch" width="645" height="92" viewBox="0 0 374 53" preserveAspectRatio="none" aria-hidden="true"><path d="M15.6396 25.3701C24.5141 9.69181 41.1367 0 59.1524 0H314.848C332.863 0 349.486 9.69183 358.36 25.3701L374 53H0L15.6396 25.3701Z" /></svg>
      </div>
    </div>
  )
}
function Telltales({ shellLight }) {
  return (
    <>
      <St shellLight={shellLight}><Var name="Layout, 1920 × 506"><TelltaleLayout /></Var></St>
      <St shellLight={shellLight}>
        <Vars w={168}>{TELLTALE_NAMES.map(n => <Var key={n} name={n}><Telltale name={n} decorative /></Var>)}</Vars>
      </St>
    </>
  )
}
// Centre View (17 Dec, Jake): just the different IODs, the messages the centre of the cluster shows
function CentreViews({ shellLight }) {
  return (
    <St shellLight={shellLight}>
      <Vars col className="kb-views">
        {['red', 'amber', 'info', 'confirm', 'mode'].map(tone => (
          <Var key={tone} name={tone[0].toUpperCase() + tone.slice(1)}><Vars w={400}>{IODS[tone].map(([t, b, i]) => <Iod key={t} tone={tone} title={t} body={b} icon={i} />)}</Vars></Var>
        ))}
      </Vars>
    </St>
  )
}
// kW shown, share of full power. The share is the caption: the dial prints the kW itself.
const POWERS = [[42, 42], [0, 0], [150, 80]]
function PowerDials({ shellLight, board }) {
  return (
    <>
      {!board && <St shellLight={shellLight}><DialDefs /><PowerDial value={42} power={42} /></St>}
      <St shellLight={shellLight}>
        {board && <DialDefs />}
        <Vars>{POWERS.map(([v, p]) => <Var key={v} name={p + '%'}><PowerDial value={v} power={p} {...SMALL} /></Var>)}</Vars>
      </St>
    </>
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
  { id: 'iod-slot', title: 'IOD Slot', group: G2, Render: IodSlotPart, code: `<IodPos pos="Left"><Iod tone="info" title="In 200 yd, turn left" body="Onto Pyms Lane, Crewe." icon={['ic', 'Navigate']} /></IodPos>\n<IodPos pos="Centre"><MapView route /></IodPos>\n<IodPos pos="Right"><Iod tone="info" title="Clair de Lune" body="Debussy" icon={['ic', 'Music']} /></IodPos>\n<IodSlot />` },
  { id: 'telltales', title: 'Telltales', group: G3, Render: Telltales, code: `<Telltale name="Main beam" />\n<Telltale name="Brake system" />\n<Telltale name="Tyre pressure" size={34} k={2 / 3} />` },
  { id: 'centre-view', title: 'Centre View', group: G4, Render: CentreViews, code: `<Iod tone="red" title="Brake system" body="Stop safely." />\n<Iod tone="amber" … />\n<Iod tone="info" … />\n<Iod tone="confirm" … />\n<Iod tone="mode" … />` },
  { id: 'power-dial', title: 'Power Dial', group: G4, Render: PowerDials, code: `<PowerDial value={42} power={42} />\n<PowerDial value={0} power={0} />\n<PowerDial value={150} power={80} />` },
]
const SECTIONS = [[G1, 'Speed Dial'], [G2, 'IODs, Driver Information Messages'], [G3, 'Telltales'], [G4, 'Two-Dial']]

export default function Kombi(props) {
  return (
    <article className="bd kb">
      <header><h1>Kombi Cluster</h1></header>
      {SECTIONS.map(([g, title]) => (
        <section className="bd-sec" key={g}>
          <h2 className="bd-h">{title}</h2>
          <div className="bd-specs">
            {PARTS.filter(p => p.group === g).map(p => (
              // a group of one part carries the part's name already, so the specimen needs no second title
              p.title === title
                ? <div className="bd-spec" key={p.id}><p.Render {...props} board /></div>
                : <Spec key={p.id} title={p.title}><p.Render {...props} board /></Spec>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
