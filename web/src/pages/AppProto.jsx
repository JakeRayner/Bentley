import React, { useEffect, useState } from 'react'
import '../proto.css'
import '../glass/glass.css'
import { MODES, themeFor } from '../data.js'
import { Icon } from '../icons.jsx'
import { DIRS, dir, skinVars } from '../directions.js'
import { Tile, carSrc } from './appkit.jsx'
import { MATERIALS, material } from '../materials.jsx'

const TIMES = ['07:00', '07:30', '08:00']
const TABS = [['b', 'Home'], ['apps', 'Controls'], ['nav', 'Navigate'], ['bell', 'Alerts'], ['user', 'Profile']]
const CONTROLS = [['lock', 'Doors', 'Locked', 'Unlocked'], ['thermo', 'Cabin', 'Pre-conditioning', 'Off'], ['charge', 'Charging', 'Charging', 'Paused'], ['seatHeat', 'Seat heat', 'On', 'Off']]
const startSkin = () => { const m = window.location.search.match(/[?&]opt=([123])/); return m ? ['liquid', 'carcopy', 'crystal'][+m[1] - 1] : 'crystal' }
const COMPARE = { liquid: 1, carcopy: 2 }
const PAIR = { flat: 'glass', glass: 'flat', embossed: 'crystal', crystal: 'embossed' }

export default function AppProto() {
  const [skin, setSkin] = useState(startSkin), [cmpLight, setCmpLight] = useState(false), [glass, setGlass] = useState(true)
  const isMat = !COMPARE[skin]
  const opt = COMPARE[skin] || (skin === 'crystal' ? 3 : skin)
  const light = isMat ? material(skin).light : cmpLight
  const [tab, setTab] = useState(0)
  const [sheet, setSheet] = useState(false), [closing, setClosing] = useState(false)
  const [temp, setTemp] = useState(21.5), [mode, setMode] = useState('comfort'), [time, setTime] = useState('07:30')
  const [set, setSet] = useState(null), [warm, setWarm] = useState(0)
  const [ctl, setCtl] = useState([true, false, true, false]), [sent, setSent] = useState(false), [read, setRead] = useState(false)
  const [scale, setScale] = useState(1)
  const active = set ? MODES.find(x => x.id === set.mode) : MODES[0]
  const pick = MODES.find(x => x.id === mode)
  // the cabin warms up after a departure is set, so the confirmation is visible, not just stated
  useEffect(() => {
    if (!set) { setWarm(0); return }
    setWarm(8)
    const t = setInterval(() => setWarm(w => (w >= 100 ? 100 : w + 4)), 500)
    return () => clearInterval(t)
  }, [set])
  useEffect(() => {
    const calc = () => setScale(Math.max(0.5, Math.min(1, (window.innerHeight - 268) / 874, (window.innerWidth - 120) / 880)))
    calc(); window.addEventListener('resize', calc); return () => window.removeEventListener('resize', calc)
  }, [])
  // 1, 2, 3 switch the direction, L light or dark, G the glass layer
  useEffect(() => {
    const key = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (e.key === '1' || e.key === '2' || e.key === '3') setSkin(['liquid', 'carcopy', 'crystal'][+e.key - 1])
      else if (e.key === 'l' || e.key === 'L') setSkin(k => { if (PAIR[k]) return PAIR[k]; setCmpLight(v => !v); return k })
      else if (e.key === 'g' || e.key === 'G') setGlass(v => !v)
    }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [])
  const close = () => { setClosing(true); setTimeout(() => { setSheet(false); setClosing(false) }, 240) }
  const confirm = () => { setSet({ mode, temp, time }); close(); setTab(0) }
  const reset = () => { setSet(null); setSheet(false); setTab(0); setMode('comfort'); setTemp(21.5); setTime('07:30'); setSent(false); setRead(false); setCtl([true, false, true, false]) }
  const cabinNow = set ? (19 + (set.temp - 19) * warm / 100).toFixed(1) : '19.0'
  const theme = themeFor(active.id, light), d = isMat ? null : dir(opt), mm = isMat ? material(skin) : null

  const phone = platform => {
    const o = platform === 'android' && opt === 1 ? 'flat' : opt
    return (
        <div className={'pxa ' + platform} data-opt={o} data-theme={theme} style={{ ...skinVars(o, light), transform: `scale(${scale})` }}>
          {o === 1 ? <div className="wall" /> : !light && <div key={active.id} className="px-lightfade"><div className="px-streaks" style={{ top: '-18%', height: '55%' }} /></div>}
          <div className="sb"><span>9:41</span><i className="cut" aria-hidden="true" /><span>5G</span></div>

          {tab === 0 && (
            <div className="body" key="home">
              <div><h2>Good evening, Jake</h2><span>Torcal, at home in Cheshire, locked</span></div>
              {set && (
                <div className="abanner" role="status"><Icon name="check" /><span><span style={{ fontWeight: 400 }}>{active.name} is set for {set.time}</span><br />Your Torcal will be ready when you get in.</span></div>
              )}
              <img className="carimg" src={carSrc(light)} alt="Bentley Torcal in light green, front three-quarter view" />
              <div className="tiles">
                <Tile opt={o} glass={glass} seed={2}><div className="tile"><span className="k"><Icon name="lock" size={16} />Doors</span><span className="v">{ctl[0] ? 'Locked' : 'Unlocked'}</span><span className="s">All doors and boot</span></div></Tile>
                <Tile opt={o} glass={glass} seed={3}><div className="tile"><span className="k"><Icon name="range" size={16} />Range</span><span className="v">312 mi</span><span className="s">84%, ready to drive</span></div></Tile>
                <Tile opt={o} glass={glass} seed={4}><div className="tile"><span className="k"><Icon name="thermo" size={16} />Cabin</span><span className="v">{cabinNow}°</span><span className="s">{set ? (warm >= 100 ? `Ready at ${set.temp.toFixed(1)}°` : `Warming to ${set.temp.toFixed(1)}° by ${set.time}`) : 'Off'}</span>{set && <div className="warm" role="progressbar" aria-label="Cabin warming" aria-valuenow={warm} aria-valuemin="0" aria-valuemax="100"><i style={{ width: warm + '%' }} /></div>}</div></Tile>
                <Tile opt={o} glass={glass} seed={5} as="button" onClick={() => setSheet(true)} aria-label={`Drive mode, ${active.name}. Change`}><div className="tile"><span className="k"><Icon name={active.icon} size={16} />Drive mode</span><span className="v">{active.name}</span><span className="s">{set ? `Set for ${set.time}` : 'Curated Experience on'}</span></div></Tile>
              </div>
              <button className="abtn" onClick={() => setSheet(true)}>{set ? 'Change departure' : 'Prepare for departure'}</button>
            </div>
          )}

          {tab === 1 && (
            <div className="body" key="controls">
              <div><h2>Controls</h2><span>Tap a control to switch it</span></div>
              <div className="ctls">{CONTROLS.map(([i, name, on, off], n) => (
                <button key={name} className="actl" aria-pressed={ctl[n]} onClick={() => setCtl(c => c.map((v, k) => (k === n ? !v : v)))}><Icon name={i} /><span><span style={{ fontWeight: 400 }}>{name}</span><br /><small>{ctl[n] ? on : off}</small></span></button>
              ))}</div>
              <button className="abtn ghost" onClick={() => { setTab(0); setSheet(true) }}>Prepare for departure</button>
            </div>
          )}

          {tab === 2 && (
            <div className="body" key="nav">
              <div><h2>Navigate</h2><span>Plan here, drive there</span></div>
              <div className="map" role="img" aria-label="Route from home to Bray">
                <svg viewBox="0 0 360 220" width="100%" height="100%" aria-hidden="true"><g stroke="var(--stroke-hairline)" fill="none">{[40, 100, 160].map(y => <path key={y} d={`M0 ${y}H360`} />)}{[70, 170, 280].map(x => <path key={x} d={`M${x} 0V220`} />)}</g><path d="M40 180C110 170 150 70 320 44" fill="none" stroke="var(--accent-strong)" strokeWidth="3" strokeLinecap="round" /><circle cx="40" cy="180" r="6" fill="var(--text-primary)" /><circle cx="320" cy="44" r="6" fill="var(--text-primary)" /></svg>
              </div>
              <div className="arow"><Icon name="pin" /><span>The Waterside, Bray<small>38 miles, 46 minutes, arrive with 61%</small></span></div>
              {sent && <div className="toast" role="status">Sent. The route will be waiting on the centre display.</div>}
              <button className="abtn" onClick={() => setSent(true)}>{sent ? 'Sent to Torcal' : 'Send to Torcal'}</button>
            </div>
          )}

          {tab === 3 && (
            <div className="body" key="alerts">
              <div><h2>Alerts</h2><span>{read ? 'Nothing new' : 'Two new'}</span></div>
              <div className="arow"><Icon name="charge" /><span style={{ fontWeight: read ? 300 : 400 }}>Charging will finish at 07:00<small>Home charger, 90% target</small></span></div>
              <div className="arow"><Icon name="calendar" /><span style={{ fontWeight: read ? 300 : 400 }}>Service in 212 days<small>Bentley Manchester will be in touch</small></span></div>
              <button className="abtn ghost" onClick={() => setRead(true)} disabled={read} style={read ? { opacity: .5, cursor: 'default' } : undefined}>{read ? 'All read' : 'Mark all as read'}</button>
            </div>
          )}

          {tab === 4 && (
            <div className="body" key="profile">
              <div><h2>Jake</h2><span>Torcal, First Edition</span></div>
              <div className="arow"><Icon name="key" /><span>Digital key<small>On this phone</small></span></div>
              <div className="arow"><Icon name="mode" /><span>Favourite mode<small>{active.name}</small></span></div>
              <div className="arow"><Icon name="info" /><span>About this concept<small>Interview work, not a Bentley Motors product</small></span></div>
              <button className="abtn ghost" onClick={reset}>Start again</button>
            </div>
          )}

          <div className="tabwrap"><div className="atabs" role="tablist" aria-label={`App sections, ${platform === 'ios' ? 'iOS' : 'Android'}`}>{TABS.map(([i, label], n) => <button key={i} role="tab" aria-selected={tab === n} aria-label={label} onClick={() => setTab(n)}><Icon name={i} /></button>)}</div></div>
          <div className="gest" aria-hidden="true" />

          {sheet && (
            <>
              <div className="scrim" onClick={close} />
              <div className={'sheet' + (closing ? ' out' : '')} role="dialog" aria-modal="true" aria-label="Prepare for departure" data-theme={mode}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><h2>Prepare for departure</h2><button aria-label="Close" onClick={close} style={{ width: 44, height: 44, display: 'grid', placeItems: 'center' }}><Icon name="close" /></button></div>
                <div className="asec"><span className="px-up">Cabin</span>
                  <div className="astep"><button aria-label="Cooler" onClick={() => setTemp(t => Math.max(16, t - 0.5))}><Icon name="minus" /></button><output aria-live="polite">{temp.toFixed(1)}°</output><button aria-label="Warmer" onClick={() => setTemp(t => Math.min(28, t + 0.5))}><Icon name="plus" /></button></div></div>
                <div className="asec"><span className="px-up">Mode when you get in</span>
                  <div className="amodes" role="group" aria-label="Curation mode">{MODES.map(x => <button key={x.id} aria-pressed={x.id === mode} onClick={() => setMode(x.id)}><Icon name={x.icon} size={22} /><span>{x.name}</span></button>)}</div>
                  <span style={{ fontSize: 12 }}>{pick.desc}</span></div>
                <div className="asec"><span className="px-up">Leave at</span>
                  <div className="times" role="group" aria-label="Departure time">{TIMES.map(t => <button key={t} aria-pressed={t === time} onClick={() => setTime(t)}>{t}</button>)}</div></div>
                <button className="abtn" onClick={confirm}>Set {pick.name} for {time}</button>
              </div>
            </>
          )}
        </div>
    )
  }

  return (
    <div className="px" data-theme="daylight">
      <div className="px-bars">
        <div className="px-bar">
          <span className="lab">Material</span>
          <div className="px-seg" role="group" aria-label="Material">{MATERIALS.map(x => <button key={x.id} aria-pressed={skin === x.id} onClick={() => setSkin(x.id)}>{x.name}</button>)}</div>
          <span className="lab" style={{ minWidth: 0 }}>Compare</span>
          <div className="px-seg" role="group" aria-label="Compare">{[['liquid', '1. Liquid Glass'], ['carcopy', '2. Car glass, copied']].map(([k, n]) => <button key={k} aria-pressed={skin === k} onClick={() => setSkin(k)}>{n}</button>)}</div>
          <button className="px-chip" aria-pressed={glass} onClick={() => setGlass(!glass)}>Glass layer</button>
          <button className="px-chip" onClick={reset}>Start again</button>
          <span>Keys: 1, 2, 3 compare. L light or dark. G glass layer.</span>
        </div>
        <div className="px-bar verdict" role="status">{d ? <><span className="px-badge">Option {d.id}</span><span>{d.verdict}</span></> : <><span className={'px-badge' + (mm.gen === 'Next' ? ' pick' : '')}>{mm.gen}, {mm.light ? 'light' : 'dark'}</span><span>{mm.name}</span></>}</div>
      </div>
      <div className="pxa-row">
        {[['ios', 'iOS'], ['android', opt === 1 ? 'Android: stays flat' : 'Android']].map(([p, label]) => (
          <div key={p} className="pxa-col"><span className="px-up">{label}</span><div className="pxa-fit" style={{ width: 402 * scale, height: 874 * scale }}>{phone(p)}</div></div>
        ))}
      </div>
    </div>
  )
}
