import React from 'react'
import { MODES } from '../data.js'
import { Icon } from '../icons.jsx'
export function ModePicker({ mode, setMode, light, setLight }) {
  const m = MODES.find(x => x.id === mode)
  return (
    <div className="toolbar">
      <span className="lab">Drive mode</span>
      <div className="row" role="group" aria-label="Drive mode">
        {MODES.map(x => <button key={x.id} className="chip" aria-pressed={x.id === mode} onClick={() => setMode(x.id)}><Icon name={x.icon} size={18} />{x.name}</button>)}
      </div>
      <div className="seg" role="group" aria-label="Theme">
        <button aria-pressed={!light} onClick={() => setLight(false)}>Dark</button>
        <button aria-pressed={light} onClick={() => setLight(true)}>Light</button>
      </div>
      {light && !m.light && <span className="note" role="status">{m.name} has no light theme yet, so it is shown in dark. Figma allows ten theme modes and these two did not fit.</span>}
    </div>
  )
}
export function ClimateBar() {
  return (
    <div className="climate" aria-label="Climate status. The controls are physical, beside the screen.">
      <span className="u">Max</span><span className="t">22.5</span><span className="u">Auto</span><Icon name="seat" size="1.1em" />
      <span className="u">Smart</span><Icon name="climate" size="1em" /><span className="u">Smart</span>
      <Icon name="seat" size="1.1em" /><span className="u">Auto</span><span className="t">22.5</span><span className="u">Sync</span>
    </div>
  )
}
export function Gauge({ value = 65, max = 160, unit = 'mph', size = 260 }) {
  const r = 46, c = 2 * Math.PI * r, arc = 0.75, f = Math.min(1, value / max)
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" role="img" aria-label={`${value} ${unit}`}>
      <defs><linearGradient id="gg" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stopColor="var(--accent-neon-start)" /><stop offset="1" stopColor="var(--accent-neon-end)" /></linearGradient></defs>
      <g transform="rotate(135 50 50)" fill="none" strokeLinecap="round">
        <circle cx="50" cy="50" r={r} stroke="var(--gauge-track)" strokeWidth="3" strokeDasharray={`${c * arc} ${c}`} />
        <circle cx="50" cy="50" r={r} stroke="url(#gg)" strokeWidth="3" strokeDasharray={`${c * arc * f} ${c}`} style={{ filter: 'drop-shadow(0 0 3px var(--accent-glow))', transition: 'stroke-dasharray .6s' }} />
      </g>
      <text x="50" y="56" textAnchor="middle" fontSize="26" fontWeight="300" fill="var(--text-primary)" fontFamily="Bentley">{value}</text>
      <text x="50" y="68" textAnchor="middle" fontSize="6" fill="var(--text-primary)" fontFamily="Bentley">{unit}</text>
    </svg>
  )
}
