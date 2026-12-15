// In-Car Components: the Figma board "12 In-car components" (42:2) built as live parts.
// PARTS holds one entry per component on the board, in board order. The page below is only the
// title plus every part as a specimen under its group title, so the board page and the parts cannot drift apart.
import ClimateBar from './ClimateBar.jsx'
import { StreetMap } from './Kombi.views.jsx'
import './Kombi.css'
import React, { useLayoutEffect, useRef, useState } from 'react'
import './board.css'
import './InCarComponents.css'
import { MODES } from '../data.js'
import { Icon } from '../icons.jsx'
import { Vars, Var, Spec, Matrix, useRoom } from './Controls.kit.jsx'
import { EXTRA } from './InCarComponents.icons.js'
import { streamPaths, gaugeCuts, gaugeGlitter } from './InCarComponents.art.js'

const themeOf = light => (light ? 'daylight' : 'bentley')
// A drive mode is a theme. On light it takes its light pair; two modes have no light pair yet and keep the page theme.
const modeTheme = (m, light) => (light ? m.light || undefined : m.id)

// Library icon by name, or one of the board icons the library does not hold yet. Always a 1 px line.
function Ic({ name, size = 24 }) {
  const parts = EXTRA[name]
  if (!parts) return <Icon name={name} size={size} />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      {parts.map(([d, x, y], i) => <path key={i} d={d} transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

// Every part renders inside its own stage: the shared soft shadow box (board.css), in the in-car theme,
// as wide as its content. So a part works on its own page too.
function Stage({ light, className = '', children }) {
  return <div className={'bd-stage hmi-stage icc-stage' + (className ? ' ' + className : '')} data-theme={themeOf(light)}>{children}</div>
}

const GAP = 24  // between specimens in a row, and between variants (board.css)
const CAP = 480 // the tallest a piece of artwork is drawn on the board
const px = (node, a, b) => { const cs = getComputedStyle(node); return parseFloat(cs[a]) + parseFloat(cs[b]) }
// The page column a part sits in: the board's row of specimens, or the part's own page.
const hostOf = el => el.closest('.bd-specs,.pp-ex') || el.parentNode

// A whole figure at its real size (w x h), drawn smaller only when the page cannot hold it. Everything inside stays live DOM.
// cols: how many of these share a row on the board. art: full-screen artwork, which is also kept to CAP high on the
// board and to the height of the window on its own page. min stops a bar shrinking past the point where it can be
// read; below that the stage scrolls sideways instead.
function Fit({ w, h, min = 0, cols = 1, art, children }) {
  const ref = useRef(null)
  const [s, setS] = useState(1)
  useLayoutEffect(() => {
    const el = ref.current
    const host = hostOf(el), stage = el.closest('.bd-stage')
    const calc = () => {
      const own = host.matches('.pp-ex')
      const row = host.clientWidth - px(host, 'paddingLeft', 'paddingRight')
      const pad = stage ? px(stage, 'paddingLeft', 'paddingRight') : 0
      const n = own || (row - GAP) / 2 - pad < 320 ? 1 : cols
      const room = (row - (n - 1) * GAP) / n - pad
      const tall = !art ? Infinity : own ? Math.max(CAP, window.innerHeight - (el.getBoundingClientRect().top + window.scrollY) - 48) : CAP
      const fit = Math.min(1, room / w, tall / h)
      setS(Math.max(min, fit < 1 ? Math.floor(w * fit) / w : 1))
    }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(host)
    window.addEventListener('resize', calc)
    return () => { ro.disconnect(); window.removeEventListener('resize', calc) }
  }, [w, h, min, cols, art])
  return (
    <div ref={ref} className="icc-fit" style={{ width: w * s, height: h * s }}>
      <div style={{ width: w, height: h, transform: s < 1 ? `scale(${s})` : undefined }}>{children}</div>
    </div>
  )
}

/* ---------- Car assets ---------- */
const CAR_FRONT = './ds/incar/car-front.webp', CAR_TOP = './ds/incar/car-top.webp'
// Every angle we have: the studio front three-quarter and top-down, and the cut-outs from bentleymotors.com,
// all at 0 saturation with one matching ground shadow. A CAD render at the highest poly count replaces them later.
const ANGLES = [['Front 3/4', CAR_FRONT, 640, 302], ['Front 3/4, Low', './ds/car/front34.webp', 640, 280], ['Front 3/4, Near', './ds/car/front.webp', 540, 300],
  ['Side, Left', './ds/car/side-left.webp', 640, 256], ['Side, Right', './ds/car/side-right.webp', 640, 256], ['Rear 3/4', './ds/car/rear34.webp', 600, 287],
  ['Rear 3/4, High', './ds/car/rear34-high.webp', 570, 302], ['Top-Down', CAR_TOP, 143, 302]]
const INTERIORS = [1, 2, 3, 4].map(i => './ds/car/interior-' + i + '.webp')
function CarRender({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Vars className="icc-cars">
        {ANGLES.map(([n, src, w, h]) => <Var key={n} name={n}><img src={src} width={w} height={h} alt={'Torcal, ' + n.toLowerCase()} /></Var>)}
      </Vars>
      <Vars className="icc-cars icc-interiors">
        {INTERIORS.map((src, i) => <Var key={src} name={'Interior ' + (i + 1)}><img src={src} width="480" height="270" alt="Torcal cabin" /></Var>)}
      </Vars>
    </Stage>
  )
}

/* ---------- Backgrounds ---------- */
// Nine rays fan out from one point above the display (834, -260). [left, width, clip polygon]
const RAYS = [
  [0, 1520, '1520px 0,0 1760px,180px 1760px'], [472, 1048, '1048px 0,0 1760px,120px 1760px'], [838, 682, '682px 0,0 1760px,220px 1760px'],
  [1242, 278, '278px 0,0 1760px,140px 1760px'], [1520, 260, '0 0,0 1760px,260px 1760px'], [1520, 548, '0 0,388px 1760px,548px 1760px'],
  [1520, 906, '0 0,706px 1760px,906px 1760px'], [1520, 1230, '0 0,1110px 1760px,1230px 1760px'], [1520, 1650, '0 0,1470px 1760px,1650px 1760px'],
]
const Rays = () => <div className="icc-rays">{RAYS.map(([left, width, pts], i) => <i key={i} style={{ left, width, clipPath: `polygon(${pts})` }} />)}</div>

function AmbientLight({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1668} h={1592} cols={2} art>
        <div className="icc-bg icc-amb" role="img" aria-label="Ambient light background">
          <span className="icc-glow icc-l1" /><span className="icc-glow icc-l2" /><span className="icc-sweep" /><Rays /><span className="icc-vig" />
        </div>
      </Fit>
    </Stage>
  )
}
function LightBackground({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1668} h={1592} cols={2} art>
        <div className="icc-bg icc-lbg" role="img" aria-label="Light background"><span className="icc-glow icc-l1" /><Rays /></div>
      </Fit>
    </Stage>
  )
}
function KombiAmbient({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1920} h={506} art>
        <div className="icc-bg icc-kom" role="img" aria-label="Kombi ambient background">
          <span className="icc-glow icc-l1" /><span className="icc-glow icc-l2" /><span className="icc-glow icc-l3" /><span className="icc-vig" />
        </div>
      </Fit>
    </Stage>
  )
}
function LightStream({ shellLight }) {
  const [p1, p2, p3, p4] = streamPaths()
  return (
    <Stage light={shellLight}>
      <Fit w={640} h={120}>
        <div className="icc-stream" role="img" aria-label="Light stream">
          <span className="icc-sglow" />
          <svg width="640" height="120" viewBox="0 0 640 120" aria-hidden="true"><path className="icc-p1" d={p1} /><path className="icc-p2" d={p2} /><path className="icc-p3" d={p3} /><path className="icc-p4" d={p4} /></svg>
          <span className="icc-edge" />
        </div>
      </Fit>
    </Stage>
  )
}
// The wings are the Bentley mark already in the site, used as a mask so the silver is drawn live.
const WINGS_MASK = { WebkitMask: 'url(./assets/wings-negative.svg) -100px -77px / 560px 315px no-repeat', mask: 'url(./assets/wings-negative.svg) -100px -77px / 560px 315px no-repeat' }
function DetoxWings({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1280} h={840} art>
        <div className="icc-detox" role="img" aria-label="Bentley wings in a pool of white light">
          <span className="icc-spot" />
          <span className="icc-wglow"><span className="icc-wings" style={WINGS_MASK} /></span>
        </div>
      </Fit>
    </Stage>
  )
}

/* ---------- Stage ---------- */
function StagePart({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={948} h={420}>
        <div className="icc-stg">
          <span className="icc-cast" /><span className="icc-floor" />
          <img src={CAR_FRONT} width="640" height="302" alt="Torcal on the stage, lit from the left" />
        </div>
      </Fit>
    </Stage>
  )
}

/* ---------- Buttons ---------- */
const MODE_W = 128 // a matrix column: the 104 button, widened to hold the longest mode name
function ModeButton({ m, light, ...rest }) {
  return <button className={'icc-mode' + (m.id === 'bentley' ? ' icc-mode-b' : '')} data-theme={modeTheme(m, light)} {...rest}><Ic name={m.icon} size={40} /></button>
}
const MODE_COLS = MODES.map(m => [m.id, m.name]), MODE_ROWS = [['0', 'Off'], ['1', 'On']]
function Mode({ shellLight }) {
  // one column per drive mode, a row off and a row on; each button still toggles
  const [on, setOn] = useState(() => Object.fromEntries(MODES.flatMap(m => [[m.id + 0, false], [m.id + 1, true]])))
  const cell = (row, id) => { const k = id + row, m = MODES.find(x => x.id === id); return <ModeButton m={m} light={shellLight} aria-pressed={on[k]} aria-label={m.name} onClick={() => setOn(s => ({ ...s, [k]: !s[k] }))} /> }
  return <Matrix exp="car" shellLight={shellLight} cls="icc" label="Mode" cols={MODE_COLS} rows={MODE_ROWS} colW={MODE_W} labelW={40} cell={cell} />
}
function SelectorRow({ start, light }) {
  // the selected mode stays in the centre with two neighbours either side
  const [sel, setSel] = useState(start)
  const n = MODES.length
  return (
    <div className="icc-selector" role="radiogroup" aria-label="Drive mode">
      {[-2, -1, 0, 1, 2].map(off => { const i = (sel + off + n) % n, m = MODES[i]; return <ModeButton key={m.id} m={m} light={light} role="radio" aria-checked={off === 0} aria-label={m.name} onClick={() => setSel(i)} /> })}
    </div>
  )
}
function ModeSelector({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Vars col>{MODES.map((m, i) => <SelectorRow key={m.id} start={i} light={shellLight} />)}</Vars>
    </Stage>
  )
}
function Switch({ label }) {
  const [on, setOn] = useState(true)
  return <button className="icc-switch" role="switch" aria-checked={on} aria-label={label} onClick={() => setOn(!on)} />
}
function PillToggle({ shellLight }) {
  return <Stage light={shellLight}><Fit w={420} h={80}><div className="icc-pill icc-glass"><span>Curated Experience</span><Switch label="Curated Experience" /></div></Fit></Stage>
}
function GlassTile({ shellLight }) {
  return <Stage light={shellLight}><button className="icc-tile icc-glass"><Ic name="nav" size={84} /><span>Navigation</span></button></Stage>
}

/* ---------- Cells ---------- */
const Lit = ({ on }) => on ? <><span className="icc-sg" aria-hidden="true" /><span className="icc-sh" aria-hidden="true" /></> : null
export function MenuRowCell({ icon, label, active, rail }) {
  return (
    <button className={'icc-row' + (rail ? ' icc-rail' : '')} aria-current={active ? 'true' : undefined}>
      {active && <span className="icc-ug" aria-hidden="true" />}
      <Ic name={icon} size={36} /><span>{label}</span>
      <Lit on={active} />
    </button>
  )
}
function MenuRow({ shellLight }) {
  return <Stage light={shellLight}><Vars col><Var name="Default"><MenuRowCell icon="car" label="Driving" /></Var><Var name="Active"><MenuRowCell icon="car" label="Driving" active /></Var></Vars></Stage>
}
function SettingsRailItem({ shellLight }) {
  return <Stage light={shellLight}><Vars col><Var name="Default"><MenuRowCell icon="gear" label="General" rail /></Var><Var name="Active"><MenuRowCell icon="gear" label="General" rail active /></Var></Vars></Stage>
}
// value: what the setting is now, shown before the chevron
export function SettingsRowCell({ label, value, selected }) {
  return (
    <button className="icc-srow" aria-current={selected ? 'true' : undefined}>
      {selected && <span className="icc-ug" aria-hidden="true" />}
      <span className="icc-grow">{label}</span>{value && <span className="icc-sval">{value}</span>}<Ic name="chevron" size={32} />
      <Lit on={selected} />
    </button>
  )
}
function SettingsRow({ shellLight }) {
  return <Stage light={shellLight}><Vars col><Var name="Default"><SettingsRowCell label="Language" /></Var><Var name="Selected"><SettingsRowCell label="Language" selected /></Var><Var name="With Value"><SettingsRowCell label="Language" value="English" /></Var></Vars></Stage>
}

/* ---------- Controls ---------- */
function Dots({ start }) {
  const [at, setAt] = useState(start)
  return <div className="icc-dots" role="group" aria-label="Pages">{[0, 1, 2].map(i => <button key={i} aria-label={`Page ${i + 1}`} aria-current={at === i ? 'true' : undefined} onClick={() => setAt(i)} />)}</div>
}
function PageDots({ shellLight }) {
  return <Stage light={shellLight}><Vars>{[0, 1, 2].map(i => <Var key={i} name={'Active ' + (i + 1)}><Dots start={i} /></Var>)}</Vars></Stage>
}

/* ---------- Structure and messages ---------- */
function StatusBar({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1668} h={96} min={0.5}>
        <div className="icc-status">
          <button aria-label="Home"><Ic name="home" size={40} /></button>
          <div className="icc-mid">{[['nav', 'Navigation'], ['play', 'Media'], ['phone', 'Phone'], ['car', 'Car']].map(([i, l]) => <button key={i} aria-label={l}><Ic name={i} size={40} /></button>)}</div>
          <div className="icc-sys">
            <Icon name="wifi" size={34} title="Wi-Fi connected" />
            <span className="icc-signal" role="img" aria-label="Signal, four bars">{[8, 14, 20, 26].map(h => <i key={h} style={{ height: h }} />)}</span>
            <span>19:19</span>
          </div>
        </div>
      </Fit>
    </Stage>
  )
}
function ClimateStrip({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1668} h={140} min={0.5}>
        <ClimateBar />
      </Fit>
    </Stage>
  )
}
function OverlayHeader({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1668} h={120} min={0.5}>
        <div className="icc-ovh">
          <button aria-label="Mode settings"><Ic name="sliders" size={40} /></button>
          <span className="icc-ovt">Active Mode: Bentley</span>
          <button aria-label="Close"><Ic name="close" size={40} /></button>
        </div>
      </Fit>
    </Stage>
  )
}
const HEADS = [['title', 'Title'], ['sub', 'Subtitle'], ['acc', 'Accent'], ['mode', 'Mode Name'], ['desc', 'Mode Description']]
export const HeadingText = ({ kind = 'title', children }) => <div className="icc-hdbox"><span className={'icc-hd icc-hd-' + kind}>{children}</span></div>
function Heading({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Vars col>
        {HEADS.map(([k, n]) => <Var key={k} name={n}><HeadingText kind={k}>Ride height</HeadingText></Var>)}
      </Vars>
    </Stage>
  )
}
function AccentDivider({ shellLight }) {
  return <Stage light={shellLight}><div className="icc-divider" role="separator" aria-orientation="vertical" /></Stage>
}
// The crease runs the width of the display (1668), or of the page where that is narrower; the line and its note keep their size.
function Crease() {
  const [ref, room] = useRoom()
  return <div ref={ref} className="icc-crease" style={{ width: Math.min(1668, room || 1668) }}><span>Crease: curved touch area below</span></div>
}
function CurvedZone({ shellLight }) {
  return <Stage light={shellLight}><Crease /></Stage>
}
const DOCK = [['nav', 'Navigation'], ['music', 'Media'], ['phone', 'Phone'], ['car', 'Car'], ['fan', 'Climate'], ['seat', 'Seats'], ['charge', 'Charging'], ['appStudio', 'Apps']]
// Eight shortcuts in one row on the display. Where the page is narrower the row folds evenly (4, then 2) and the tiles keep their size.
function Dock() {
  const [ref, room] = useRoom()
  const fit = Math.floor(((room || 1e5) + GAP) / (168 + GAP))
  const n = fit >= 8 ? 8 : fit >= 4 ? 4 : fit >= 2 ? 2 : 1
  return (
    <div ref={ref} className="bd-vars grid icc-dock" style={{ gridTemplateColumns: `repeat(${n},168px)` }}>
      {DOCK.map(([i, l]) => <button key={l} className="icc-glass"><Ic name={i} size={52} /><span>{l}</span></button>)}
    </div>
  )
}
function AppDock({ shellLight }) {
  return <Stage light={shellLight}><Dock /></Stage>
}
function KombiCard({ type }) {
  return (
    <div className="icc-kmsg" role="group" aria-label={`${type}: Vehicle lighting fault`}>
      <div className="icc-ktop"><button aria-label="Back"><Ic name="arrowLeft" size={24} /></button><Ic name="sun" size={28} /></div>
      <span className="icc-kt">Vehicle lighting fault</span>
      <span className="icc-kb">Service required</span>
    </div>
  )
}
function KombiMessage({ shellLight }) {
  // Type=Info and Type=Warning are drawn the same on the Figma board
  return <Stage light={shellLight}><Vars><Var name="Info"><KombiCard type="Info" /></Var><Var name="Warning"><KombiCard type="Warning" /></Var></Vars></Stage>
}

/* ---------- Crystal ---------- */
// The sculpture is rendered artwork: white with alpha, used as a mask so each drive mode tints it live.
const CRYSTAL_MASK = { WebkitMask: 'url(./img/crystal-alpha.png) 0 0 / 100% 100% no-repeat', mask: 'url(./img/crystal-alpha.png) 0 0 / 100% 100% no-repeat' }
function CrystalSculpture({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={1668} h={960} art><div className="icc-cx" role="img" aria-label="Crystal sculpture"><i style={CRYSTAL_MASK} /></div></Fit>
    </Stage>
  )
}
function CrystalGauge({ shellLight }) {
  return (
    <Stage light={shellLight}>
      <Fit w={560} h={560}>
        <div className="icc-gauge" role="img" aria-label="0 mph">
          <span className="icc-gout" /><span className="icc-gcentre" /><span className="icc-gring" />
          <svg width="560" height="560" viewBox="0 0 560 560" aria-hidden="true">
            <path className="icc-gcuts" d={gaugeCuts()} />
            <path className="icc-gspec" d="M346.6 79.8A211 211 0 0 1 478.3 207.8" />
          </svg>
          <span className="icc-gedge" /><span className="icc-gclip"><span className="icc-gshade" /></span>
          <svg width="560" height="560" viewBox="0 0 560 560" aria-hidden="true"><path className="icc-gglit" d={gaugeGlitter()} /></svg>
          <span className="icc-gtick" />
          <span className="icc-gval" aria-hidden="true">0</span>
          <span className="icc-gunit" aria-hidden="true">mph</span>
        </div>
      </Fit>
    </Stage>
  )
}
function RingSpark({ shellLight }) {
  return <Stage light={shellLight}><div className="icc-spark" role="img" aria-label="Ring spark" /></Stage>
}

/* ---------- Widgets ---------- */
// Roads and route of Torcal / Map, 960 x 600. Scaled to any box; lines keep their weight, as the Figma instance does.
const ROADS = [
  ['M-20 120C200 140 380 60 980 90', 2], ['M-20 300C240 280 520 340 980 300', 3], ['M-20 470C300 430 600 520 980 450', 2],
  ['M160 -20C180 200 120 420 200 620', 2], ['M420 -20C440 180 520 380 470 620', 3], ['M720 -20C700 220 780 400 760 620', 2],
  ['M0 40L960 560', 1.5], ['M560 -20C600 120 860 200 980 220', 1.5], ['M-20 560C120 520 260 600 330 620', 1.5],
]
function MapArt({ width = 960, height = 600 }) {
  return (
    <svg className="icc-map" width={width} height={height} viewBox="0 0 960 600" preserveAspectRatio="none" role="img" aria-label="Map with the route ahead">
      {ROADS.map(([d, w], i) => <path key={i} className="icc-road" d={d} strokeWidth={w} vectorEffect="non-scaling-stroke" />)}
      <path className="icc-route" d="M300 520C330 420 410 360 470 300C530 240 640 170 760 110" vectorEffect="non-scaling-stroke" />
      <circle className="icc-dot" cx="300" cy="520" r="15" /><circle className="icc-dot-in" cx="300" cy="520" r="9" />
      <circle className="icc-dot" cx="760" cy="110" r="11" />
    </svg>
  )
}
function MapPart({ shellLight }) {
  return <Stage light={shellLight}><Fit w={960} h={600}><StreetMap w={960} h={600} /></Fit></Stage>
}

// Two widgets share a row on the board. Where the row holds two only with a narrower box (1512 wide), the stage takes 8 padding.
function useTight() {
  const ref = useRef(null)
  const [tight, setTight] = useState(false)
  useLayoutEffect(() => {
    const host = hostOf(ref.current)
    if (!host.matches('.bd-specs')) return undefined
    const calc = () => { const row = host.clientWidth - px(host, 'paddingLeft', 'paddingRight'); setTight(row < 2 * (520 + 48) + GAP && row >= 2 * (520 + 16) + GAP) }
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(host)
    return () => ro.disconnect()
  }, [])
  return [ref, tight]
}
// run: how far a line runs past the right edge of the widget, so the stage holds it.
function Widget({ light, label, icon, head, h, clip, run = 0, children }) {
  const [ref, tight] = useTight()
  return (
    <Stage light={light} className={tight ? 'icc-tight' : ''}>
      <span ref={ref} hidden />
      {/* a widget hugs what is in it: 520 wide, as tall as its content (Jake, 15 Dec) */}
      <div className="icc-wbox" style={run ? { paddingRight: run } : undefined}>
        <div className={'icc-w icc-glass' + (clip ? ' icc-clipw' : '')} role="group" aria-label={label}>
          <div className="icc-wh"><Ic name={icon} size={36} /><span>{head}</span></div>
          {children}
        </div>
      </div>
    </Stage>
  )
}
const Chip = ({ icon, children }) => <span className="icc-chip"><Ic name={icon} size={32} />{children}</span>
const Track = ({ h, fill, label }) => <div className="icc-track" style={{ height: h }} role="img" aria-label={label}><i style={{ width: fill }} /></div>

function MediaWidget({ shellLight }) {
  const [playing, setPlaying] = useState(true)
  return (
    <Widget light={shellLight} label="Media" icon="music" head="Naim for Bentley" h={440}>
      <div className="icc-media"><span className="icc-art" aria-hidden="true" /><div><span className="icc-m">Clair de lune</span><span className="icc-c">Claude Debussy</span></div></div>
      <Track h={8} fill={168} label="Track position" />
      <div className="icc-play">
        <button aria-label="Previous track"><Ic name="prev" size={44} /></button>
        <button aria-label={playing ? 'Pause' : 'Play'} onClick={() => setPlaying(!playing)}><Ic name={playing ? 'pause' : 'play'} size={56} /></button>
        <button aria-label="Next track"><Ic name="next" size={44} /></button>
      </div>
    </Widget>
  )
}
function NavigationWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Navigation" icon="nav" head="Navigation" h={560} clip>
      <StreetMap w={448} h={334} />
      <div className="icc-turn"><Ic name="arrowRight" size={40} /><div><span className="icc-m">{'400 yd  Turn right'}</span><span className="icc-c">Pyms Lane, arrive 09:52</span></div></div>
    </Widget>
  )
}
function RangeWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Range" icon="range" head="Range" h={360}>
      <span className="icc-xl">312 mi</span>
      <Track h={12} fill={312} label="Battery, 78%" />
      <span className="icc-c">78%, charging to 90% by 07:00</span>
    </Widget>
  )
}
function CarWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Car" icon="car" head="Torcal" h={440}>
      <img className="icc-carimg" src={CAR_FRONT} width="448" height="268" alt="Torcal" />
      <div className="icc-chips"><Chip icon="lock">Locked</Chip><Chip icon="thermo">19° inside</Chip><Chip icon="range">312 mi</Chip></div>
    </Widget>
  )
}
function ClimateWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Climate" icon="fan" head="Cabin" h={360}>
      <span className="icc-xl">21.5°</span>
      <div className="icc-chips"><Chip icon="airflow">Auto</Chip><Chip icon="seatHeat">Seat 2</Chip><Chip icon="snowflake">Off</Chip></div>
    </Widget>
  )
}
function AgendaWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Agenda" icon="calendar" head="Next" h={360}>
      <span className="icc-l">Lunch in Bray</span>
      <div className="icc-chips"><Chip icon="clock">12:30</Chip><Chip icon="route">46 min, 38 mi</Chip></div>
    </Widget>
  )
}
function WeatherWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Weather" icon="sun" head="Crewe" h={360}>
      <span className="icc-xl">11°</span>
      <span className="icc-c">Clear until 16:00, then light rain</span>
    </Widget>
  )
}
const CALLS = [['Emma', 'Mobile'], ['Crewe office', 'Work'], ['Home', 'Landline']]
function CallsWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Calls" icon="phone" head="Favourites" h={440}>
      {CALLS.map(([n, k]) => <div key={n} className="icc-call"><i aria-hidden="true" /><div><span className="icc-s">{n}</span><span className="icc-c">{k}</span></div></div>)}
    </Widget>
  )
}
function ChargingWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Charging" icon="charge" head="Charging stop" h={360}>
      <span className="icc-l">Knutsford</span>
      <Track h={10} fill={88} label="Charge on arrival, 22%" />
      <span className="icc-c">Arrive with 22%, 350 kW, 18 min to 80%</span>
    </Widget>
  )
}
function DriveModeWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Drive mode" icon="diamond" head="Drive mode" h={360}>
      <span className="icc-l">Bentley</span>
      <div className="icc-between"><span className="icc-s">Curated Experience</span><Switch label="Curated Experience" /></div>
    </Widget>
  )
}
const ENERGY = [40, 64, 52, 88, 72, 96, 60, 80, 44, 70]
function EnergyWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Energy" icon="bolt" head="Energy" h={360}>
      <span className="icc-l">3.1 mi/kWh</span>
      <div className="icc-bars" role="img" aria-label="Energy use over the last ten trips">{ENERGY.map((v, i) => <i key={i} style={{ height: v }} />)}</div>
    </Widget>
  )
}
function AssistantWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Assistant" icon="mic" head="Assistant" h={360}>
      {/* on the board this line is wider than the widget and runs past its right edge */}
      <span className="icc-l">Good morning, Jake</span>
      <span className="icc-c">Try “Warm my seat” or “Take me home”</span>
    </Widget>
  )
}
function DriverAssistanceWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Driver assistance" icon="driverAssist" head="Driver assistance" h={440} clip>
      <div className="icc-lanes" role="img" aria-label="Lane view, one car ahead">
        <svg width="448" height="268" viewBox="0 0 448 268" aria-hidden="true">
          <path className="icc-ln" d="M200 0L40 268M248 0L408 268" strokeWidth="3" />
          <path className="icc-ln" d="M224 0L224 268" strokeWidth="2" strokeDasharray="14 16" />
          <path className="icc-lead" d="M196 93.800L252 93.800" />
        </svg>
        <span className="icc-ego"><Ic name="car" size={64} /></span>
      </div>
      <div className="icc-chips"><Chip icon="gauge">70 mph</Chip><Chip icon="driverAssist">Gap 3</Chip><Chip icon="steering">Lanes</Chip></div>
    </Widget>
  )
}
function SeatsWidget({ shellLight }) {
  return (
    <Widget light={shellLight} label="Seats" icon="seat" head="Seats" h={360}>
      <span className="icc-l">Wave massage</span>
      <Track h={10} fill={240} label="Intensity 3 of 5" />
      <span className="icc-c">Intensity 3 of 5, 12 min left</span>
    </Widget>
  )
}

// One entry per component on the board, in board order. title is the name in Title Case, label is the
// wording on the Figma board, code is how the component would be used.
/* ---------- Environment home (new ideas): dock item, launcher item, hotspot marker. Figma: 12 In-car components, Environment home ---------- */
function EnvDock({ shellLight }) {
  return <Stage light={shellLight}><Vars>{[['nav', 'Navigation'], ['music', 'Media'], ['phone', 'Phone']].map(([i, l]) => <Var key={l} name={l}><button type="button" className="icc-env-dock"><Icon name={i} size={48} /><span>{l}</span></button></Var>)}</Vars></Stage>
}
function EnvLauncher({ shellLight }) {
  return <Stage light={shellLight}><Vars>{[['nav', 'Navigation'], ['car', 'Car'], ['fan', 'Climate']].map(([i, l]) => <Var key={l} name={l}><button type="button" className="icc-env-launch"><Icon name={i} size={48} /><span>{l}</span></button></Var>)}</Vars></Stage>
}
function EnvHotspot({ shellLight }) {
  const [on, setOn] = useState(1)
  return <Stage light={shellLight}><Vars>{['Default', 'Pressed'].map((n, k) => <Var key={n} name={n}><button type="button" className="icc-env-hot" aria-pressed={on === k} onClick={() => setOn(on === k ? -1 : k)}><i aria-hidden="true" /><span>Charge port</span></button></Var>)}</Vars></Stage>
}

const part = (id, title, label, group, Render, code) => ({ id, title, label, group, Render, code })
export const PARTS = [
  part('car-render', 'Car Render', 'Car / Render', 'Car Assets', CarRender, `<CarRender view="front-three-quarter" />
<CarRender view="top-down" />`),

  part('ambient-light', 'Ambient Light', 'Ambient light', 'Backgrounds', AmbientLight, `<AmbientLight mode="bentley">
  <Home />
</AmbientLight>`),
  part('light-background', 'Light Background', 'Light background', 'Backgrounds', LightBackground, `<LightBackground mode="bentley">
  <ModeSwitch />
</LightBackground>`),
  part('kombi-ambient', 'Kombi Ambient', 'Kombi ambient', 'Backgrounds', KombiAmbient, `<KombiAmbient mode="bentley">
  <Cluster />
</KombiAmbient>`),
  part('light-stream', 'Light Stream', 'Light stream', 'Backgrounds', LightStream, `<LightStream
  mode="bentley"
  width={640}
/>`),
  part('detox-wings', 'Detox Wings', 'Detox wings', 'Backgrounds', DetoxWings, `<DetoxWings
  spotlight
  onWake={leaveDetox}
/>`),

  part('stage', 'Stage', 'Stage = Material Stage + Car / Render', 'Stage', StagePart, `<Stage>
  <CarRender view="front-three-quarter" />
</Stage>`),

  part('mode', 'Mode', 'Mode', 'Buttons', Mode, `<Mode mode="comfort" />
<Mode mode="comfort" on />`),
  part('mode-selector', 'Mode Selector', 'Mode selector', 'Buttons', ModeSelector, `<ModeSelector
  selected="bentley"
  onChange={setMode}
/>`),
  part('pill-toggle', 'Pill Toggle', 'Pill toggle', 'Buttons', PillToggle, `<PillToggle
  label="Curated Experience"
  checked={curated}
  onChange={setCurated}
/>`),
  part('glass-tile', 'Glass Tile', 'Glass tile', 'Buttons', GlassTile, `<GlassTile
  icon="navigate"
  label="Navigation"
  onPress={openNavigation}
/>`),

  part('menu-row', 'Menu Row', 'Menu row (icon + text)', 'Cells', MenuRow, `<MenuRow icon="steering" label="Driving" />
<MenuRow icon="steering" label="Driving" active />`),
  part('settings-rail-item', 'Settings Rail Item', 'Settings rail item', 'Cells', SettingsRailItem, `<SettingsRailItem icon="gear" label="General" />
<SettingsRailItem icon="gear" label="General" active />`),
  part('settings-row', 'Settings Row', 'Settings row', 'Cells', SettingsRow, `<SettingsRow label="Language" />
<SettingsRow label="Language" selected />`),

  part('page-dots', 'Page Dots', 'Page dots', 'Controls', PageDots, `<PageDots
  count={3}
  active={1}
  onChange={setPage}
/>`),

  part('status-bar', 'Status Bar', 'Status bar', 'Structure and Messages', StatusBar, `<StatusBar
  time="19:19"
  shortcuts={['navigate', 'play', 'phone', 'car']}
/>`),
  part('climate-strip', 'Climate Strip', 'Climate strip', 'Structure and Messages', ClimateStrip, `<ClimateStrip
  left={22.5}
  right={22.5}
  sync
/>`),
  part('overlay-header', 'Overlay Header', 'Overlay header', 'Structure and Messages', OverlayHeader, `<OverlayHeader
  title="Active Mode: Bentley"
  onClose={close}
/>`),
  part('heading', 'Heading', 'Heading', 'Structure and Messages', Heading, `<Heading style="title">Ride height</Heading>
<Heading style="mode-name">Ride height</Heading>`),
  part('accent-divider', 'Accent Divider', 'Accent divider', 'Structure and Messages', AccentDivider, `<Row>
  <SettingsRail />
  <AccentDivider />
  <SettingsList />
</Row>`),
  part('curved-zone', 'Curved Zone', 'Curved zone', 'Structure and Messages', CurvedZone, `<Display>
  <Home />
  <CurvedZone />
  <AppDock />
</Display>`),
  part('app-dock', 'App Dock', 'App dock', 'Structure and Messages', AppDock, `<AppDock>
  <Shortcut icon="navigate" label="Navigation" />
  <Shortcut icon="music" label="Media" />
  <Shortcut icon="phone" label="Phone" />
</AppDock>`),
  part('kombi-message', 'Kombi Message', 'Kombi message', 'Structure and Messages', KombiMessage, `<KombiMessage
  type="warning"
  icon="sun"
  title="Vehicle lighting fault"
  body="Service required"
/>`),

  part('crystal-sculpture', 'Crystal Sculpture', 'Crystal sculpture', 'Crystal', CrystalSculpture, `<CrystalSculpture
  mode="bentley"
  sparkle
/>`),
  part('crystal-gauge', 'Crystal Gauge', 'Crystal gauge', 'Crystal', CrystalGauge, `<CrystalGauge
  value={0}
  unit="mph"
/>`),
  part('ring-spark', 'Ring Spark', 'Ring spark', 'Crystal', RingSpark, `<CrystalGauge value={64} unit="mph">
  <RingSpark at={64} />
</CrystalGauge>`),

  part('map', 'Map', 'Map', 'Widgets', MapPart, `<Map
  route={route}
  car={position}
  destination={destination}
/>`),
  part('widget-media', 'Media', 'Media', 'Widgets', MediaWidget, `<MediaWidget
  source="Naim for Bentley"
  title="Clair de lune"
  artist="Claude Debussy"
  progress={0.38}
/>`),
  part('widget-navigation', 'Navigation', 'Navigation', 'Widgets', NavigationWidget, `<NavigationWidget
  distance="400 yd"
  turn="Turn right"
  road="Pyms Lane"
  arrive="09:52"
/>`),
  part('widget-range', 'Range', 'Range', 'Widgets', RangeWidget, `<RangeWidget
  miles={312}
  charge={0.78}
  note="78%, charging to 90% by 07:00"
/>`),
  part('widget-car', 'Car', 'Car', 'Widgets', CarWidget, `<CarWidget
  name="Torcal"
  locked
  inside="19°"
  range="312 mi"
/>`),
  part('widget-climate', 'Climate', 'Climate', 'Widgets', ClimateWidget, `<ClimateWidget
  cabin="21.5°"
  airflow="Auto"
  seat="Seat 2"
  cooling="Off"
/>`),
  part('widget-agenda', 'Agenda', 'Agenda', 'Widgets', AgendaWidget, `<AgendaWidget
  title="Lunch in Bray"
  time="12:30"
  journey="46 min, 38 mi"
/>`),
  part('widget-weather', 'Weather', 'Weather', 'Widgets', WeatherWidget, `<WeatherWidget
  place="Crewe"
  temperature="11°"
  note="Clear until 16:00, then light rain"
/>`),
  part('widget-calls', 'Calls', 'Calls', 'Widgets', CallsWidget, `<CallsWidget
  favourites={[
    { name: 'Emma', kind: 'Mobile' },
    { name: 'Crewe office', kind: 'Work' },
  ]}
/>`),
  part('widget-charging', 'Charging', 'Charging', 'Widgets', ChargingWidget, `<ChargingWidget
  stop="Knutsford"
  arrive={0.22}
  note="Arrive with 22%, 350 kW, 18 min to 80%"
/>`),
  part('widget-drive-mode', 'Drive Mode', 'Drive mode', 'Widgets', DriveModeWidget, `<DriveModeWidget
  mode="bentley"
  curated={curated}
  onCurated={setCurated}
/>`),
  part('widget-energy', 'Energy', 'Energy', 'Widgets', EnergyWidget, `<EnergyWidget
  average="3.1 mi/kWh"
  trips={[40, 64, 52, 88, 72, 96, 60, 80, 44, 70]}
/>`),
  part('widget-assistant', 'Assistant', 'Assistant', 'Widgets', AssistantWidget, `<AssistantWidget
  greeting="Good morning, Jake"
  hint="Try “Warm my seat” or “Take me home”"
/>`),
  part('widget-driver-assistance', 'Driver Assistance', 'Driver assistance', 'Widgets', DriverAssistanceWidget, `<DriverAssistanceWidget
  speed="70 mph"
  gap={3}
  lanes
/>`),
  part('widget-seats', 'Seats', 'Seats', 'Widgets', SeatsWidget, `<SeatsWidget
  programme="Wave massage"
  intensity={3}
  of={5}
  left="12 min"
/>`),,
  part('env-dock-item', 'Dock Item', 'Environment / Dock item', 'Environment Home', EnvDock, `<DockItem icon="navigate" label="Navigation" />`),
  part('env-launcher-item', 'Launcher Item', 'Environment / Launcher item', 'Environment Home', EnvLauncher, `<LauncherItem icon="navigate" label="Navigation" />`),
  part('env-hotspot-marker', 'Hotspot Marker', 'Environment / Hotspot marker', 'Environment Home', EnvHotspot, `<HotspotMarker label="Charge port" pressed={open} onPress={toggle} />`)
]

export default function InCarComponents(props) {
  const groups = PARTS.reduce((a, p) => (a.includes(p.group) ? a : [...a, p.group]), [])
  return (
    <article className="bd icc">
      <header><h1>In-Car Components</h1></header>
      {groups.map(g => (
        <section key={g} className="bd-sec">
          <h2 className="bd-h">{g}</h2>
          <div className="bd-specs">
            {PARTS.filter(p => p.group === g).map(p => (
              <Spec key={p.id} title={p.title} data-part={p.id}><p.Render {...props} /></Spec>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
