import React, { useEffect, useState, Suspense, lazy } from 'react'
import { GlassProvider } from './glass/CutGlass.jsx'
import { Icon } from './icons.jsx'
import { NAV, REDIRECTS, FLAT } from './docs/nav.js'
import Overview from './pages/Overview.jsx'
import { Colour, Typography, Logo, Imagery, Tone, IconsPage, Tokens } from './docs/BrandPages.jsx'
import BrandComponent, { COMPONENT_KEYS } from './docs/Components.jsx'
import { DriveModes, Materials, Layout, Telltales, HmiComponent, HMI_COMPONENT_KEYS } from './docs/HmiPages.jsx'
import { Accessibility } from './pages/Rules.jsx'
import { Today, Directions } from './pages/Story.jsx'
import { GlassCapture, GlassA11y } from './pages/GlassDocs.jsx'
import Presenter from './pages/Presenter.jsx'

const Glass = lazy(() => import('./pages/Glass.jsx'))
const InCar = lazy(() => import('./pages/InCar.jsx'))
const AppProto = lazy(() => import('./pages/AppProto.jsx'))
const Website = lazy(() => import('./pages/Website.jsx'))
const Deck = lazy(() => import('./pages/Deck.jsx'))

const PAGES = {
  '/': Overview, '/tokens': Tokens,
  '/brand/colour': Colour, '/brand/typography': Typography, '/brand/logo': Logo, '/brand/imagery': Imagery, '/brand/tone': Tone, '/brand/icons': IconsPage,
  '/hmi/drive-modes': DriveModes, '/hmi/materials': Materials, '/hmi/layout': Layout, '/hmi/telltales': Telltales,
  '/accessibility': Accessibility, '/glass': Glass, '/today': Today, '/directions': Directions, '/glass/capture': GlassCapture, '/glass/accessibility': GlassA11y, '/presenter': Presenter,
  '/prototype/in-car': InCar, '/prototype/app': AppProto, '/prototype/web': Website, '/deck': Deck,
}
COMPONENT_KEYS.forEach(k => { PAGES['/components/' + k] = p => <BrandComponent name={k} {...p} /> })
HMI_COMPONENT_KEYS.forEach(k => { PAGES['/hmi/' + k] = p => <HmiComponent name={k} {...p} /> })
const FULL = p => p.startsWith('/prototype/') || p === '/deck'
const read = () => { const p = (window.location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/'; if (REDIRECTS[p]) { window.history.replaceState(null, '', '#' + REDIRECTS[p]); return REDIRECTS[p] } return p }

export default function App() {
  const [path, setPath] = useState(read())
  const [light, setLight] = useState(true)
  const [exp, setExpRaw] = useState('brand')
  const [reduce, setReduce] = useState(false)
  const [open, setOpen] = useState(false)
  const [side, setSide] = useState(true)
  const [groups, setGroups] = useState({})
  const setExp = e => { setExpRaw(e); setLight(e === 'brand') }
  useEffect(() => {
    const on = () => { setPath(read()); setOpen(false); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const known = /^\/deck\/\d+$/.test(path) ? '/deck' : PAGES[path] ? path : '/'
  const Page = PAGES[known]
  const meta = FLAT.find(f => f.p === known)
  useEffect(() => { document.title = (meta ? meta.l + ', ' : '') + 'Bentley Design System' }, [known])
  // L switches light and dark, G switches the expression, on every documentation page
  useEffect(() => {
    if (FULL(known)) return
    const key = e => {
      if (e.metaKey || e.ctrlKey || e.altKey || /INPUT|SELECT|TEXTAREA/.test(e.target.tagName)) return
      if (e.key === 'l' || e.key === 'L') setLight(v => !v)
      else if (e.key === 'g' || e.key === 'G') setExpRaw(v => { const n = v === 'brand' ? 'glass' : 'brand'; setLight(n === 'brand'); return n })
    }
    window.addEventListener('keydown', key); return () => window.removeEventListener('keydown', key)
  }, [known])
  const theme = light ? 'daylight' : 'bentley'
  const props = { shellLight: light, reduce, setReduce, exp, setExp }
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
  const isOpen = g => groups[g] !== undefined ? groups[g] : (meta && meta.g === g)
  const link = ([p, l], cls) => <li key={p}><a className={cls} href={'#' + p} aria-current={p === known ? 'page' : undefined}>{l}</a></li>
  return (
    <GlassProvider reduceTransparency={reduce}>
      <div className={'shell ds' + (side ? '' : ' side-off') + (open ? ' nav-open' : '')} data-theme={theme} data-exp={exp}>
        <a className="skip" href="#content">Skip to content</a>
        <aside className="ds-side">
          <a className="ds-wings" href="#/" aria-label="Bentley Design System, home"><img src={light ? './assets/wings-positive.svg' : './assets/wings-negative.svg'} alt="" width="104" height="58" /><span>Design System</span></a>
          <nav id="sidenav" className="ds-nav" aria-label="Design system">
            <ul className="ds-l1">{NAV[0][1].map(x => link(x, 'l1'))}</ul>
            {NAV.slice(1).map(([g, items]) => { const o = isOpen(g); return (
              <div key={g} className="ds-grp">
                <button className="ds-group" aria-expanded={!!o} onClick={() => setGroups(s => ({ ...s, [g]: !o }))}><span>{g}</span><Icon name="chevron" size={16} /></button>
                {o && <ul>{items.map(x => link(x))}</ul>}
              </div>) })}
          </nav>
          <div className="ds-side-foot">
            <p className="cap">Concept work for an interview. Not an official Bentley Motors product.</p>
          </div>
        </aside>
        <div className="ds-main">
          <header className="ds-top">
            <div className="ds-tools l"><button className="ds-ib" aria-label={side ? 'Hide navigation' : 'Show navigation'} aria-controls="sidenav" onClick={() => { if (window.innerWidth <= 900) setOpen(!open); else setSide(!side) }}><Icon name="menu" size={20} /></button></div>
            <div className="ds-exp" role="group" aria-label="Expression">
              <button aria-pressed={exp === 'brand'} onClick={() => setExp('brand')}>Brand<small>App and web</small></button>
              <button aria-pressed={exp === 'glass'} onClick={() => setExp('glass')}>Glass<small>In-car</small></button>
            </div>
            <div className="ds-tools">
              <a className="ds-tb hide-s" href="#/prototype/in-car">Prototypes</a>
              <a className="ds-tb hide-s" href="#/deck">Presentation</a>
              <button className="ds-ib" aria-label={light ? 'Switch to dark' : 'Switch to light'} title={light ? 'Dark (L)' : 'Light (L)'} onClick={() => setLight(!light)}><Icon name={light ? 'moon' : 'sun'} size={20} /></button>
            </div>
          </header>
          <main id="content" tabIndex={-1}>
            <Suspense fallback={loading}><Page {...props} /></Suspense>
            {meta && <nav className="pager" aria-label="Previous and next">
              {prev ? <a href={'#' + prev.p}><span className="cap">Previous</span><b>{prev.l}</b></a> : <span />}
              {next ? <a href={'#' + next.p} className="r"><span className="cap">Next</span><b>{next.l}</b></a> : <span />}
            </nav>}
          </main>
        </div>
      </div>
    </GlassProvider>
  )
}
