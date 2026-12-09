import React, { useState } from 'react'
import { MODES } from '../data.js'
import { Icon } from '../icons.jsx'
import CutGlass from '../glass/CutGlass.jsx'
const TIMES = ['07:00', '07:30', '08:00']
export default function AppProto() {
  const [step, setStep] = useState('home') // home, sheet, done
  const [temp, setTemp] = useState(21.5), [mode, setMode] = useState('comfort'), [time, setTime] = useState('07:30')
  const [set, setSet] = useState(null), [tab, setTab] = useState(0)
  const active = set ? MODES.find(x => x.id === set.mode) : MODES[0]
  const pick = MODES.find(x => x.id === mode)
  const confirm = () => { setSet({ mode, temp, time }); setStep('done') }
  const reset = () => { setSet(null); setStep('home'); setMode('comfort'); setTemp(21.5); setTime('07:30') }
  return (
    <div className="proto">
      <div className="toolbar">
        <span className="lab">Task 2 concept, clickable</span>
        <span className="cap">Tap Prepare for departure, choose the cabin, the Curation mode and the time, then confirm.</span>
        <button className="btn ghost" onClick={reset}>Start again</button>
      </div>
      <div className="phone" data-theme={active.id}>
        <div className="streaks" style={{ top: '-18%', height: '55%' }} />
        <div className="sb"><span>9:41</span><span>5G</span></div>
        <div className="body">
          <div><h2 style={{ fontSize: 26 }}>Good evening, Jake</h2><span>Torcal, at home in Cheshire, locked</span></div>
          {step === 'done' && set && (
            <div className="banner" role="status"><Icon name="check" /><span><b style={{ fontWeight: 400 }}>{active.name} is set for {set.time}</b><br />Your Torcal will be ready when you get in.</span></div>
          )}
          <div className="carph" role="img" aria-label="Placeholder for a photograph of the Torcal"><span>Torcal photograph goes here<br />Press photography only, no generated imagery</span></div>
          <div className="tiles">
            <CutGlass edge={6} seed={2}><div className="tile"><span className="k"><Icon name="lock" size={16} />Doors</span><span className="v">Locked</span><span className="s">All doors and boot</span></div></CutGlass>
            <CutGlass edge={6} seed={3}><div className="tile"><span className="k"><Icon name="range" size={16} />Range</span><span className="v">312 mi</span><span className="s">84%, ready to drive</span></div></CutGlass>
            <CutGlass edge={6} seed={4}><div className="tile"><span className="k"><Icon name="thermo" size={16} />Cabin</span><span className="v">{set ? `${set.temp.toFixed(1)}°` : '19°'}</span><span className="s">{set ? `Warming, ready by ${set.time}` : 'Off'}</span></div></CutGlass>
            <CutGlass edge={6} seed={5} as="button" onClick={() => setStep('sheet')} aria-label={`Drive mode, ${active.name}. Change`}><div className="tile"><span className="k"><Icon name={active.icon} size={16} />Drive mode</span><span className="v">{active.name}</span><span className="s">{set ? `Set for ${set.time}` : 'Curated Experience on'}</span></div></CutGlass>
          </div>
          <button className="btn primary block" onClick={() => setStep('sheet')}>{set ? 'Change departure' : 'Prepare for departure'}</button>
        </div>
        <div className="tabwrap"><div className="tabbar" role="tablist" aria-label="App sections">{['b', 'apps', 'nav', 'bell', 'user'].map((i, n) => <button key={i} role="tab" aria-selected={tab === n} aria-current={tab === n} aria-label={['Home', 'Controls', 'Navigation', 'Notifications', 'Account'][n]} onClick={() => setTab(n)}><Icon name={i} /></button>)}</div></div>
        {step === 'sheet' && (
          <>
            <div className="scrim" onClick={() => setStep(set ? 'done' : 'home')} />
            <div className="sheet" role="dialog" aria-modal="true" aria-label="Prepare for departure" data-theme={mode}>
              <div className="row" style={{ justifyContent: 'space-between' }}><h2 style={{ fontSize: 22 }}>Prepare for departure</h2><button aria-label="Close" onClick={() => setStep(set ? 'done' : 'home')} style={{ width: 44, height: 44, display: 'grid', placeItems: 'center' }}><Icon name="close" /></button></div>
              <div className="sec" style={{ gap: 8 }}><span className="upper">Cabin</span>
                <div className="stepper"><button aria-label="Cooler" onClick={() => setTemp(t => Math.max(16, t - 0.5))}><Icon name="minus" /></button><output aria-live="polite">{temp.toFixed(1)}°</output><button aria-label="Warmer" onClick={() => setTemp(t => Math.min(28, t + 0.5))}><Icon name="plus" /></button></div></div>
              <div className="sec" style={{ gap: 8 }}><span className="upper">Mode when you get in</span>
                <div className="modegrid" role="group" aria-label="Curation mode">{MODES.map(x => <button key={x.id} aria-pressed={x.id === mode} onClick={() => setMode(x.id)}><Icon name={x.icon} size={22} /><span>{x.name}</span></button>)}</div>
                <span className="cap">{pick.desc}</span></div>
              <div className="sec" style={{ gap: 8 }}><span className="upper">Leave at</span>
                <div className="seg" role="group" aria-label="Departure time" style={{ display: 'flex' }}>{TIMES.map(t => <button key={t} style={{ flex: 1 }} aria-pressed={t === time} onClick={() => setTime(t)}>{t}</button>)}</div></div>
              <button className="btn primary block" onClick={confirm}>Set {pick.name} for {time}</button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
