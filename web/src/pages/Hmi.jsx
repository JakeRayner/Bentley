import React, { useState } from 'react'
import { MODES, themeFor } from '../data.js'
import { Icon } from '../icons.jsx'
import { ModePicker, ClimateBar, Gauge } from './parts.jsx'
const MENU = [['mode', 'General'], ['swap', 'Connections'], ['music', 'Sound'], ['mic', 'Voice assistant'], ['bell', 'Notifications']]
export default function Hmi() {
  const [mode, setMode] = useState('bentley'), [light, setLight] = useState(false), [row, setRow] = useState(0), [speed, setSpeed] = useState(65)
  const theme = themeFor(mode, light), isLight = theme.startsWith('daylight')
  return (
    <div data-theme={theme}>
      <div className="page">
        <header>
          <span className="upper">Stage one, as it is today</span>
          <h1>HMI design system</h1>
          <p>The production in-car language, rebuilt as components. Six drive modes, one colour each. The mode changes colour and light, never layout.</p>
          <ModePicker mode={mode} setMode={setMode} light={light} setLight={setLight} />
        </header>
        <section className="sec">
          <h2>Materials</h2>
          <div className="grid wide">
            <div className="hmi-stage" style={{ minHeight: 260, padding: 24, display: 'grid', alignContent: 'end', gap: 8 }}>
              {isLight ? <div className="paperhint" /> : <div className="streaks" />}
              <h3 style={{ position: 'relative' }}>{isLight ? 'Paper' : 'Glass on black'}</h3>
              <p style={{ position: 'relative' }}>{isLight ? 'White paper with soft shadows. No streaks, no vignette, only a hint of the mode colour.' : 'Black with very soft, diffused light streaks in the mode colour. The same blur everywhere.'}</p>
            </div>
            <div className="hmi-stage" style={{ minHeight: 260, padding: 24, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
              {!isLight && <div className="streaks" />}
              {['Navigation', 'Media'].map((l, i) => <div key={l} className="cell" style={{ display: 'grid', placeItems: 'center', gap: 8, alignContent: 'center' }}><Icon name={i ? 'play' : 'nav'} size={36} /><span>{l}</span></div>)}
            </div>
          </div>
        </section>
        <section className="sec">
          <h2>In-car components</h2>
          <div className="grid wide">
            <div className="hmi-stage panel" style={{ background: 'var(--surface-canvas)' }}><h3>Menu row</h3><div>{MENU.map(([i, l], n) => <button key={l} className="menurow" aria-current={row === n} onClick={() => setRow(n)}><Icon name={i} /><span>{l}</span></button>)}</div><span className="cap">Selected rows glow softly from below, as in the production car.</span></div>
            <div className="hmi-stage panel" style={{ background: 'var(--surface-canvas)' }}><h3>Gauge</h3><div style={{ display: 'grid', placeItems: 'center' }}><Gauge value={speed} /></div><label className="row">Speed<input type="range" min="0" max="160" value={speed} onChange={e => setSpeed(+e.target.value)} style={{ flex: 1, accentColor: 'var(--accent-strong)' }} /></label></div>
            <div className="hmi-stage panel" style={{ background: 'var(--surface-canvas)' }}><h3>Mode selector</h3><div className="row" style={{ justifyContent: 'center', gap: 22, minHeight: 90 }}>{MODES.map(x => <button key={x.id} onClick={() => setMode(x.id)} aria-label={x.name} aria-pressed={x.id === mode} style={{ width: 56, height: 56, display: 'grid', placeItems: 'center', borderRadius: '50%', boxShadow: x.id === mode && x.id !== 'bentley' ? 'inset 0 0 0 1px var(--text-primary), 0 0 18px var(--accent-glow)' : 'none', opacity: x.id === mode ? 1 : .7 }}><Icon name={x.icon} size={28} /></button>)}</div><span className="cap">The selected mode has a ring. The Bentley B never has a circle, selected or not.</span></div>
            <div className="hmi-stage panel" style={{ background: 'var(--surface-canvas)', gridColumn: '1 / -1' }}><h3>Climate bar</h3><div style={{ fontSize: 20 }}><ClimateBar /></div><span className="cap">Status only. The climate controls are physical and sit beside the screen.</span></div>
          </div>
        </section>
      </div>
    </div>
  )
}
