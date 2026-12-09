import React, { useEffect, useRef, useState } from 'react'
import { MODES, themeFor } from '../data.js'
import { Icon } from '../icons.jsx'
import CutGlass from '../glass/CutGlass.jsx'
import { ModePicker, ClimateBar } from './parts.jsx'

const W = 1668, H = 1592
const SHORTCUTS = [['nav', 'Navigation'], ['music', 'Media'], ['phone', 'Phone'], ['car', 'Car'], ['climate', 'Climate'], ['seat', 'Seats'], ['charge', 'Charging'], ['apps', 'Apps']]

function Home({ mode, openMode, curated }) {
  const m = MODES.find(x => x.id === mode)
  return (
    <>
      <div className="status"><Icon name="home" size={34} /><span className="mid"><Icon name="nav" size={30} /><Icon name="play" size={30} /><Icon name="phone" size={30} /><Icon name="car" size={30} /></span><span>19:19</span></div>
      <div className="above">
        <div className="widgets">
          <div className="cell w"><span className="k"><Icon name="range" size={28} />Range</span><span className="v">312 mi</span><span className="s">78%, charging to 90% by 07:00</span><div className="bar"><i style={{ width: '78%' }} /></div></div>
          <div className="cell w"><span className="k"><Icon name="thermo" size={28} />Cabin</span><span className="v">21.5°</span><span className="s">Auto, seat heat two, outside 11°</span></div>
          <div className="cell w"><span className="k"><Icon name="clock" size={28} />Next</span><span className="v m">Lunch in Bray</span><span className="s">12:30, 46 min, 38 mi</span></div>
          <div className="cell w"><span className="k"><Icon name="nav" size={28} />Navigation</span>
            <svg viewBox="0 0 400 150" style={{ flex: 1, minHeight: 0 }} aria-hidden="true"><path d="M20 130C120 120 150 40 380 20" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" /><circle cx="20" cy="130" r="8" fill="var(--text-primary)" /><circle cx="380" cy="20" r="8" fill="var(--text-primary)" /></svg>
            <span className="v m">400 yd, turn right</span><span className="s">Pyms Lane, arrive 09:52</span></div>
          <div className="cell w"><span className="k"><Icon name="music" size={28} />Naim for Bentley</span><span className="v m">Clair de lune</span><span className="s">Claude Debussy</span><div className="bar"><i style={{ width: '38%' }} /></div>
            <span style={{ display: 'flex', gap: 56, justifyContent: 'center', marginTop: 18 }}><Icon name="prev" size={40} /><Icon name="pause" size={40} /><Icon name="next" size={40} /></span></div>
          <button className="cell w" onClick={openMode} aria-label={`Drive mode, ${m.name}. Open the mode switch`}><span className="k"><Icon name="mode" size={28} />Drive mode</span><span className="v m" style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Icon name={m.icon} size={52} />{m.name}</span><span className="s">Curated Experience {curated ? 'on' : 'off'}</span><span className="s" style={{ marginTop: 'auto', textDecoration: 'underline', textUnderlineOffset: 8 }}>Change mode</span></button>
        </div>
      </div>
      <div className="below">
        <div className="shortcuts">{SHORTCUTS.map(([i, l]) => <button key={l} className="cell"><Icon name={i} size={52} /><span>{l}</span></button>)}</div>
        <p className="hint">Customers choose which widgets appear and in what order. Colour and type stay fixed.</p>
      </div>
    </>
  )
}

function ModeSwitch({ mode, setMode, close, curated, setCurated }) {
  const idx = MODES.findIndex(x => x.id === mode), m = MODES[idx], n = MODES.length
  return (
    <>
      <CutGlass variant="panel" cols={20} rows={11} seed={9} className="modeart" />
      <div className="modehead"><span style={{ width: 80 }} /><span>Active mode: {m.name}</span><button onClick={close} aria-label="Close and return to home"><Icon name="close" size={36} /></button></div>
      <div className="selector" role="radiogroup" aria-label="Drive mode">
        {MODES.map((x, i) => {
          let off = i - idx; if (off > n / 2) off -= n; if (off <= -n / 2) off += n
          const vis = Math.abs(off) <= 2, sel = off === 0
          // selected mode stays in the centre, the others travel round it on a shallow arc
          const tx = off * 190, ty = Math.abs(off) * Math.abs(off) * -9, sc = sel ? 1 : 0.72
          return (
            <button key={x.id} role="radio" aria-checked={sel} aria-label={x.name} tabIndex={vis ? 0 : -1} className={sel && x.id !== 'bentley' ? 'sel' : ''}
              style={{ transform: `translate(${tx}px,${ty}px) scale(${sc})`, opacity: vis ? (sel ? 1 : 0.75) : 0, pointerEvents: vis ? 'auto' : 'none' }} onClick={() => setMode(x.id)}>
              {x.id !== 'bentley' && <span className="ring" />}<Icon name={x.icon} size={sel ? 60 : 54} />
            </button>
          )
        })}
      </div>
      <div className="modeinfo">
        <h2>{m.name}</h2><p>{m.desc}</p>
        <div className="cell curated"><span>Curated Experience</span><button className="switch" role="switch" aria-checked={curated} aria-label="Curated Experience" onClick={() => setCurated(!curated)} /></div>
      </div>
    </>
  )
}

export default function InCar() {
  const [mode, setMode] = useState('bentley'), [light, setLight] = useState(false), [screen, setScreen] = useState('home')
  const [crease, setCrease] = useState(false), [fit, setFit] = useState(true), [curated, setCurated] = useState(true)
  const [scale, setScale] = useState(0.5)
  const wrap = useRef(null)
  useEffect(() => {
    const calc = () => { const w = wrap.current ? wrap.current.parentElement.clientWidth : window.innerWidth; setScale(Math.min(1, w / W, (window.innerHeight - 150) / H)) }
    calc(); window.addEventListener('resize', calc); return () => window.removeEventListener('resize', calc)
  }, [])
  useEffect(() => {
    const key = e => {
      if (e.target.tagName === 'INPUT') return
      const i = MODES.findIndex(x => x.id === mode)
      if (e.key === 'ArrowRight') setMode(MODES[(i + 1) % MODES.length].id)
      if (e.key === 'ArrowLeft') setMode(MODES[(i + MODES.length - 1) % MODES.length].id)
      if (e.key === 'Escape') setScreen('home')
    }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [mode])
  const theme = themeFor(mode, light), isLight = theme.startsWith('daylight'), s = fit ? scale : 1
  return (
    <div className="proto">
      <div className="toolbar">
        <span className="lab">Screen</span>
        <div className="seg" role="group" aria-label="Screen"><button aria-pressed={screen === 'home'} onClick={() => setScreen('home')}>Home</button><button aria-pressed={screen === 'mode'} onClick={() => setScreen('mode')}>Mode switch</button></div>
        <div className="seg" role="group" aria-label="Size"><button aria-pressed={fit} onClick={() => setFit(true)}>Fit</button><button aria-pressed={!fit} onClick={() => setFit(false)}>1:1</button></div>
        <button className="chip" aria-pressed={crease} onClick={() => setCrease(!crease)}>Crease guide</button>
        <span className="cap">Centre display, 1668 by 1592. Left and right arrow keys change the mode.</span>
      </div>
      <ModePicker mode={mode} setMode={setMode} light={light} setLight={setLight} />
      <div className="stagewrap" ref={wrap} style={{ width: W * s, height: H * s }}>
        <div className="ic hmi-stage" data-theme={theme} style={{ transform: `scale(${s})` }}>
          {isLight ? <div className="paperhint" /> : <div className="streaks" />}
          {screen === 'home' ? <Home mode={mode} curated={curated} openMode={() => setScreen('mode')} /> : <ModeSwitch mode={mode} setMode={setMode} curated={curated} setCurated={setCurated} close={() => setScreen('home')} />}
          <div className="climatebar"><div style={{ height: '100%', display: 'grid', alignItems: 'center' }}><ClimateBar /></div></div>
          {crease && <div className="crease"><span>Crease. Nothing crosses this line.</span></div>}
        </div>
      </div>
    </div>
  )
}
