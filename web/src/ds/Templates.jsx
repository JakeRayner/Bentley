import React from 'react'
import './board.css'
import './Kombi.css'
import './Templates.css'
import './InCarComponents.css'
import './Controls.css'
import './Inputs.css'
import { Icon } from '../icons.jsx'
import ClimateBar from './ClimateBar.jsx'
import { CrystalDial, DialDefs, Telltale } from './Kombi.dial.jsx'
import { MapBackground } from './Kombi.views.jsx'
import { Iod } from './Kombi.jsx'
import { TT_SIZE, TT_SLOTS, K_TEXT, K_ZONES } from './Kombi.layout.js'
import { Spec, Vars, Var } from './Controls.kit.jsx'

// Board 05 Templates, head unit and Kombi (Figma 353:25835). In-car only.
// Every screen is built at its true size (head unit 1668 x 1592, Kombi 1920 x 506) and scaled down to fit.
const S = 0.25
function Screen({ w, h, label, className = '', s: k = S, children }) {
  return (
    <div className="tp-fit" style={{ width: w * k, height: h * k }}>
      <div className={'tp-screen ' + className} style={{ width: w, height: h, transform: `scale(${k})` }} role="img" aria-label={label}>{children}</div>
    </div>
  )
}
const Zone = ({ x, y, w, h, clip, label, lx = 12, ly = 10, size = 22 }) => (
  <div className={'tp-zone' + (clip ? ' tp-clip' : '')} style={{ left: x, top: y, width: w, height: h }}><span style={{ left: lx, top: ly, fontSize: size }}>{label}</span></div>
)

// Head unit zones
function HeadUnitZones() {
  return (
    <Screen w={1668} h={1592} className="tp-zones" label="Head unit zones: status bar, content, crease where the screen curves, climate status">
      <Zone x={0} y={0} w={1668} h={96} clip label="Status bar" />
      <Zone x={0} y={96} w={1668} h={974} clip label="Content" />
      <Zone x={0} y={1452} w={1668} h={140} clip label="Climate status" />
      <Zone x={0} y={1070} w={1668} h={382} clip label="Crease. The screen curves below this line." size={20} />
    </Screen>
  )
}

// Kombi base: range, time, mode, gear, telltales, shortcuts and the camera notch, laid out as in the car (Kombi.layout.js).
// Telltale lines are set for the scaled screen, so they stay in proportion to the 28 px symbol.
const Tt = ({ name, x, y }) => <span className="tp-tt" style={{ left: x, top: y }}><Telltale name={name} size={TT_SIZE} k={.22} decorative /></span>
const at = ([x, y]) => ({ left: x, top: y })
// The Kombi's own furniture: each piece is a component, so a Kombi screen is built from them.
export const KRange = ({ style }) => <div className="tp-k-range" style={style}><Icon name="battery" size={24} /><span>176 mi</span></div>
export const KTime = ({ style }) => <span className="tp-k-time" style={style}>19:19</span>
export const KMode = ({ style }) => <span className="tp-k-mode" style={style}>Bentley</span>
export const KGear = ({ style, gear = 'D' }) => <span className="tp-k-gear" style={style}>{gear}</span>
function KombiBase({ gear = 'D', telltales = true }) {
  return (
    <>
      <KRange style={at(K_TEXT.range)} />
      <KTime style={at(K_TEXT.time)} />
      <KMode style={at(K_TEXT.mode)} />
      <KGear style={at(K_TEXT.gear)} gear={gear} />
      {telltales && TT_SLOTS.map(([n, x, y]) => <Tt key={n} name={n} x={x} y={y} />)}
      {['car', 'nav', 'play'].map((n, i) => <span key={n} className="tp-k-short" style={{ left: 908 + 40 * i }}><Icon name={n} size={24} /></span>)}
    </>
  )
}
const Notch = () => <svg className="tp-notch" width="645" height="92" viewBox="0 0 374 53" preserveAspectRatio="none" aria-hidden="true"><path d="M15.6396 25.3701C24.5141 9.69181 41.1367 0 59.1524 0H314.848C332.863 0 349.486 9.69183 358.36 25.3701L374 53H0L15.6396 25.3701Z" /></svg>
// An IOD example in a side slot (Kombi / IOD by position, Left or Right): 400 wide, top at 64.
const SideIod = ({ x, tone = 'info', title, body, icon }) => <div className="tp-iod" style={{ left: x }}><Iod tone={tone} title={title} body={body} icon={icon} /></div>
export const Kombi = ({ label, children, gear, telltales, iods = [], back, s }) => (
  <Screen w={1920} h={506} label={label} className="tp-kombi" s={s}>
    <div className="tp-k-amb" />
    {back}
    <KombiBase gear={gear} telltales={telltales} />
    {children}
    <Notch />
    {iods.map(p => <SideIod key={p.x} {...p} />)}
  </Screen>
)
function KombiZones() {
  return (
    <Screen w={1920} h={506} label="Kombi zones: telltales at both ends and in the two strips either side of the driver camera, range, dial, shortcuts, time, mode and gear, and the area blocked by the driver camera" className="tp-kombi">
      <div className="tp-k-amb" />
      <KombiBase />
      <Notch />
      {K_ZONES.map(([x, y, w, h, l, lx, ly]) => <Zone key={x + l} x={x} y={y} w={w} h={h} label={l} lx={lx} ly={ly} size={14.29} />)}
      <Zone x={728} y={40} w={464} h={426} clip label="Dial" lx={22} ly={40} size={14.29} />
      <Zone x={896} y={12} w={128} h={44} clip label="Shortcuts" lx={0} ly={50} size={14.29} />
      <Zone x={637.5} y={414} w={645} h={92} clip label="Blocked by driver camera" />
    </Screen>
  )
}

// Head unit page templates
function StatusBar() {
  return (
    <div className="tp-status">
      <span className="tp-st-home"><Icon name="home" size={40} /></span>
      <span className="tp-st-mid">{['nav', 'play', 'phone', 'car'].map(n => <Icon key={n} name={n} size={40} />)}</span>
      <span className="tp-st-sys"><Icon name="wifi" size={34} /><i className="tp-signal"><b /><b /><b /><b /></i><span>19:19</span></span>
    </div>
  )
}
const ClimateStrip = () => <div className="tp-climate"><ClimateBar /></div>
const Guide = ({ x, w, label, y = 124, h = 1296 }) => <div className="tp-guide" style={{ left: x, top: y, width: w, height: h }}><span>{label}</span></div>
export function HeadUnit({ label, children, header, divider, s }) {
  return (
    <Screen w={1668} h={1592} label={label} className="tp-hu" s={s}>
      <div className="tp-hu-amb" />
      {header || <StatusBar />}
      <ClimateStrip />
      <div className="tp-crease"><span>Crease: curved touch area below</span></div>
      {divider && <i className="tp-divider" />}
      {children}
    </Screen>
  )
}
// name, label, divider, header, guides
const HU = [
  ['Rail and Two Columns', 'Head unit template, rail and two columns', true, null, [[48, 560, 'Menu rail 560'], [608, 64, ''], [672, 462, 'Column 1  462'], [1158, 462, 'Column 2  462']]],
  ['Rail and One Column', 'Head unit template, rail and one column', true, null, [[48, 560, 'Menu rail 560'], [608, 64, ''], [672, 948, 'Column  948']]],
  ['Full Width, Two Columns', 'Head unit template, full width, two columns', false, null, [[48, 774, 'Column 1  774'], [846, 774, 'Column 2  774']]],
  ['Car Off, Two Columns', 'Head unit template, car off, two columns under an overlay header', false, <div className="tp-overlay" key="o"><span>Goodbye</span><i><Icon name="close" size={40} /></i></div>, [[48, 774, 'Column 1  774', 150, 1270], [846, 774, 'Column 2  774', 150, 1270]]],
]

// Resting state: the two wings of light either side of the speed. Drawn here; the sparkle is seeded so it never changes.
const rnd = (s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296 })(1919)
const bez = (p0, p1, p2, p3, t) => { const u = 1 - t; return u * u * u * p0 + 3 * u * u * t * p1 + 3 * u * t * t * p2 + t * t * t * p3 }
// find t on a curve whose x falls as t grows
const solve = (xf, x) => { let lo = 0, hi = 1; for (let i = 0; i < 22; i++) { const m = (lo + hi) / 2; if (xf(m) > x) lo = m; else hi = m } return (lo + hi) / 2 }
const upperY = x => bez(88, 66, 30, 30, solve(t => bez(746, 582, 386, 28, t), x))
const lowerY = x => bez(160.12, 148.12, 140, 160.12, solve(t => bez(748, 588.67, 230, 20, t), x))
const PROFILE = [[0, 0], [.1, .41], [.3, .9], [.65, .72], [.88, .09], [1, 0]]
const density = t => { for (let i = 1; i < PROFILE.length; i++) { const [p0, v0] = PROFILE[i - 1], [p1, v1] = PROFILE[i]; if (t <= p1) return v0 + (v1 - v0) * (t - p0) / (p1 - p0) } return 0 }
const SPARKLE = (() => {
  const d = { dust: '', blue: '', teal: '', ice: '' }
  for (let i = 0; i < 5200; i++) {
    const x = 20 + rnd() * 728, keep = rnd(), v = rnd(), pick = rnd(), size = rnd()
    if (keep > density((x - 20) / 728)) continue
    const yu = upperY(x) + 2, yl = lowerY(x) - 2
    const kind = pick < .46 ? 'dust' : pick < .78 ? 'blue' : pick < .9 ? 'teal' : 'ice'
    const y = kind === 'teal' ? yu + (yl - yu) * v * .6 : yu + (yl - yu) * v
    const r = kind === 'ice' ? .5 + size * .7 : .35 + size * .6
    d[kind] += `M${(x - r).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y - r).toFixed(1)}L${(x + r).toFixed(1)} ${y.toFixed(1)}L${x.toFixed(1)} ${(y + r).toFixed(1)}Z`
  }
  return d
})()
export function Wing({ right }) {
  return (
    <svg className={'tp-wing' + (right ? ' tp-wing-r' : '')} width="768" height="190" viewBox="0 0 768 190" aria-hidden="true">
      <path d="M746 88C582 66 386 30 28 30L20 160.1C230 140 588.7 148.1 748 160.1Z" className="tp-w-haze" />
      <path d={SPARKLE.dust} className="tp-w-dust" /><path d={SPARKLE.blue} className="tp-w-blue" /><path d={SPARKLE.teal} className="tp-w-teal" /><path d={SPARKLE.ice} className="tp-w-ice" />
      <path d="M746 88C582 66 386 30 28 30" stroke="url(#tp-wing-u)" className="tp-w-line tp-w-up" />
      <path d="M748 160.1C588.7 148.1 230 140 20 160.1" stroke="url(#tp-wing-l)" className="tp-w-line tp-w-low" />
    </svg>
  )
}
export const WingDefs = () => (
  <svg width="0" height="0" aria-hidden="true" className="kb-defs">
    <defs>
      <linearGradient id="tp-wing-u" gradientUnits="userSpaceOnUse" x1="746" y1="0" x2="28" y2="0"><stop offset="0" className="tp-wu0" stopOpacity="0" /><stop offset=".06" className="tp-wu0" stopOpacity=".55" /><stop offset=".3" className="tp-wu1" /><stop offset=".85" className="tp-wu0" stopOpacity=".8" /><stop offset="1" className="tp-wu0" stopOpacity="0" /></linearGradient>
      <linearGradient id="tp-wing-l" gradientUnits="userSpaceOnUse" x1="748" y1="0" x2="20" y2="0"><stop offset="0" className="tp-wl0" stopOpacity="0" /><stop offset=".06" className="tp-wl0" stopOpacity=".55" /><stop offset=".3" className="tp-wl1" /><stop offset=".85" className="tp-wl0" stopOpacity=".8" /><stop offset="1" className="tp-wl0" stopOpacity="0" /></linearGradient>
    </defs>
  </svg>
)
// IOD examples in the side slots, never an empty slot
export const RESTING = [
  { x: 420, title: '176 mi range', body: '74% charge. Averaging 3.1 mi/kWh.', icon: ['ic', 'Battery'] },
  { x: 1100, title: 'Home', body: 'Call in progress, 02:14', icon: ['ic', 'Phone'] },
]
export const OPERATIONAL = [
  { x: 180, title: 'In 200 yd, turn left', body: 'Onto Pyms Lane, Crewe.', icon: ['ic', 'Navigate'] },
  { x: 1340, title: 'Clair de Lune', body: 'Debussy', icon: ['ic', 'Music'] },
]
// The Kombi dials are the design system dials (Dials: Speed Dial, Power Dial), drawn at 500. power: the share of full power, which makes it the Power Dial.
export const Dial = ({ x, value, unit, frac, power }) => <div className="tp-dial" style={{ left: x }}><CrystalDial value={value} unit={unit} frac={power !== undefined ? power / 100 : frac} size={500} label={power !== undefined ? `${value} kilowatts, ${power} per cent of full power` : undefined} /></div>

// Every stage is the in-car canvas, with the marker and artwork colours of this board.
const St = ({ shellLight, children }) => <div className="bd-stage hmi-stage kb-stage tp-stage" data-theme={shellLight ? 'daylight' : 'bentley'}>{children}</div>

// Kombi furniture as parts of the design system (In-Car, Screen Furniture)
const Bit = ({ shellLight, children }) => <St shellLight={shellLight}><div className="tp-bit">{children}</div></St>
export const PARTS = [
  { id: 'kombi-range', title: 'Kombi Range', Render: p => <Bit {...p}><KRange /></Bit>, code: `<KombiRange miles={176} />` },
  { id: 'kombi-time', title: 'Kombi Time', Render: p => <Bit {...p}><KTime /></Bit>, code: `<KombiTime />` },
  { id: 'kombi-mode', title: 'Kombi Mode', Render: p => <Bit {...p}><KMode /></Bit>, code: `<KombiMode mode="Bentley" />` },
  { id: 'kombi-gear', title: 'Kombi Gear', Render: p => <Bit {...p}><KGear /></Bit>, code: `<KombiGear gear="D" />` },
  { id: 'kombi-camera', title: 'Kombi Camera Area', Render: p => <Bit {...p}><Notch /></Bit>, code: `<KombiCameraArea />` },
]

export default function Templates({ shellLight }) {
  return (
    <article className="bd tp">
      <header><h1>Templates</h1></header>
      <section className="bd-sec">
        <h2 className="bd-h">In-Car</h2>
        <div className="bd-specs">
          <Spec title="Head Unit, Centre Display">
            <St shellLight={shellLight}><Var name="1668 × 1592 px, 12.25 in, about 188 ppi"><HeadUnitZones /></Var></St>
          </Spec>
          <Spec title="Kombi, Driver Display">
            <St shellLight={shellLight}><Var name="1920 × 506 px, proposal"><KombiZones /></Var></St>
          </Spec>
          <Spec title="Head Unit Templates">
            <St shellLight={shellLight}>
              <Vars w={1668 * S}>
                {HU.map(([name, label, divider, header, guides]) => (
                  <Var key={name} name={name}>
                    <HeadUnit label={label} divider={divider} header={header}>{guides.map(([x, w, l, y, h]) => <Guide key={x} x={x} w={w} label={l} y={y} h={h} />)}</HeadUnit>
                  </Var>
                ))}
              </Vars>
            </St>
          </Spec>
          <Spec title="Kombi Templates">
            <St shellLight={shellLight}>
              <DialDefs /><WingDefs />
              <Vars w={1920 * S}>
                <Var name="Welcome">
                  <Kombi label="Kombi template, welcome. Welcome Jake" gear="P"><p className="tp-k-greet" style={{ top: 210 }}>Welcome Jake</p></Kombi>
                </Var>
                <Var name="Goodbye">
                  <Kombi label="Kombi template, goodbye. Goodbye Jake, with the trip summary" gear="P">
                    <p className="tp-k-greet" style={{ top: 150 }}>Goodbye Jake</p>
                    <dl className="tp-k-trip"><div><dt>Driving time</dt><dd>2 min</dd></div><div><dt>Average speed</dt><dd>0 mph</dd></div><div><dt>Distance</dt><dd>0.0 mi</dd></div></dl>
                  </Kombi>
                </Var>
                <Var name="Resting">
                  <Kombi label="Kombi template, resting. Speed 0 mph between two wings of light, no telltales. Range and efficiency left, a phone call right" gear="P" telltales={false} iods={RESTING}>
                    <Wing /><Wing right />
                    <span className="tp-k-speed">0</span><span className="tp-k-unit">mph</span>
                  </Kombi>
                </Var>
                <Var name="Operational">
                  <Kombi label="Kombi template, operational. Speed dial in the centre, the next turn left and now playing right" iods={OPERATIONAL}><Dial x={710} value={65} unit="mph" frac={65 / 180} /></Kombi>
                </Var>
                <Var name="Two-Dial">
                  <Kombi label="Kombi template, two-dial. Speed dial left, power dial right, map between" back={<div className="tp-map"><MapBackground /></div>}>
                    <Dial x={268} value={65} unit="mph" frac={65 / 180} /><Dial x={1171} value={42} unit="kW" power={42} />
                  </Kombi>
                </Var>
              </Vars>
            </St>
          </Spec>
        </div>
      </section>
    </article>
  )
}

// The in-car Home, as the Figma screen "In-car / Home" (1 Car, Now, Design System Applied):
// voice search, ten glass app tiles in two rows, page dots, the Detox button (Tertiary), the climate strip.
const HOME_APPS = [['nav', 'Navigation'], ['play', 'Media'], ['phone', 'Phone'], ['car', 'Car'], ['heart', 'Wellbeing Coach'], ['route', 'Android Auto'], ['volume', 'Sound'], ['appStudio', 'App Studio'], ['smartphone', 'Devices'], ['radio', 'Radio']]
export function InCarHome({ onApp, s = .62 }) {
  return (
    <HeadUnit label="In-car Home" s={s}>
      <div className="tp-home-search inp-voice" role="search"><Icon name="search" size={32} /><span>Search</span><Icon name="mic" size={32} /></div>
      <div className="tp-home-grid">{HOME_APPS.map(([i, l]) => <button key={l} type="button" className="icc-tile icc-glass" onClick={() => onApp && onApp(l)}><Icon name={i} size={84} /><span>{l}</span></button>)}</div>
      <div className="tp-home-dots" aria-hidden="true"><i className="on" /><i /><i /></div>
      <div className="tp-home-detox ctl-stage ctl-car hmi-stage"><button type="button" className="ctl-btn primary lg"><span>Detox</span></button></div>
    </HeadUnit>
  )
}
