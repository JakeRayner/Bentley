import React from 'react'
import './materials.css'
import { Icon } from './icons.jsx'

// material is one prop: flat | glass | embossed | crystal
export const MATERIALS = [
  { id: 'flat', name: 'Flat paper', gen: 'Current', light: true, where: 'Web and app' },
  { id: 'glass', name: 'Black and glass', gen: 'Current', light: false, where: 'In-car today, app dark mode' },
  { id: 'embossed', name: 'Embossed white', gen: 'Next', light: true, where: 'Web and app' },
  { id: 'crystal', name: 'Cut crystal', gen: 'Next', light: false, where: 'In-car and app' },
]
export const material = id => MATERIALS.find(m => m.id === id) || MATERIALS[0]
export const materialFor = (gen, light) => MATERIALS.find(m => m.gen === gen && m.light === light).id
const CLS = { flat: 'mat mat-flat', glass: 'mat mat-glass hmi-stage glass-skin', embossed: 'mat mat-embossed', crystal: 'mat mat-crystal crystal-skin' }
export function Mat({ m = 'flat', theme, className = '', children, ...rest }) {
  const light = material(m).light
  return (
    <div className={CLS[m] + ' ' + className} data-material={m} data-theme={theme || (light ? 'daylight' : 'bentley')} {...rest}>
      {m === 'glass' && <div className="streaks" />}
      {children}
    </div>
  )
}
// the same components in any material
export function Kit() {
  return (
    <div className="kit">
      <label className="field"><span>Find a retailer</span><input placeholder="Town, postcode or city" readOnly /></label>
      <div className="row"><span className="switch" role="img" aria-label="Toggle, on" aria-checked="true" /><span>Pre-condition the cabin</span></div>
      <div className="row"><span className="chip" aria-pressed="true">Torcal S</span><span className="chip">First Edition</span></div>
      <div className="row"><span className="btn primary">Create your own</span><span className="btn secondary">Compare</span></div>
      <div className="tabbar">{['b', 'apps', 'nav', 'bell', 'user'].map((i, n) => <span key={i} style={{ display: 'grid', placeItems: 'center', width: 48, height: 44, boxShadow: n === 0 ? 'inset 0 -2px 0 currentColor' : 'none' }}><Icon name={i} /></span>)}</div>
    </div>
  )
}
export function MiniCar() {
  return (
    <div className="mcar" role="img" aria-label="In-car home"><div className="mcar-in">
      <div className="st"><Icon name="home" size={14} /><span style={{ display: 'flex', gap: '2.4cqw' }}>{['nav', 'play', 'phone', 'car'].map(i => <Icon key={i} name={i} size={14} />)}</span><span>19:19</span></div>
      <div className="top">
        <div className="col">
          <div className="m-cell"><span className="k"><Icon name="range" size={12} />Range</span><span className="v">312 mi</span><span className="s">78%, charging to 90% by 07:00</span></div>
          <div className="m-cell"><span className="k"><Icon name="fan" size={12} />Cabin</span><span className="v">21.5°</span><span className="s">Auto</span></div>
          <div className="m-cell sel"><span className="k"><Icon name="calendar" size={12} />Next</span><span className="v" style={{ fontSize: '3.2cqw' }}>Lunch in Bray</span><span className="s">12:30, 46 min</span></div>
        </div>
        <div className="m-cell map"><span className="k"><Icon name="nav" size={12} />Navigation</span>
          <svg viewBox="0 0 100 70" fill="none" aria-hidden="true"><path d="M18 62C30 30 52 16 86 8" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /><circle cx="18" cy="62" r="2" fill="currentColor" /><circle cx="86" cy="8" r="2" fill="currentColor" /></svg>
          <span className="s" style={{ fontSize: '1.9cqw' }}>400 yd, turn right</span></div>
      </div>
      <div className="tg">{[['Speed warning', 1], ['Lane departure', 1], ['Park Assist', 0], ['Night vision', 0], ['Head-up display', 1]].map(([l, on]) => <div key={l} className="m-cell"><i className={on ? 'on' : ''} /><span>{l}</span></div>)}</div>
      <div className="cl"><span>Max</span><b>22.5</b><span>Auto</span><span>Smart</span><span>Smart</span><span>Auto</span><b>22.5</b><span>Sync</span></div>
    </div></div>
  )
}
export function MiniApp({ light }) {
  return (
    <div className="mapp" role="img" aria-label="App landing"><div className="mapp-in">
      <div><h4>Good evening, Jake</h4><span>Torcal, at home in Cheshire, locked</span></div>
      <img src={light ? './img/app-car-light.jpg' : './img/app-car.jpg'} alt="" />
      <div className="tiles">{[['lock', 'Doors', 'Locked', 'All doors and boot', 1], ['range', 'Range', '312 mi', '84%, ready to drive'], ['thermo', 'Cabin', '19°', 'Ready by 07:30'], ['b', 'Mode', 'Bentley', 'Curated on']].map(([i, k, v, s, sel]) => <div key={k} className={'m-cell' + (sel ? ' sel' : '')}><span className="k"><Icon name={i} size={12} />{k}</span><span className="v">{v}</span><span className="s">{s}</span></div>)}</div>
      <div className="go">Prepare for departure</div>
      <span />
      <div className="tb m-cell" style={{ padding: 0, minHeight: 0, display: 'flex' }}>{['b', 'apps', 'nav', 'bell', 'user'].map(i => <Icon key={i} name={i} size={16} />)}</div>
    </div></div>
  )
}
