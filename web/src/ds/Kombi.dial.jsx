import React from 'react'
import { GLITTER, CUTS } from './Kombi.geometry.js'
import { TT, IC } from './Kombi.icons.js'

// The Torcal crystal gauge, after the Figma component "Torcal / Crystal gauge" (560 x 560).
// Angles are degrees clockwise from three o'clock. The light starts at 135 and sweeps up to 270 degrees.
const C = 280
const pt = (r, deg) => [C + r * Math.cos(deg * Math.PI / 180), C + r * Math.sin(deg * Math.PI / 180)]
const arc = (r, a0, a1) => {
  const [x0, y0] = pt(r, a0), [x1, y1] = pt(r, a1)
  return `M${x0.toFixed(2)} ${y0.toFixed(2)}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1.toFixed(2)} ${y1.toFixed(2)}`
}
// Inner edge: a 1 px ring whose brightness follows the angular gradient in Figma.
const EDGE_STOPS = [[0, .1], [.12, .55], [.3, .06], [.55, .08], [.66, .38], [.85, .05], [1, .1]]
const edgeAt = t => { for (let i = 1; i < EDGE_STOPS.length; i++) { const [p0, v0] = EDGE_STOPS[i - 1], [p1, v1] = EDGE_STOPS[i]; if (t <= p1) return v0 + (v1 - v0) * (t - p0) / (p1 - p0) } return .1 }
const EDGE = Array.from({ length: 72 }, (_, i) => [arc(182, i * 5, i * 5 + 5.4), edgeAt((i + .5) / 72)])

// Shared paint for every dial inside one stage. Render once per stage, before the dials.
export function DialDefs() {
  return (
    <svg width="0" height="0" aria-hidden="true" focusable="false" className="kb-defs">
      <defs>
        <radialGradient id="kbd-glow"><stop offset=".55" className="kb-st" stopOpacity=".05" /><stop offset="1" className="kb-st" stopOpacity="0" /></radialGradient>
        <radialGradient id="kbd-bloom"><stop offset="0" className="kb-st" stopOpacity=".55" /><stop offset=".35" className="kb-st" stopOpacity=".14" /><stop offset="1" className="kb-st" stopOpacity="0" /></radialGradient>
        <radialGradient id="kbd-shade"><stop offset="0" stopColor="#000" stopOpacity=".5" /><stop offset=".6" stopColor="#000" stopOpacity=".25" /><stop offset="1" stopColor="#000" stopOpacity="0" /></radialGradient>
        <linearGradient id="kbd-streak"><stop offset="0" className="kb-st" stopOpacity="0" /><stop offset=".34" className="kb-st" stopOpacity="1" /><stop offset="1" className="kb-st" stopOpacity="0" /></linearGradient>
        <linearGradient id="kbd-flare" x1="0" y1="0" x2="0" y2="1"><stop offset="0" className="kb-st" stopOpacity="0" /><stop offset=".5" className="kb-st" stopOpacity="1" /><stop offset="1" className="kb-st" stopOpacity="0" /></linearGradient>
      </defs>
    </svg>
  )
}

// value: the figure in the centre. frac: 0 to 1, how far round the light has travelled.
// size: the drawn width. inset: how much of the glow margin round the ring is left out of the box (the glow still shows).
export function CrystalDial({ value, unit = 'mph', frac = 0, size = 560, inset = 0, label }) {
  const f = Math.max(0, Math.min(1, frac))
  const end = 135 + 270 * f
  const [sx, sy] = pt(210.25, end)
  return (
    <svg className="kb-dial" width={size} height={size} viewBox={`${inset} ${inset} ${560 - 2 * inset} ${560 - 2 * inset}`} role="img" aria-label={label || `${value} ${unit}`}>
      <circle cx={C} cy={C} r="280" fill="url(#kbd-glow)" className="kb-d-glow" />
      <circle cx={C} cy={C} r="182" className="kb-d-face" />
      <circle cx={C} cy={C} r="196" className="kb-d-ring" />
      <path d={CUTS} className="kb-d-cuts" />
      <path d={arc(209.4, -71.62, -20.05)} className="kb-d-spec" />
      <g opacity=".5" fill="none" strokeWidth="1">{EDGE.map(([d, o], i) => <path key={i} d={d} className="kb-d-edge" strokeOpacity={o.toFixed(3)} />)}</g>
      <ellipse cx="580" cy="280" rx="280" ry="350" fill="url(#kbd-shade)" className="kb-d-shade" />
      <path d={GLITTER} className="kb-d-glitter" />
      <rect x="279" y="102" width="2" height="12" className="kb-d-tick" />
      <text x={C} y="323" textAnchor="middle" className="kb-d-num">{value}</text>
      <text x={C} y="369" textAnchor="middle" className="kb-d-unit">{unit}</text>
      {f > 0 && <path d={arc(210.25, 135, end)} className="kb-d-light" />}
      <g transform={`translate(${sx.toFixed(2)} ${sy.toFixed(2)}) rotate(${end.toFixed(2)})`} className="kb-d-spike">
        <circle r="75" fill="url(#kbd-bloom)" className="kb-d-bloom" />
        <rect x="-50" y="-4" width="150" height="8" fill="url(#kbd-streak)" className="kb-d-streak" />
        <rect x="-.75" y="-32" width="1.5" height="64" fill="url(#kbd-flare)" />
        <circle r="6" className="kb-d-core" />
      </g>
    </svg>
  )
}

const COLOUR = { red: 'Red', yellow: 'Amber', green: 'Green', blue: 'Blue', white: 'White' }
// Telltales keep their regulated colour in every theme. Geometry comes from Figma (48 x 48 box).
// k scales the line: 1 on the telltale sheet (3 px at 48), 2 / 3 where a telltale sits in a message (2 px).
export function Telltale({ name, size = 48, k = 1, label, decorative }) {
  const [c, parts] = TT[name]
  return (
    <svg className={'kb-tt kb-c-' + c} width={size} height={size} viewBox="0 0 48 48" fill="none" role={decorative ? undefined : 'img'} aria-hidden={decorative ? true : undefined} aria-label={decorative ? undefined : (label || `${name}, ${COLOUR[c].toLowerCase()} telltale`)}>
      {parts.map(([d, t, sw, cap], i) => t === 'f'
        ? <path key={i} d={d} fill="currentColor" />
        : <path key={i} d={d} stroke="currentColor" strokeWidth={Math.round(sw * k * 100) / 100} strokeMiterlimit="8" strokeLinecap={cap ? 'round' : undefined} strokeLinejoin={cap ? 'round' : undefined} vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}
export const TELLTALE_NAMES = Object.keys(TT)

// Library icons as they are placed in the driver messages: 1 px line at any size.
export function Ic({ name, size }) {
  const [box, parts] = IC[name]
  return (
    <svg className="kb-ic" width={size || box} height={size || box} viewBox={`0 0 ${box} ${box}`} fill="none" aria-hidden="true">
      {parts.map(([d, t], i) => t === 'f'
        ? <path key={i} d={d} fill="currentColor" />
        : <path key={i} d={d} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}
