// Shared pieces for the Controls and Inputs pages: the stage a component sits on, the icons these
// two boards use that icons.jsx does not carry yet, and the loading spinner.
import React from 'react'
import { Icon } from '../icons.jsx'

// Path data read from the Figma icon library (Brand design system page), 24 x 24 box: [path, x, y].
// Eye is the open pair of Eye Off (same outline and pupil); the library only holds Eye Off today.
const X = {
  chevronUp: [['M0 6L6 0L12 6', 6, 8.5]],
  chevronDown: [['M0 0L6 6L12 0', 6, 9.5]],
  eyeOff: [['M1.5 0L4.1 2.6M4.1 2.6L17.5 16M4.1 2.6C1.5 4.3 0 8 0 8C0 8 3.5 14.5 9.5 14.5C11.04 14.51 12.55 14.14 13.9 13.4M7.5 1.7C8.16 1.56 8.83 1.5 9.5 1.5C15.5 1.5 19 8 19 8C18.28 9.24 17.41 10.38 16.4 11.4M7.4 5.9C6.97 6.48 6.76 7.19 6.81 7.91C6.86 8.63 7.17 9.31 7.68 9.82C8.19 10.33 8.87 10.64 9.59 10.69C10.31 10.74 11.02 10.53 11.6 10.1', 2.5, 4]],
  eye: [['M0 8C0 8 3.5 1.5 9.5 1.5C15.5 1.5 19 8 19 8C19 8 15.5 14.5 9.5 14.5C3.5 14.5 0 8 0 8ZM12.5 8A3 3 0 1 1 6.5 8A3 3 0 1 1 12.5 8Z', 2.5, 4]],
}

// 1 px line at any size, the colour of its label. Falls back to the shared library icon by name.
export function XIcon({ name, size = 24 }) {
  const parts = X[name]
  if (!parts) return <Icon name={name} size={size} />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      {parts.map(([d, x, y], i) => <path key={i} d={d} transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

// Figma "Spinner": a ring, three quarters drawn (from 3 o'clock round to 12), inner radius 0.84.
export function Spinner({ size = 22 }) {
  const r = (size / 2) * 0.92, t = (size / 2) * 0.16, c = 2 * Math.PI * r
  return (
    <svg className="ctl-spin" width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={t} strokeDasharray={`${c * 0.75} ${c * 0.25}`} />
    </svg>
  )
}

// Where a component sits. It names its own theme, so a part works alone on any page:
// Brand on the page surface, In-Car inside the in-car stage. Wide content scrolls sideways, never shrinks.
export function Stage({ exp, shellLight, cls, children }) {
  const car = exp === 'car'
  return (
    <div className={cls + '-stage ' + (car ? cls + '-car hmi-stage' : cls + '-brand')} data-theme={shellLight ? 'daylight' : 'bentley'}>
      <div className="bd-scroll">{children}</div>
    </div>
  )
}
