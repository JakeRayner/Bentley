import React, { useEffect, useState } from 'react'
import '../proto.css'
import '../glass/glass.css'
import { MODES, themeFor } from '../data.js'
import { Icon } from '../icons.jsx'
import CutGlass from '../glass/CutGlass.jsx'

const W = 1668, H = 1592
// Each shortcut opens a small panel, so nothing on the screen is a dead click.
const APPS = {
  nav: ['Navigation', 'Lunch in Bray, 38 miles, arrive 12:30. In 400 yards, turn right on Pyms Lane.'],
  music: ['Media', 'Clair de lune, Claude Debussy. Playing through Naim for Bentley.'],
  phone: ['Phone', 'No calls waiting. Favourites are Emma, Crewe office and Home.'],
  car: ['Car', 'Doors locked, ride height normal, tyre pressures correct.'],
  climate: ['Climate', 'Cabin 21.5°, automatic. The climate controls are physical, beside the screen, so this is status only.'],
  seat: ['Seats', 'Driver seat heat is on level two. Wave massage is off.'],
  charge: ['Charging', '78%, charging to 90% by 07:00. 312 miles of range.'],
  apps: ['Apps', 'Shared Volkswagen Group apps open here, inside the same frame and on the same tokens.'],
}
const SHORTCUTS = ['nav', 'music', 'phone', 'car', 'climate', 'seat', 'charge', 'apps']

function Status({ open, goHome }) {
  return (
    <div className="status">
      <button onClick={goHome} aria-label="Home"><Icon name="home" size={34} /></button>
      <span className="mid">{['nav', 'play', 'phone', 'car'].map(i => <button key={i} onClick={() => open(i === 'play' ? 'music' : i)} aria-label={APPS[i === 'play' ? 'music' : i][0]}><Icon name={i} size={30} /></button>)}</span>
      <span>19:19</span>
    </div>
  )
}

function Home({ mode, openMode, open, curated, playing, setPlaying }) {
  const m = MODES.find(x => x.id === mode)
  return (
    <div className="screen">
      <div className="above">
        <div className="widgets">
          <button className="px-cell w" onClick={() => open('charge')} aria-label="Range, 312 miles. Open charging"><span className="k"><Icon name="range" size={28} />Range</span><span className="v">312 mi</span><span className="s">78%, charging to 90% by 07:00</span><div className="bar"><i style={{ width: '78%' }} /></div></button>
          <div className="px-cell w" aria-label="Cabin climate status"><span className="k"><Icon name="thermo" size={28} />Cabin</span><span className="v">21.5°</span><span className="s">Auto, seat heat two, outside 11°</span><span className="s" style={{ marginTop: 'auto' }}>Status only. The controls are physical, beside the screen.</span></div>
          <button className="px-cell w" onClick={() => open('nav')} aria-label="Next, lunch in Bray. Open navigation"><span className="k"><Icon name="clock" size={28} />Next</span><span className="v m">Lunch in Bray</span><span className="s">12:30, 46 min, 38 mi</span></button>
          <button className="px-cell w" onClick={() => open('nav')} aria-label="Navigation, in 400 yards turn right. Open navigation"><span className="k"><Icon name="nav" size={28} />Navigation</span>
            <svg viewBox="0 0 400 150" style={{ flex: 1, minHeight: 0, width: '100%' }} aria-hidden="true"><path d="M20 130C120 120 150 40 380 20" fill="none" stroke="var(--accent)" strokeWidth="5" strokeLinecap="round" /><circle cx="20" cy="130" r="8" fill="var(--text-primary)" /><circle cx="380" cy="20" r="8" fill="var(--text-primary)" /></svg>
            <span className="v m">400 yd, turn right</span><span className="s">Pyms Lane, arrive 09:52</span></button>
          <div className="px-cell w"><span className="k"><Icon name="music" size={28} />Naim for Bentley</span><span className="v m">Clair de lune</span><span className="s">Claude Debussy, {playing ? 'playing' : 'paused'}</span><div className="bar"><i style={{ width: playing ? '46%' : '38%' }} /></div>
            <span className="media"><button aria-label="Previous track" onClick={() => setPlaying(true)}><Icon name="prev" size={40} /></button><button aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} size={40} /></button><button aria-label="Next track" onClick={() => setPlaying(true)}><Icon name="next" size={40} /></button></span></div>
          <button className="px-cell w" onClick={openMode} aria-label={`Drive mode, ${m.name}. Open the mode switch`}><span className="k"><Icon name="mode" size={28} />Drive mode</span><span className="v m" style={{ display: 'flex', alignItems: 'center', gap: 18 }}><Icon name={m.icon} size={56} />{m.name}</span><span className="s">Curated Experience {curated ? 'on' : 'off'}</span><span className="s" style={{ marginTop: 'auto', textDecoration: 'underline', textUnderlineOffset: 8 }}>Change mode</span></button>
        </div>
      </div>
      <div className="below">
        <div className="shortcuts">{SHORTCUTS.map(i => <button key={i} className="px-cell" onClick={() => open(i)}><Icon name={i} size={52} /><span>{APPS[i][0]}</span></button>)}</div>
        <p className="hint">Customers choose which widgets appear and in what order. Colour and type stay fixed.</p>
      </div>
    </div>
  )
}

function Panel({ id, back }) {
  const [title, line] = APPS[id]
  return (
    <div className="screen" key={id}>
      <div className="above"><div className="px-cell apppanel"><span className="k" style={{ display: 'flex', gap: 14, alignItems: 'center', fontSize: 24, fontWeight: 400 }}><Icon name={id} size={34} />{title}</span><h2>{title}</h2><p>{line}</p></div></div>
      <div className="below"><button className="px-cell panelback tap" onClick={back}><Icon name="back" size={36} />Back to home</button></div>
    </div>
  )
}

function ModeSwitch({ mode, setMode, close, curated, setCurated }) {
  const idx = MODES.findIndex(x => x.id === mode), m = MODES[idx], n = MODES.length
  return (
    <div className="screen">
      <CutGlass variant="panel" cols={20} rows={11} seed={9} className="modeart" />
      <div className="modehead"><span style={{ width: 80 }} /><span>Active mode: {m.name}</span><button onClick={close} aria-label="Close and return to home"><Icon name="close" size={36} /></button></div>
      <div className="selector" role="radiogroup" aria-label="Drive mode">
        {MODES.map((x, i) => {
          let off = i - idx; if (off > n / 2) off -= n; if (off <= -n / 2) off += n
          const vis = Math.abs(off) <= 2, sel = off === 0
          // the selected mode stays in the centre, the others travel round it on a shallow arc
          const tx = off * 190, ty = off * off * -9, sc = sel ? 1 : 0.72
          return (
            <button key={x.id} role="radio" aria-checked={sel} aria-label={x.name} tabIndex={vis ? 0 : -1} className={sel && x.id !== 'bentley' ? 'sel' : ''}
              style={{ transform: `translate(${tx}px,${ty}px) scale(${sc})`, opacity: vis ? (sel ? 1 : 0.75) : 0, pointerEvents: vis ? 'auto' : 'none' }} onClick={() => setMode(x.id)}>
              {/* the Bentley B never sits in a circle */}
              {x.id !== 'bentley' && <span className="ring" />}<Icon name={x.icon} size={60} />
            </button>
          )
        })}
      </div>
      <div className="modeinfo">
        <div className="swap" key={m.id}><h2>{m.name}</h2><p>{m.desc}</p></div>
        <div className="px-cell curated"><span>Curated Experiences</span><button className="px-switch" role="switch" aria-checked={curated} aria-label="Curated Experiences" onClick={() => setCurated(!curated)} /></div>
      </div>
    </div>
  )
}

const wantsDemo = () => /[?&]demo=1/.test(window.location.hash) || /[?&]demo=1/.test(window.location.search)

export default function InCar() {
  const [mode, setMode] = useState('bentley'), [mat, setMat] = useState('glass'), [screen, setScreen] = useState('home')
  // the material is one switch: flat and embossed are light, glass and crystal are dark
  const light = mat === 'flat' || mat === 'embossed'
  const setLight = f => setMat(m => { const cur = m === 'flat' || m === 'embossed', next = typeof f === 'function' ? f(cur) : f, nx = m === 'embossed' || m === 'crystal'; return next ? (nx ? 'embossed' : 'flat') : (nx ? 'crystal' : 'glass') })
  const [crease, setCrease] = useState(false), [fit, setFit] = useState(true), [curated, setCurated] = useState(true), [playing, setPlaying] = useState(true)
  const [presenter, setPresenter] = useState(wantsDemo), [scale, setScale] = useState(0.5), [glass, setGlass] = useState(true)
  useEffect(() => {
    const calc = () => setScale(Math.min(1, (window.innerWidth - (presenter ? 0 : 48)) / W, (window.innerHeight - (presenter ? 0 : 215)) / H))
    calc(); window.addEventListener('resize', calc); return () => window.removeEventListener('resize', calc)
  }, [presenter])
  useEffect(() => {
    const key = e => {
      if (e.target.tagName === 'INPUT') return
      const i = MODES.findIndex(x => x.id === mode)
      if (e.key === 'ArrowRight') setMode(MODES[(i + 1) % MODES.length].id)
      else if (e.key === 'ArrowLeft') setMode(MODES[(i + MODES.length - 1) % MODES.length].id)
      else if (e.key === 'Escape') setScreen('home')
      else if (e.key === 'm' || e.key === 'M') setMode(MODES[(i + 1) % MODES.length].id)
      else if (e.key === 's' || e.key === 'S') setScreen(s => (s === 'mode' ? 'home' : 'mode'))
      else if (e.key === 'g' || e.key === 'G') setGlass(v => !v)
      else if (e.key === 'l' || e.key === 'L') setLight(v => !v)
      else if (e.key === 'p' || e.key === 'P') setPresenter(v => !v)
    }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [mode])
  const theme = themeFor(mode, light), isLight = theme.startsWith('daylight'), s = fit || presenter ? scale : 1
  const m = MODES.find(x => x.id === mode)
  const home = () => setScreen('home')
  return (
    <div className={'px' + (presenter ? ' presenter' : '')} data-theme="daylight">
      <div className="px-bars">
        <div className="px-bar">
          <span className="lab">Screen</span>
          <div className="px-seg" role="group" aria-label="Screen"><button aria-pressed={screen !== 'mode'} onClick={home}>Home</button><button aria-pressed={screen === 'mode'} onClick={() => setScreen('mode')}>Mode switch</button></div>
          <div className="px-seg" role="group" aria-label="Size"><button aria-pressed={fit} onClick={() => setFit(true)}>Fit</button><button aria-pressed={!fit} onClick={() => setFit(false)}>1:1</button></div>
          <button className="px-chip" aria-pressed={crease} onClick={() => setCrease(!crease)}>Crease guide</button>
          <button className="px-chip" aria-pressed={presenter} onClick={() => setPresenter(true)}>Presenter view</button>
          <button className="px-chip" aria-pressed={glass} onClick={() => setGlass(!glass)}>Glass layer</button>
          <span>Keys: M or arrows change the drive mode. S mode switch. L light or dark. G glass layer. P presenter view.</span>
        </div>
        <div className="px-bar">
          <span className="lab">Material</span>
          <div className="px-seg" role="group" aria-label="Material">{[['flat', 'Flat paper'], ['glass', 'Black and glass'], ['embossed', 'Embossed white'], ['crystal', 'Cut crystal']].map(([k, n]) => <button key={k} aria-pressed={mat === k} onClick={() => setMat(k)}>{n}</button>)}</div>
        </div>
        <div className="px-bar">
          <span className="lab">Drive mode</span>
          {MODES.map(x => <button key={x.id} className="px-chip" aria-pressed={x.id === mode} onClick={() => setMode(x.id)}><Icon name={x.icon} size={18} />{x.name}</button>)}
          <div className="px-seg" role="group" aria-label="Theme"><button aria-pressed={!light} onClick={() => setLight(false)}>Dark</button><button aria-pressed={light} onClick={() => setLight(true)}>Light</button></div>
          {light && !m.light && <span className="px-note" role="status">{m.name} has no light theme yet, so it is shown in dark.</span>}
        </div>
      </div>
      {presenter && <button className="px-exit" onClick={() => setPresenter(false)}>Exit presenter view (P)</button>}
      <div className="px-stagewrap" style={{ width: W * s, height: H * s, overflow: fit || presenter ? 'hidden' : 'visible' }}>
        <div className={'pxi mat-' + mat + (glass ? '' : ' noglass')} data-material={mat} data-theme={theme} style={{ transform: `scale(${s})` }}>
          <div key={theme} className="px-lightfade">{isLight ? <div className="px-paper" /> : <div className="px-streaks" />}</div>
          {screen !== 'mode' && <Status open={setScreen} goHome={home} />}
          {screen === 'home' && <Home mode={mode} curated={curated} playing={playing} setPlaying={setPlaying} open={setScreen} openMode={() => setScreen('mode')} />}
          {screen === 'mode' && <ModeSwitch mode={mode} setMode={setMode} curated={curated} setCurated={setCurated} close={home} />}
          {APPS[screen] && <Panel id={screen} back={home} />}
          <div className="climatebar" aria-label="Climate status. The controls are physical, beside the screen.">
            <span className="u">Max</span><span className="t">22.5</span><span className="u">Auto</span><Icon name="seatHeat" size={34} />
            <span className="u">Smart</span><Icon name="fan" size={32} /><span className="u">Smart</span>
            <Icon name="seatHeat" size={34} /><span className="u">Auto</span><span className="t">22.5</span><span className="u">Sync</span>
          </div>
          {crease && <div className="crease"><span>Crease. Nothing crosses this line.</span></div>}
        </div>
      </div>
    </div>
  )
}
