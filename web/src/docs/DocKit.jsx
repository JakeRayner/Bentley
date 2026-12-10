import React, { useState, useId, useEffect } from 'react'
import { MODES, themeFor } from '../data.js'
import { Icon } from '../icons.jsx'

export function Doc({ group, title, lead, children, wide }) {
  return (
    <article className={'doc' + (wide ? ' wide' : '')}>
      <header className="doc-head"><h1>{title}</h1></header>
      {children}
    </article>
  )
}
export const Sec = ({ title, children }) => <section className="sec">{title && <h2>{title}</h2>}{children}</section>
export const Rules = ({ items }) => <ol className="rules">{items.map(t => <li key={t}>{t}</li>)}</ol>
// One rules box everywhere: white surface, soft shadow, a small title inside, numbered lines.
export const RulesBox = ({ title, items }) => <section className="rules-box"><h3>{title}</h3><ol>{items.map(t => <li key={t}>{t}</li>)}</ol></section>
export function DoDont({ dos, donts }) {
  return (
    <div className="dodont">
      <div><h3>Do</h3><ul>{dos.map(t => <li key={t}>{t}</li>)}</ul></div>
      <div><h3>Do not</h3><ul>{donts.map(t => <li key={t}>{t}</li>)}</ul></div>
    </div>
  )
}
export function Tabs({ tabs }) {
  const [i, setI] = useState(0), id = useId()
  const key = e => { if (e.key === 'ArrowRight') setI((i + 1) % tabs.length); if (e.key === 'ArrowLeft') setI((i + tabs.length - 1) % tabs.length) }
  return (
    <div>
      <div className="tabs" role="tablist" onKeyDown={key}>
        {tabs.map(([l], n) => <button key={l} role="tab" id={`${id}t${n}`} aria-selected={n === i} aria-controls={`${id}p${n}`} tabIndex={n === i ? 0 : -1} onClick={() => setI(n)}>{l}</button>)}
      </div>
      <div className="tabpanel" role="tabpanel" id={`${id}p${i}`} aria-labelledby={`${id}t${i}`}>{tabs[i][1]}</div>
    </div>
  )
}
function Copy({ text }) {
  const [ok, setOk] = useState(false)
  const go = async () => { try { await navigator.clipboard.writeText(text); setOk(true); setTimeout(() => setOk(false), 1600) } catch (e) { setOk(false) } }
  return <button className="copy upper" onClick={go} aria-live="polite">{ok ? 'Copied' : 'Copy'}</button>
}
export function ThemeBar({ kind, mode, setMode, light, setLight }) {
  const m = MODES.find(x => x.id === mode)
  return (
    <div className="cfg-theme">
      <div className="ctl"><span>Appearance</span><div className="seg sm" role="group" aria-label="Appearance"><button aria-pressed={light} onClick={() => setLight(true)}>Light</button><button aria-pressed={!light} onClick={() => setLight(false)}>Dark</button></div></div>
      {kind === 'hmi' && <label className="ctl"><span>Drive mode</span><select value={mode} onChange={e => setMode(e.target.value)}>{MODES.map(x => <option key={x.id} value={x.id}>{x.name}</option>)}</select></label>}
      {kind === 'hmi' && light && !m.light && <span className="cap" role="status">{m.name} has no light theme, so it is shown in dark.</span>}
    </div>
  )
}
/* controls: [{ k, label, type: 'select' | 'text' | 'bool' | 'range', options, min, max }] */
export function Configurator({ kind = 'brand', defaults, controls = [], render, code, tokens = [], shellLight = true, stageStyle, exp = 'brand', setExp }) {
  const [v, setV] = useState(defaults)
  const [mode, setMode] = useState('bentley'), [light, setLight] = useState(kind === 'brand' ? shellLight : false)
  const skin = kind === 'hmi' ? 'car' : exp, glass = kind === 'brand' && exp === 'car'
  const skinCls = kind === 'hmi' ? ' hmi-stage' : skin === 'car' ? ' hmi-stage glass-skin' : skin === 'crystal' ? ' crystal-skin' : ''
  useEffect(() => { if (kind === 'brand') setLight(shellLight) }, [exp, shellLight])
  const theme = kind === 'hmi' ? themeFor(mode, light) : (light ? 'daylight' : 'bentley')
  const set = (k, x) => setV(s => ({ ...s, [k]: x }))
  const src = code(v)
  return (
    <div className="cfg-wrap">
      <div className="cfg">
        <div className={'cfg-stage' + skinCls} data-theme={theme} style={stageStyle}>
          {glass && (light ? <div className="paperhint" /> : <div className="streaks" />)}
          {kind === 'hmi' && (theme.startsWith('daylight') ? <div className="paperhint" /> : <div className="streaks" />)}
          <div className="cfg-inner">{render(v, { theme, mode, setMode, set })}</div>
        </div>
        <div className="cfg-code"><div className="cfg-code-head"><span className="cfg-tab">React</span><Copy text={src} /></div><pre tabIndex={0}><code>{src}</code></pre>
          {tokens.length > 0 && <p className="cap">Tokens used: {tokens.join(', ')}</p>}</div>
      </div>
      <aside className="cfg-side" aria-label="Configure">
        <section><h2>Global settings</h2>{kind === 'brand' && setExp && <div className="ctl"><span>Theme</span><div className="seg sm" role="group" aria-label="Theme">{[['brand', 'Brand'], ['car', 'In-car'], ['crystal', 'Crystal']].map(([id, n]) => <button key={id} aria-pressed={exp === id} onClick={() => setExp(id)}>{n}</button>)}</div></div>}<ThemeBar kind={kind} mode={mode} setMode={setMode} light={light} setLight={setLight} /></section>
        {controls.length > 0 && <section><h2>Properties</h2><div className="cfg-controls">
          {controls.map(c => <label key={c.k} className={'ctl' + (c.type === 'bool' ? ' bool' : '')}><span>{c.label}</span>
            {c.type === 'select' && <select value={v[c.k]} onChange={e => set(c.k, e.target.value)}>{c.options.map(o => <option key={o}>{o}</option>)}</select>}
            {c.type === 'text' && <input type="text" value={v[c.k]} onChange={e => set(c.k, e.target.value)} />}
            {c.type === 'range' && <input type="range" min={c.min} max={c.max} value={v[c.k]} onChange={e => set(c.k, +e.target.value)} />}
            {c.type === 'bool' && <button className="switch" role="switch" aria-checked={!!v[c.k]} aria-label={c.label} onClick={() => set(c.k, !v[c.k])} />}
          </label>)}
        </div></section>}
      </aside>
    </div>
  )
}
// Every variant and state on one board, in the current expression and theme.
export function Gallery({ items, kind = 'brand', shellLight = true, exp = 'brand' }) {
  const skin = kind === 'hmi' ? 'car' : exp, glass = skin === 'car'
  const theme = shellLight ? 'daylight' : 'bentley'
  return (
    <div className={'gal' + (skin === 'car' ? ' hmi-stage glass-skin' : skin === 'crystal' ? ' crystal-skin' : '')} data-theme={theme}>
      {glass && (shellLight ? <div className="paperhint" /> : <div className="streaks" />)}
      {items.map(([l, el]) => <div key={l} className="gal-c"><div className="gal-s">{el}</div><span className="gal-l">{l}</span></div>)}
    </div>
  )
}
export function Situ({ items }) {
  return (
    <section className="situ"><h2>In use</h2>
      <div className="situ-g">{items.map(([src, cap, pos = 'top']) => <figure key={src + cap}><div className="situ-f" role="img" aria-label={cap} style={{ backgroundImage: `url(${src})`, backgroundPosition: pos }} /><figcaption>{cap}</figcaption></figure>)}</div>
      <a className="lnk-go" href="#/examples">All example screens<Icon name="arrowRight" size={16} /></a>
    </section>
  )
}
export function ComponentPage({ group, title, lead, cfg, dos, donts, a11y, shellLight, exp, setExp, gallery, situ }) {
  const tabs = [
    ['Configurator', <Configurator {...cfg} shellLight={shellLight} exp={exp} setExp={setExp} />],
    ['Usage', <div className="usage">{situ && situ.length > 0 && <Situ items={situ} />}<DoDont dos={dos} donts={donts} /></div>],
    ['Accessibility', <Rules items={a11y} />],
  ]
  if (gallery) tabs.unshift(['Variants', <Gallery items={gallery} kind={cfg.kind} shellLight={shellLight} exp={exp} />])
  return (
    <Doc group={group} title={title} lead={lead}>
      <Tabs tabs={tabs} />
    </Doc>
  )
}
