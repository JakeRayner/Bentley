import React from 'react'
import './board.css'
import './Detox.css'
import { KNURL, DIALS, WATCH } from './Detox.geometry.js'
import { Stage, Spec, Vars, Var, Matrix } from './Controls.kit.jsx'

// Board 15 Detox dials (Figma 237:51603). In-car only. Every dial is drawn in a 440 x 440 box.
const St = ({ shellLight, children }) => <Stage exp="car" shellLight={shellLight} cls="dx">{children}</Stage>
// size: the width a dial is shown at. It is always drawn at 440 and scaled as one piece, so the metal keeps its detail.
const Fit = ({ size = 440, children }) => size === 440 ? children : <div className="dx-fit" style={{ width: size, height: size, '--dx-s': size / 440 }}>{children}</div>
const C = 220
const pt = (r, deg, cx = C, cy = C) => [cx + r * Math.cos(deg * Math.PI / 180), cy + r * Math.sin(deg * Math.PI / 180)]
// Angles are degrees clockwise from three o'clock, as in Figma.
const arc = (r, a0, a1, cx, cy) => {
  const [x0, y0] = pt(r, a0, cx, cy), [x1, y1] = pt(r, a1, cx, cy)
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}
const Layer = ({ children, className = '' }) => <svg className={'dx-l ' + className} width="440" height="440" viewBox="0 0 440 440" aria-hidden="true">{children}</svg>
const Knurl = () => (
  <g fill="none">
    <path d={KNURL[0][0]} transform={`translate(${KNURL[0][1]} ${KNURL[0][2]})`} className="dx-kn-b" />
    <path d={KNURL[1][0]} transform={`translate(${KNURL[1][1]} ${KNURL[1][2]})`} className="dx-kn-w" />
  </g>
)
// Guilloché: two sets of 45 degree lines, 10 px apart, cut to a circle.
const hatch = r => {
  let d = ''
  for (let k = -Math.floor(r * Math.SQRT2 / 10); k * 10 < r * Math.SQRT2; k++) {
    const off = k * 10 / Math.SQRT2, half = Math.sqrt(r * r - off * off), ox = off / Math.SQRT2, hx = half / Math.SQRT2
    d += `M${(C + ox - hx).toFixed(1)} ${(C - ox - hx).toFixed(1)}L${(C + ox + hx).toFixed(1)} ${(C - ox + hx).toFixed(1)}`
    d += `M${(C + ox - hx).toFixed(1)} ${(C + ox + hx).toFixed(1)}L${(C + ox + hx).toFixed(1)} ${(C + ox - hx).toFixed(1)}`
  }
  return d
}
const HATCH = { 132: hatch(132), 118: hatch(118) }
// The bright streak on the glass: an arc whose strength follows a top to bottom gradient.
function Sheen({ r, w, a0, a1, peak }) {
  const n = 18, ys = [pt(r, a0)[1], pt(r, a1)[1]], y0 = Math.min(...ys, a0 < 270 && a1 > 270 ? C - r : 1e9), y1 = Math.max(...ys)
  return (
    <g fill="none" strokeWidth={w} className="dx-sheen-arc">
      {Array.from({ length: n }, (_, i) => {
        const s = a0 + (a1 - a0) * i / n, e = a0 + (a1 - a0) * (i + 1) / n, t = (pt(r, (s + e) / 2)[1] - y0) / (y1 - y0)
        return <path key={i} d={arc(r, s, e + .2)} strokeOpacity={(peak * (1 - Math.abs(2 * t - 1))).toFixed(3)} />
      })}
    </g>
  )
}
const Label = ({ t }) => {
  const [txt, x, y, fs, fw, ls, ex] = t
  return <text x={x + (ls ? fs * ls / 200 : 0)} y={y} textAnchor="middle" dominantBaseline="central" fontSize={fs} fontWeight={fw * 100} letterSpacing={ls ? (ls / 100) + 'em' : undefined} className={ex ? 'dx-ex' : undefined}>{txt}</text>
}
const Part = ({ p, className }) => <path d={p[0]} transform={`translate(${p[1]} ${p[2]})`} className={className} />

const NAMES = { temp: 'Outside air temperature', compass: 'Compass', chrono: 'Chronometer' }
const UNITS = { temp: v => `${v} degrees Celsius`, compass: v => `heading ${v} degrees`, chrono: v => `${v} seconds` }
const DEFAULTS = { temp: 8, compass: 315, chrono: 19 }
// type: temp, compass or chrono. finish: classic, mode or heritage. value moves the needle.
export function AnalogueDial({ type = 'temp', finish = 'classic', value, size }) {
  const g = DIALS[type], v = value === undefined ? DEFAULTS[type] : value
  const turn = type === 'temp' ? (v - 8) * 2.7 : type === 'chrono' ? (v - 19) * 6 : v - 315
  const rg = type === 'compass' ? 118 : 132
  const cap = <i className="dx-cap" key="cap" />
  const needle = (
    <Layer key="needle" className="dx-needle">
      <g transform={`rotate(${turn} ${C} ${C})`}>{g.needle.map((p, i) => <Part key={i} p={p} className="dx-hand" />)}</g>
    </Layer>
  )
  const south = type === 'compass' && <Layer key="south" className="dx-needle"><g transform={`rotate(${turn} ${C} ${C})`}><Part p={g.south} className="dx-south" /></g></Layer>
  return (
    <Fit size={size}>
    <div className={`dx-dial dx-${finish}`} role="img" aria-label={`${NAMES[type]}, ${UNITS[type](v)}`}>
      <i className="dx-cast" /><i className="dx-bezel" />
      <Layer><Knurl /></Layer>
      <i className="dx-lip" /><i className="dx-bevel" /><i className="dx-face"><i className="dx-sheen" /></i>
      <Layer className="dx-ink">
        <path d={HATCH[rg]} className="dx-hatch" /><circle cx={C} cy={C} r={rg} className="dx-hatch" />
        <path d={g.minor[0]} transform={`translate(${g.minor[1]} ${g.minor[2]})`} fill="none" strokeWidth={g.minor[3]} />
        <path d={g.major[0]} transform={`translate(${g.major[1]} ${g.major[2]})`} fill="none" strokeWidth={g.major[3]} />
        {g.north && <Part p={g.north} className="dx-fill" />}
        <g className="dx-fill">{g.texts.map((t, i) => <Label key={i} t={t} />)}</g>
        {type === 'temp' && <path d={arc(184.14, 135, 243)} className="dx-ice" />}
        {finish === 'mode' && type === 'temp' && <path d={arc(184.14, 135, 135 + (v + 40) * 2.7)} className="dx-lume" />}
        {finish === 'mode' && type === 'chrono' && <path d={arc(182.16, -90, -90 + v * 6)} className="dx-lume" />}
      </Layer>
      {type === 'temp' ? [needle, cap] : [cap, south, needle]}
      <i className="dx-jewel" />
      <i className="dx-glass" />
      <Layer><Sheen r={188.16} w={7.68} a0={189} a1={261} peak={.65} /></Layer>
      <i className="dx-shade" />
    </div>
    </Fit>
  )
}

// Chronograph watch: drawn from the Figma layers in order. Circles with gradients are CSS, the rest is SVG.
const TOK = { 'Core/White': 'var(--c-core-white)', 'Core/Black': 'var(--c-core-black)', 'Core/Grey/300': 'var(--c-core-grey-300)', 'Core/Heritage White': 'var(--c-core-heritage-white)', 'Core/Bentley Green': 'var(--c-core-bentley-green)', 'Extended/Dial/Orange': 'var(--c-extended-dial-orange)', 'text/primary': 'var(--text-primary)' }
const HEX = { '#f7f8fa': 'var(--c-core-grey-50)', '#c3c8cf': 'var(--c-core-grey-300)', '#8a9099': 'var(--c-core-grey-500)', '#4b4f56': 'var(--c-core-grey-700)', '#1c1d20': 'var(--c-core-grey-900)', '#040404': 'var(--c-core-black)', '#ffffff': 'var(--c-core-white)', '#000000': 'var(--c-extended-hmi-pure-black)' }
const stop = ([hex, a, p], map = x => x) => `${a === 1 ? HEX[hex] : `color-mix(in srgb,${HEX[hex]} ${Math.round(a * 100)}%,transparent)`} ${(map(p) * 100).toFixed(1)}%`
const css = f => {
  if (typeof f === 'string') return TOK[f]
  if (f.g === 'ANGULAR') return `conic-gradient(from 90deg,${f.s.map(s => stop(s)).join(',')})`
  if (f.g === 'RADIAL') return `radial-gradient(closest-side,${f.s.map(s => stop(s)).join(',')})`
  return f.t[0][0] ? `linear-gradient(135deg,${f.s.map(s => stop(s, p => (p + .2) / 1.4)).join(',')})` : `linear-gradient(180deg,${f.s.map(s => stop(s)).join(',')})`
}
const shadow = fx => `drop-shadow(${fx[0].toFixed(2)}px ${fx[1].toFixed(2)}px ${(fx[2] / 2).toFixed(2)}px color-mix(in srgb,var(--c-extended-hmi-pure-black) ${Math.round(fx[3] * 100)}%,transparent))`
const svgOp = (o, i) => {
  if (o.k === 'knurl') return <Knurl key={i} />
  if (o.k === 'g') return <g key={i} style={{ filter: shadow(o.fx) }}>{o.ch.map(svgOp)}</g>
  if (o.k === 'p') return <path key={i} d={o.d} transform={`translate(${o.x} ${o.y})`} fill={o.f ? (typeof o.f === 'string' ? TOK[o.f] : 'url(#dxw-steel)') : 'none'} stroke={o.s ? TOK[o.s] : undefined} strokeWidth={o.s ? o.sw : undefined} style={o.fx ? { filter: shadow(o.fx) } : undefined} />
  if (o.k === 't') return <text key={i} transform={`matrix(${o.tf.join(' ')})`} x={o.w / 2 + (o.ls ? o.fs * o.ls / 200 : 0)} y={o.h / 2} textAnchor="middle" dominantBaseline="central" fontSize={o.fs} fontWeight={o.fw * 100} letterSpacing={o.ls ? (o.ls / 100) + 'em' : undefined} className={o.ex ? 'dx-ex' : undefined} fill={TOK[o.f]}>{o.txt}</text>
  if (o.k === 'r') return <rect key={i} transform={`matrix(${o.tf.join(' ')})`} x={o.sw / 2} y={o.sw / 2} width={o.w - o.sw} height={o.h - o.sw} fill={TOK[o.f]} stroke={TOK[o.s]} strokeWidth={o.sw} />
  if (o.k === 'c') return <Sheen key={i} r={o.r * (1 + o.arc[2]) / 2} w={o.r * (1 - o.arc[2])} a0={o.arc[0]} a1={o.arc[1]} peak={.7} />
  return null
}
const WATCH_LAYERS = (() => {
  const layers = []; let run = []
  const flush = () => { if (run.length) { layers.push(<Layer key={layers.length}>{run}</Layer>); run = [] } }
  WATCH.forEach((o, i) => {
    if (o.k === 'c' && !o.arc) {
      flush()
      layers.push(<i key={'c' + i} className="dx-c" style={{ left: o.cx - o.r, top: o.cy - o.r, width: o.r * 2, height: o.r * 2, background: css(o.f), boxShadow: o.n === 'Case shadow' ? '0 23px 46px color-mix(in srgb,var(--c-extended-hmi-pure-black) 75%,transparent)' : undefined }} />)
    } else run.push(svgOp(o, i))
  })
  flush()
  return layers
})()
export function ChronographWatch({ size }) {
  return (
    <Fit size={size}>
      <div className="dx-dial dx-watch" role="img" aria-label="Chronograph watch, Breitling for Bentley, showing ten past ten">
        <svg width="0" height="0" aria-hidden="true" className="dx-defs"><defs><linearGradient id="dxw-steel"><stop offset="0" className="dx-st0" /><stop offset=".5" className="dx-st1" /><stop offset="1" className="dx-st2" /></linearGradient></defs></svg>
        {WATCH_LAYERS}
      </div>
    </Fit>
  )
}

// Breathing ring. progress: 0 to 1, how far round the breath has travelled.
export function BreathingRing({ prompt = 'Breathe in', time = '4 seconds', progress = .55, size }) {
  return (
    <Fit size={size}>
    <div className="dx-dial dx-breath" role="img" aria-label={`${prompt}, ${time}`}>
      <i className="dx-halo1" /><i className="dx-halo2" />
      <Layer>
        <circle cx={C} cy={C} r="150.56" className="dx-br-track" />
        <path d={arc(150.5, -90, -90 + 360 * progress)} className="dx-br-prog" />
      </Layer>
      <i className="dx-core" /><i className="dx-light" />
      <div className="dx-prompt"><b>{prompt}</b><span>{time}</span></div>
    </div>
    </Fit>
  )
}

export function ClockWidget({ time = '19:19', date = 'Monday 30 November' }) {
  return <div className="dx-glass-card dx-w"><span className="dx-k">Today</span><b className="dx-clock">{time}</b><span className="dx-date">{date}</span></div>
}
export function CalendarWidget({ events }) {
  return (
    <div className="dx-glass-card dx-w">
      <span className="dx-k">Next</span>
      <ul className="dx-events">{events.map(([when, what]) => <li key={what}><span>{when}</span><b>{what}</b></li>)}</ul>
    </div>
  )
}
export function PhotoWidget({ kicker = 'Photos from My Bentley', title = 'Shared album', src = './ds/detox/interior.webp' }) {
  return <div className="dx-glass-card dx-w dx-photo"><img src={src} alt="The cabin of the car, seen from the rear seats" /><span className="dx-k">{kicker}</span><b>{title}</b></div>
}

// On the board the dials are drawn at half size, several to a row. On its own page a part shows one dial at full size first.
const SMALL = 220
const TYPES = [['temp', 'Temperature'], ['compass', 'Compass'], ['chrono', 'Chronometer']], FINISHES = [['classic', 'Classic'], ['mode', 'Mode'], ['heritage', 'Heritage']]
function AnalogueDials({ shellLight, board }) {
  return (
    <>
      {!board && <St shellLight={shellLight}><AnalogueDial /></St>}
      <Matrix exp="car" shellLight={shellLight} cls="dx" label="Analogue dial, by finish and type" cols={TYPES} rows={FINISHES} colW={SMALL} labelW={96}
        cell={(f, t) => <AnalogueDial type={t} finish={f} size={SMALL} />} />
    </>
  )
}
// Dials page (16 Dec, Jake): every Detox dial in one grid at the same size: the nine analogue dials
// (temperature, compass, chronometer in classic, mode and heritage) and the Breitling chronograph.
export function DialSet({ shellLight }) {
  return (
    <St shellLight={shellLight}>
      <Vars w={SMALL}>
        {FINISHES.flatMap(([f, fn]) => TYPES.map(([t, tn]) => <Var key={f + t} name={tn + ', ' + fn}><AnalogueDial type={t} finish={f} size={SMALL} /></Var>))}
        <Var name="Chronograph, Breitling"><ChronographWatch size={SMALL} /></Var>
      </Vars>
    </St>
  )
}
const one = C0 => function Part1({ shellLight, board }) { return <St shellLight={shellLight}><C0 size={board ? SMALL : undefined} /></St> }
function Widgets({ shellLight }) {
  return (
    <St shellLight={shellLight}>
      <Vars w={520}>
        <Var name="Clock"><ClockWidget /></Var>
        <Var name="Calendar"><CalendarWidget events={[['20:00', 'Dinner reservation'], ['Tomorrow 09:30', 'Torcal service collection'], ['Wednesday', 'Anniversary']]} /></Var>
        <Var name="Photo"><PhotoWidget /></Var>
      </Vars>
    </St>
  )
}
const G1 = 'Dials', G2 = 'Widgets'
export const PARTS = [
  { id: 'analogue-dial', title: 'Analogue Dial', label: 'Detox / Analogue dial', group: G1, Render: AnalogueDials,
    code: `<AnalogueDial type="temp" finish="classic" value={8} />\n<AnalogueDial type="compass" finish="mode" value={315} />\n<AnalogueDial type="chrono" finish="heritage" value={19} />` },
  { id: 'chronograph-watch', title: 'Chronograph Watch', label: 'Detox / Chronograph watch', group: G1, Render: one(ChronographWatch),
    code: `<div className="hmi-stage" data-theme="bentley">\n  <ChronographWatch />\n</div>` },
  { id: 'breathing-ring', title: 'Breathing Ring', label: 'Detox / Breathing ring', group: G1, Render: one(BreathingRing),
    code: `<BreathingRing\n  prompt="Breathe in"\n  time="4 seconds"\n  progress={0.55} />` },
  { id: 'widget', title: 'Widget', label: 'Detox / Widget', group: G2, Render: Widgets,
    code: `<ClockWidget time="19:19" date="Monday 30 November" />\n<CalendarWidget events={[['20:00', 'Dinner reservation'], ['Wednesday', 'Anniversary']]} />\n<PhotoWidget kicker="Photos from My Bentley" title="Shared album" />` },
]
const SECTIONS = [[G1, 'Dials'], [G2, 'Widgets']]

export default function Detox(props) {
  return (
    <article className="bd dx">
      <header><h1>Detox Dials</h1></header>
      {SECTIONS.map(([g, title]) => (
        <section className="bd-sec" key={g}>
          <h2 className="bd-h">{title}</h2>
          <div className="bd-specs">
            {PARTS.filter(p => p.group === g).map(p => <Spec key={p.id} title={p.title} wide={p.id === 'analogue-dial'}><p.Render {...props} board /></Spec>)}
          </div>
        </section>
      ))}
    </article>
  )
}
