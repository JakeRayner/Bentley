// Bentley Solid Light: the second design system. One style for car, app and web, no platform split:
// every component in light and dark, lit by the drive mode. Same shell as the main design system.
import React, { useEffect, useState } from 'react'
import { Icon } from '../icons.jsx'
import { Tone } from '../ds/CutLight.kit.jsx'
import { PARTS } from './parts.jsx'
import '../ds/CutLight.css'
import '../ds/board.css'
import './solid.css'

const MODES = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']]
const PALETTE = {
  bentley: [['#183319', '#FFFFFF'], ['#7F8782', '#FFFFFF']], comfort: [['#EE4903', '#E0541E'], ['#EE4903', '#E0541E']],
  sport: [['#2A44D0', '#5AA5F2'], ['#2A44D0', '#5AA5F2']], refresh: [['#2A7D1E', '#9CC46A'], ['#2A7D1E', '#9CC46A']],
}
const SORTED = [PARTS[0], PARTS[1], ...PARTS.slice(2).sort((a, b) => a[1].localeCompare(b[1], 'en-GB'))]
const FOUND = [['/foundations/colour', 'Colour'], ['/foundations/surfaces', 'Surfaces'], ['/foundations/typography', 'Typography']]
const NAV = [['Foundations', FOUND], ['Components', SORTED.map(p => ['/components/' + p[0], p[1]])]]
const FLAT = NAV.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g })))

function ModeSeg({ mode, setMode }) {
  return <div className="pp-seg" role="group" aria-label="Drive mode">{MODES.map(([id, l]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{l}</button>)}</div>
}
// one component, in light and in dark
function Pair({ children, stack, center = true, mode }) {
  return (
    <div className={'sl-pair' + (stack ? ' stack' : '')}>
      {[['dark', 'Dark'], ['light', 'Light']].map(([t, l]) => (
        <div key={t} className="sl-tone">
          <h3 className="sl-tone-h">{l}</h3>
          <Tone dark={t === 'dark'} mode={mode} className={'cl-ambient sl-stage' + (center && !stack ? ' center' : '')}>{children(t === 'dark')}</Tone>
        </div>
      ))}
    </div>
  )
}
function Code({ code }) {
  const [ok, setOk] = useState(false)
  const copy = async () => { try { await navigator.clipboard.writeText(code); setOk(true); setTimeout(() => setOk(false), 1600) } catch (e) { setOk(false) } }
  return (
    <section className="pp-codebox" aria-label="Code">
      <div className="pp-tabs" role="tablist" aria-label="Code"><button type="button" role="tab" aria-selected="true">React</button></div>
      <div role="tabpanel"><div className="pp-code"><button className="pp-copy" onClick={copy} aria-live="polite">{ok ? 'Copied' : 'Copy'}</button><pre tabIndex={0}><code>{code}</code></pre></div></div>
    </section>
  )
}
function PartPage({ part, mode, setMode }) {
  const [, t, d, R, code, layout] = part
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>{t}</h1><p className="pp-desc">{d}</p></header>
      <div className="pp-bar"><ModeSeg mode={mode} setMode={setMode} /></div>
      <Pair stack={layout === 'stack'} mode={mode}>{dark => <R dark={dark} mode={mode} setMode={setMode} />}</Pair>
      <Code code={code} />
    </article>
  )
}

function Colour({ mode, setMode }) {
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>Colour</h1><p className="pp-desc">Black, white and the light of the drive mode. Text is black on light and white on dark, never grey. The mode colour is light, never a fill.</p></header>
      <div className="pp-bar"><ModeSeg mode={mode} setMode={setMode} /></div>
      <section className="bd-sec"><h2 className="bd-h">Brand Colours</h2>
        <div className="sl-swatches">{[['Bentley Green', '#183319'], ['Heritage White', '#DCD8C0'], ['White', '#FFFFFF'], ['Black', '#040404'], ['Green 50', '#EFF8EF'], ['Green 300', '#8AB18A'], ['Green 500', '#466F47'], ['Green 700', '#254325'], ['Green 900', '#0F2210'], ['Heritage 50', '#FBFAF5'], ['Heritage 100', '#F1EFE3'], ['Heritage 300', '#C2BEAA']].map(([n, h]) => <div key={n} className="sl-sw"><i style={{ background: h, boxShadow: 'inset 0 0 0 1px rgba(4,4,4,.12)' }} /><b>{n}</b><span>{h}</span></div>)}</div>
      </section>
      <section className="bd-sec"><h2 className="bd-h">Core</h2>
        <div className="sl-swatches">{[['Ink, light', '#040404'], ['Paper, light', '#FFFFFF'], ['Ink, dark', '#FFFFFF'], ['Base, dark', '#050505'], ['Error, light', '#D32021'], ['Error, dark', '#F2453D']].map(([n, h]) => <div key={n} className="sl-sw"><i style={{ background: h, boxShadow: 'inset 0 0 0 1px rgba(4,4,4,.12)' }} /><b>{n}</b><span>{h}</span></div>)}</div>
      </section>
      <section className="bd-sec"><h2 className="bd-h">Drive Mode Light</h2>
        <div className="sl-swatches">{MODES.map(([id, l]) => PALETTE[id].map(([lt, dk], k) => k === 0 && (
          <React.Fragment key={id}>
            <div className="sl-sw"><i style={{ background: lt }} /><b>{l}, light</b><span>{lt}</span></div>
            <div className="sl-sw"><i style={{ background: dk, boxShadow: 'inset 0 0 0 1px rgba(4,4,4,.12)' }} /><b>{l}, dark</b><span>{dk}</span></div>
          </React.Fragment>)))}</div>
      </section>
    </article>
  )
}
function Surfaces({ mode, setMode }) {
  const S = [['Background', 'The ambient wash: the mode light across the whole surface', null], ['Card', 'Quiet block, frosted, a little light', ''], ['Card Raised', 'The focal block: the most light, the deeper shadow', 'focal']]
  const tok = { light: ['#FFFFFF, wash 36%', '#FFFFFF 62%, blur 40, light 18%', '#FFFFFF 62%, blur 40, light 52%'], dark: ['#050505, wash 40%', '#FFFFFF 8%, blur 40, light 20%', '#FFFFFF 8%, blur 40, light 38%'] }
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>Surfaces</h1><p className="pp-desc">Three surfaces, in light and dark. Everything else is built from them.</p></header>
      <div className="pp-bar"><ModeSeg mode={mode} setMode={setMode} /></div>
      {['dark', 'light'].map(t => (
        <section key={t} className="bd-sec"><h2 className="bd-h">{t === 'light' ? 'Light' : 'Dark'}</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
            {S.map(([n, u, lvl], i) => (
              <div key={n} className="sl-surf">
                <Tone dark={t === 'dark'} mode={mode} className="cl-ambient sl-surf-p sl-stage" style={{ padding: 24 }}>{lvl !== null && <div className={'sl-b' + (lvl ? ' ' + lvl + ' raised' : '')} />}</Tone>
                <b style={{ fontWeight: 400, fontSize: 18 }}>{n}</b><span style={{ fontSize: 14 }}>{u}</span><code style={{ fontSize: 12 }}>{tok[t][i]}</code>
              </div>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
function Typography({ mode }) {
  const T = [['Display', 'Torcal', { fontSize: 72, lineHeight: '76px' }], ['H1', 'Curated for you', { fontSize: 48, lineHeight: '56px' }], ['H2', 'Charging', { fontSize: 32, lineHeight: '40px' }], ['H3', 'Ambient lighting', { fontSize: 22, lineHeight: '28px' }], ['Body', 'Charge at home overnight, or at over 400,000 public points.', { fontSize: 17, lineHeight: '26px' }], ['Label', 'Drive Mode', { fontFamily: "'Bentley Expanded',Bentley", fontSize: 11, letterSpacing: '.1em', textTransform: 'uppercase', fontWeight: 400 }], ['Caption', 'Ready by 07:30', { fontSize: 14, lineHeight: '20px' }]]
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>Typography</h1><p className="pp-desc">Bentley Light and Regular. Hierarchy by size, never by grey.</p></header>
      <Pair stack mode={mode}>{() => <div className="sl-type">{T.map(([n, s, st]) => <div key={n}><span className="sl-cap">{n}</span><span style={{ fontWeight: 300, ...st }}>{s}</span></div>)}</div>}</Pair>
    </article>
  )
}
function Home({ mode, setMode }) {
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>Bentley Glass Design System</h1><p className="pp-desc">Version 0.1. One design system in one style for the car, the app and the web: blocks of frosted glass, lit from within by the drive mode. Every component in light and dark.</p></header>
      <div className="pp-bar"><ModeSeg mode={mode} setMode={setMode} /></div>
      <Pair mode={mode}>{dark => (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(150px,1fr))', gap: 12, width: '100%' }}>
          {SORTED.map(p => <a key={p[0]} href={'#/components/' + p[0]} className="sl-b" style={{ display: 'block', padding: '16px 16px 18px', color: 'inherit', textDecoration: 'none', fontSize: 15 }}>{p[1]}</a>)}
        </div>
      )}</Pair>
    </article>
  )
}

const PAGES = { '/': Home, '/foundations/colour': Colour, '/foundations/surfaces': Surfaces, '/foundations/typography': Typography }
SORTED.forEach(p => { PAGES['/components/' + p[0]] = props => <PartPage part={p} {...props} /> })
const read = () => (window.location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/'

export default function App() {
  const [path, setPath] = useState(read())
  const [light, setLight] = useState(false)
  const [mode, setMode] = useState('bentley')
  const [open, setOpen] = useState(false)
  useEffect(() => { const on = () => { setPath(read()); setOpen(false); window.scrollTo(0, 0) }; window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on) }, [])
  const Page = PAGES[path] || Home
  const meta = FLAT.find(f => f.p === path)
  useEffect(() => { document.title = (meta ? meta.l + ', ' : '') + 'Bentley Glass Design System' }, [path])
  const idx = FLAT.findIndex(f => f.p === path), prev = FLAT[idx - 1], next = FLAT[idx + 1]
  return (
    <div className={'shell ds bb on-part' + (open ? ' nav-open' : '')} data-theme={light ? 'daylight' : 'bentley'}>
      <a className="skip" href="#content">Skip to content</a>
      <button className="bb-menu" aria-label={open ? 'Close menu' : 'Menu'} aria-controls="sidenav" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={open ? 16 : 24} /></button>
      <aside className="bb-side">
        <a className="bb-logo" href="#/" aria-label="Bentley Glass Design System, home"><img src={light ? './assets/wings-positive.svg' : './assets/wings-negative.svg'} alt="" width="150" height="84" /></a>
        <div className="bb-search"><span style={{ fontSize: 13, color: 'var(--text-primary)' }}>Bentley Glass, v0.1</span><a className="bb-book" href="./index.html#/">Bentley Design System<Icon name="arrowRight" size={14} /></a></div>
        <nav id="sidenav" className="bb-nav" aria-label="Bentley Glass">
          <ul className="bb-l1">
            <li><a className={'bb-top' + (path === '/' ? ' cur' : '')} href="#/" aria-current={path === '/' ? 'page' : undefined}>Home</a></li>
            {NAV.map(([sec, items]) => (
              <li key={sec} className="line"><span className="bb-top"><span>{sec}</span></span>
                <ul className="bb-l2">{items.map(([p, l]) => <li key={p}><a href={'#' + p} aria-current={p === path ? 'page' : undefined}>{l}</a></li>)}</ul>
              </li>
            ))}
          </ul>
        </nav>
        <p className="bb-note">Concept. Not an official Bentley Motors product.</p>
      </aside>
      <div className="bb-switch">
        <button className="bb-ic" aria-pressed={light} aria-label="Light" onClick={() => setLight(true)}><Icon name="sun" size={18} /></button>
        <button className="bb-ic" aria-pressed={!light} aria-label="Dark" onClick={() => setLight(false)}><Icon name="moon" size={18} /></button>
      </div>
      <main id="content" tabIndex={-1}>
        <Page mode={mode} setMode={setMode} />
        {meta && <nav className="pager" aria-label="Previous and next">
          {prev ? <a href={'#' + prev.p}><span className="cap">Previous</span><b>{prev.l}</b></a> : <span />}
          {next ? <a href={'#' + next.p} className="r"><span className="cap">Next</span><b>{next.l}</b></a> : <span />}
        </nav>}
      </main>
    </div>
  )
}
