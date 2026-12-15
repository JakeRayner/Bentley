import React, { useEffect, useState, Suspense, lazy } from 'react'
import { GlassProvider } from './glass/CutGlass.jsx'
import { Icon } from './icons.jsx'
import { NAV, REDIRECTS, FLAT, PARTROUTES } from './docs/nav.js'
import PartPage from './docs/PartPage.jsx'
import Overview from './pages/Overview.jsx'
import { DS } from './ds/index.js'
import { Tokens, Accessibility } from './pages/Tokens.jsx'
import DriveModes from './pages/DriveModes.jsx'
import { Today, Directions } from './pages/Story.jsx'
import { GlassCapture, GlassA11y } from './pages/GlassDocs.jsx'
import Presenter from './pages/Presenter.jsx'
import { ModeSwitch } from './docs/ModeSwitch.jsx'

const Glass = lazy(() => import('./pages/Glass.jsx'))
const InCar = lazy(() => import('./pages/InCar.jsx'))
const AppProto = lazy(() => import('./pages/AppProto.jsx'))
const Website = lazy(() => import('./pages/Website.jsx'))
const Deck = lazy(() => import('./pages/Deck.jsx'))

const PAGES = {
  '/': Overview, '/foundations/tokens': Tokens, '/foundations/accessibility': Accessibility, '/foundations/drive-modes': DriveModes,
  '/glass': Glass, '/today': Today, '/directions': Directions, '/glass/capture': GlassCapture, '/glass/accessibility': GlassA11y, '/presenter': Presenter,
  '/prototype/in-car': InCar, '/prototype/app': AppProto, '/prototype/web': Website, '/deck': Deck,
}
Object.assign(PAGES, DS)
Object.entries(PARTROUTES).forEach(([p, r]) => { PAGES[p] = props => <PartPage key={p} part={r.part} entry={r.entry} {...props} /> })
// examples open inside the shell, with the menu, so every other page is one click away; only the deck is full screen
const FULL = p => p === '/deck'
// pages whose examples sit straight on the white page in Light, with no box (Jake, 16 Dec 21:30)
const PLAIN = p => /^\/foundations\/(colour|typography|layout|icons|logos|imagery|drive-modes)$/.test(p) || /^\/components\/(controls|inputs)\//.test(p) || p === '/components/web/accordion'
// car pages open in Dark and hand the mode back when you leave
const CAR = p => /^\/(components\/(in-car|kombi|alerts|detox|collections|assistant)|examples\/templates|prototype\/in-car)/.test(p)
const read = () => { const p = (window.location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/'; if (REDIRECTS[p]) { window.history.replaceState(null, '', '#' + REDIRECTS[p]); return REDIRECTS[p] } return p }

// One design system, two modes (Jake, 16 Dec, late). Light = Bentley Green and Heritage White on white: the phone
// in light mode. Dark = the shiny dark glass on black (solid/glass-system.css): the phone in dark mode. Glass IS Dark.
// Dark (Jake, 16 Dec 21:30) is the dark infotainment style: the vehicle components on the infotainment background,
// cards in Jake's dark widget style. No glass skin in Part 1 (the old sys-glass skin is off).
// Reduce transparency is not a theme: a switch inside Dark that flattens every component (black #040404 canvas,
// #121212 solid surfaces, no blur, no transparency), as iOS Reduce Transparency or the HMI setting does.
// The choice persists: localStorage, and ?mode=dark&rt=1 in the URL. solid.html opens in Dark.
const SAVED = (() => { try { return JSON.parse(localStorage.getItem('bds-mode') || '{}') } catch (e) { return {} } })()
const QS = new URLSearchParams(window.location.search)
export default function App({ system = 'brand' }) {
  const [path, setPath] = useState(read())
  const [light, setLightRaw] = useState(QS.get('mode') ? QS.get('mode') !== 'dark' : SAVED.light !== undefined ? !!SAVED.light : system !== 'glass')
  const [reduce, setReduceRaw] = useState(QS.get('rt') ? QS.get('rt') === '1' : !!SAVED.reduce)
  const setLight = v => setLightRaw(v)
  const setGlass = () => setLightRaw(false)
  const setReduce = v => setReduceRaw(v)
  useEffect(() => {
    try { localStorage.setItem('bds-mode', JSON.stringify({ light, reduce })) } catch (e) { /* private mode */ }
    try { const u = new URL(window.location.href); if (light) u.searchParams.delete('mode'); else u.searchParams.set('mode', 'dark'); if (reduce && !light) u.searchParams.set('rt', '1'); else u.searchParams.delete('rt'); window.history.replaceState(null, '', u.toString()) } catch (e) { /* file:// */ }
  }, [light, reduce])
  // the website example carries its own themes, slice by slice, so the glass skin stays off around it
  const glass = !light && !reduce && read() !== '/prototype/web'
  const [exp, setExpRaw] = useState('brand')
  // Brand or Vehicle on component pages that have both: the choice holds from one component to the next
  const [partExp, setPartExp] = useState('brand')
  const [open, setOpen] = useState(false)
  const [groups, setGroups] = useState({})
  const [q, setQ] = useState('')
  const setExp = e => { setExpRaw(e); setLight(e === 'brand') }
  useEffect(() => {
    const on = () => { setPath(read()); setOpen(false); setQ(''); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const known = /^\/deck\/\d+$/.test(path) ? '/deck' : PAGES[path] ? path : '/'
  const Page = PAGES[known]
  const meta = FLAT.find(f => f.p === known)
  useEffect(() => { document.title = (meta ? meta.l + ', ' : '') + 'Bentley Design System' }, [known])
  // pages that exist in one theme only open in that theme
  useEffect(() => {
    // in-car pages are the vehicle's components in every mode; Light draws them in the daylight theme (15 Dec)
    if (/^\/(components\/(in-car|kombi|alerts|detox|collections|assistant)|examples\/templates)/.test(known)) { setExpRaw('car') }
    else if (/^\/components\/(app|web|configurator)/.test(known)) setExpRaw(e => { if (e !== 'brand') setLightRaw(true); return 'brand' })
  }, [known])
  const auto = React.useRef(null)
  useEffect(() => {
    if (CAR(known)) { if (auto.current === null) { auto.current = light; if (light) setLightRaw(false) } }
    else if (auto.current !== null) { if (auto.current) setLightRaw(true); auto.current = null }
  }, [known])
  // L switches light and dark on every documentation page
  useEffect(() => {
    if (FULL(known)) return
    const key = e => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return
      if (e.key === 'l' || e.key === 'L') setLightRaw(v => !v)
      else if (e.key === 't' || e.key === 'T') setReduceRaw(v => !v)
      else if (e.key === '/') { const el = document.getElementById('navsearch'); if (el) { e.preventDefault(); el.focus() } }
    }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [known])
  const theme = light ? 'daylight' : 'bentley'
  const props = { shellLight: light, setLight, glass, setGlass, reduce, setReduce, exp, setExp, partExp, setPartExp }
  const idx = FLAT.findIndex(f => f.p === known), prev = FLAT[idx - 1], next = FLAT[idx + 1]
  const loading = <div className="loading" role="status">Loading</div>
  if (FULL(known)) return (
    <GlassProvider reduceTransparency={reduce}>
      <div className="shell full" data-theme={theme}>
        <a className="backlink upper" href="#/"><Icon name="back" size={14} />Back to design system</a>
        <main><Suspense fallback={loading}><Page {...props} /></Suspense></main>
      </div>
    </GlassProvider>
  )
  const isOpen = g => groups[g] !== undefined ? groups[g] : !!(meta && meta.g === g)
  const A = ({ p, l, cls }) => <a className={cls} href={'#' + p} aria-current={p === known ? 'page' : undefined}>{l}</a>
  const hits = q.trim() ? FLAT.filter(f => f.l.toLowerCase().includes(q.trim().toLowerCase())) : null
  return (
    <GlassProvider reduceTransparency={reduce}>
      <div className={'shell ds bb' + (glass ? ' dk' : '') + (!light && reduce ? ' rt-flat' : '') + (open ? ' nav-open' : '') + (PARTROUTES[known] ? ' on-part' : '') + (known === '/' ? ' on-home' : '')} data-theme={theme} data-exp={exp} data-route={known} data-plain={PLAIN(known) ? '' : undefined}>
        <a className="skip" href="#content">Skip to content</a>
        
        <button className="bb-menu" aria-label={open ? 'Close menu' : 'Menu'} aria-controls="sidenav" aria-expanded={open} onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'menu'} size={open ? 16 : 24} /></button>
        <aside className="bb-side">
          <a className="bb-logo" href="#/" aria-label="Bentley Design System, home"><img src={light ? './assets/wings-positive.svg' : './assets/wings-negative.svg'} alt="" width="150" height="84" /></a>
          <div className="bb-search">
            <label><Icon name="search" size={16} /><input id="navsearch" type="search" placeholder="Search" aria-label="Search the design system" value={q} onChange={e => setQ(e.target.value)} /></label>
            <a className="bb-book" href="https://brand.bentley.co.uk/hub/516" target="_blank" rel="noopener noreferrer">Brand Book<Icon name="arrowRight" size={14} /></a>
          </div>
          <nav id="sidenav" className="bb-nav" aria-label="Design system">
            {hits ? (
              <ul className="bb-l2 hits">{hits.length ? hits.map(f => <li key={f.p}><a href={'#' + f.p}>{f.l}</a></li>) : <li className="none">Nothing found</li>}</ul>
            ) : (
              <ul className="bb-l1">
                <li><a className={'bb-top' + (known === '/' ? ' cur' : '')} href="#/" aria-current={known === '/' ? 'page' : undefined}>Home</a></li>
                {NAV.map(([sec, gs]) => { const o = isOpen(sec); return (
                  <li key={sec} className="line">
                    <button className="bb-top" aria-expanded={!!o} onClick={() => setGroups(s => ({ ...s, [sec]: !o }))}><span>{sec}</span><Icon name="chevron" size={12} /></button>
                    {o && <ul className="bb-l2">{gs.flatMap(([g, items, head], k) => head
                      ? [<li key={'h' + k} className="bb-grp">{g}</li>, ...items.map(([p, l]) => <li key={p}><A p={p} l={l} /></li>)]
                      : (!g
                      ? items.map(([p, l]) => <li key={p}><A p={p} l={l} /></li>)
                      : [<li key={'g' + k}><A p={items[0][0]} l={g} />{items.some(x => x[0] === known) && <ul className="bb-l3">{items.slice(1).map(([p, l]) => <li key={p}><A p={p} l={l} /></li>)}</ul>}</li>]))}</ul>}
                  </li>) })}
              </ul>
            )}
          </nav>
          <p className="bb-note">Concept. Not an official Bentley Motors product.</p>
        </aside>
        <div className="bb-switch">
          <ModeSwitch light={light} setLight={setLight} reduce={reduce} setReduce={setReduce} />
        </div>
        <main id="content" tabIndex={-1}>
          <Suspense fallback={loading}><Page {...props} /></Suspense>
          {meta && <nav className="pager" aria-label="Previous and next">
            {prev ? <a href={'#' + prev.p}><span className="cap">Previous</span><b>{prev.l}</b></a> : <span />}
            {next ? <a href={'#' + next.p} className="r"><span className="cap">Next</span><b>{next.l}</b></a> : <span />}
          </nav>}
        </main>
      </div>
    </GlassProvider>
  )
}
