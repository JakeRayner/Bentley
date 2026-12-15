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
import { Themes, GlassVsIos, BrandAudit } from './pages/Themes.jsx'

const Glass = lazy(() => import('./pages/Glass.jsx'))
const InCar = lazy(() => import('./pages/InCar.jsx'))
const AppProto = lazy(() => import('./pages/AppProto.jsx'))
const Website = lazy(() => import('./pages/Website.jsx'))
const Deck = lazy(() => import('./pages/Deck.jsx'))

const PAGES = {
  '/': Overview, '/foundations/tokens': Tokens, '/foundations/accessibility': Accessibility, '/foundations/drive-modes': DriveModes,
  '/glass': Glass, '/today': Today, '/directions': Directions, '/glass/capture': GlassCapture, '/glass/accessibility': GlassA11y, '/presenter': Presenter,
  '/foundations/themes': Themes, '/foundations/glass-ios': GlassVsIos, '/foundations/brand-book-audit': BrandAudit,
  '/prototype/in-car': InCar, '/prototype/app': AppProto, '/prototype/web': Website, '/deck': Deck,
}
Object.assign(PAGES, DS)
Object.entries(PARTROUTES).forEach(([p, r]) => { PAGES[p] = props => <PartPage key={p} part={r.part} entry={r.entry} {...props} /> })
// examples open inside the shell, with the menu, so every other page is one click away; only the deck is full screen
const FULL = p => p === '/deck'
// the car has no Dark theme: Dark is the app and web fallback. Widgets serve the app too, so they keep all three.
const CAR_PAGE = p => /^\/(components\/(in-car|kombi|alerts|detox|collections|assistant)|examples\/templates|prototype\/in-car)/.test(p)
const CAR_DARK_OK = p => p === '/components/collections/widgets'
const read = () => { const p = (window.location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/'; if (REDIRECTS[p]) { window.history.replaceState(null, '', '#' + REDIRECTS[p]); return REDIRECTS[p] } return p }

// One design system, three themes (16 Dec). Light = the Brand Book: Bentley Green and Heritage White on white,
// paper with a soft shadow. Glass = leads: how the car looks today and the app default, glass on black with light
// streaks (solid/glass-system.css). Dark = flat and accessible: the web's dark slices and the app fallback when
// Reduce Transparency is on. The app follows the phone (dark gives Glass, light gives Light, the owner can override).
// The car is Glass, with Light as its daylight theme: in-car pages offer Light and Glass only. solid.html opens in Glass.
export default function App({ system = 'brand' }) {
  const [path, setPath] = useState(read())
  const [light, setLightRaw] = useState(system !== 'glass')
  const [glassOn, setGlassOn] = useState(system === 'glass')
  const setLight = v => { setGlassOn(false); setLightRaw(v) }
  const setGlass = () => { setLightRaw(false); setGlassOn(true) }
  // the website example carries its own themes, slice by slice, so the Glass skin stays off around it
  const glass = glassOn && !light && read() !== '/prototype/web'
  const [exp, setExpRaw] = useState('brand')
  // Brand or Vehicle on component pages that have both: the choice holds from one component to the next
  const [partExp, setPartExp] = useState('brand')
  const [reduce, setReduce] = useState(false)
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
    if (/^\/(components\/(in-car|kombi|alerts|detox|collections|assistant)|examples\/templates)/.test(known)) { setExpRaw('car'); if (!CAR_DARK_OK(known)) { setLightRaw(l => { if (!l) setGlassOn(true); return l }) } }
    else if (/^\/components\/(app|web|configurator)/.test(known)) setExpRaw(e => { if (e !== 'brand') setLightRaw(true); return 'brand' })
  }, [known])
  // L switches light and dark on every documentation page
  useEffect(() => {
    if (FULL(known)) return
    const key = e => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return
      if (e.key === 'l' || e.key === 'L') { if (CAR_PAGE(known) && !CAR_DARK_OK(known)) { setLightRaw(v => { setGlassOn(v); return !v }) } else { setGlassOn(false); setLightRaw(v => !v) } }
      else if (e.key === 'g' || e.key === 'G') { setLightRaw(false); setGlassOn(true) }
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
      <div className={'shell ds bb' + (glass ? ' sys-glass' : '') + (open ? ' nav-open' : '') + (PARTROUTES[known] ? ' on-part' : '') + (known === '/' ? ' on-home' : '')} data-theme={theme} data-exp={exp}>
        <a className="skip" href="#content">Skip to content</a>
        {glass && <div className="cl-dark cl-ambient bb-haze" data-cl-mode="bentley" aria-hidden="true" />}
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
          <button className="bb-ic" aria-pressed={light} aria-label="Light" title="Light: the Brand Book (L)" onClick={() => setLight(true)}><Icon name="sun" size={18} /></button>
          {!(CAR_PAGE(known) && !CAR_DARK_OK(known)) && <button className="bb-ic" aria-pressed={!light && !glass} aria-label="Dark" title="Dark: flat and accessible, the Reduce Transparency fallback (L)" onClick={() => setLight(false)}><Icon name="moon" size={18} /></button>}
          <button className="bb-ic" aria-pressed={glass} aria-label="Bentley Glass" title="Bentley Glass: leads, the car and the app default (G)" onClick={setGlass}><Icon name="b" size={18} /></button>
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
