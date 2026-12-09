import React, { useEffect, useState, Suspense, lazy } from 'react'
import { GlassProvider } from './glass/CutGlass.jsx'
import { Icon } from './icons.jsx'
import { NAV, REDIRECTS, FLAT } from './docs/nav.js'
import Overview from './pages/Overview.jsx'
import { Colour, Typography, Logo, Imagery, Tone, IconsPage, Tokens } from './docs/BrandPages.jsx'
import BrandComponent, { COMPONENT_KEYS } from './docs/Components.jsx'
import { DriveModes, Materials, Layout, Telltales, HmiComponent, HMI_COMPONENT_KEYS } from './docs/HmiPages.jsx'
import { Accessibility } from './pages/Rules.jsx'

const Glass = lazy(() => import('./pages/Glass.jsx'))
const InCar = lazy(() => import('./pages/InCar.jsx'))
const AppProto = lazy(() => import('./pages/AppProto.jsx'))
const Website = lazy(() => import('./pages/Website.jsx'))
const Deck = lazy(() => import('./pages/Deck.jsx'))

const PAGES = {
  '/': Overview, '/tokens': Tokens,
  '/brand/colour': Colour, '/brand/typography': Typography, '/brand/logo': Logo, '/brand/imagery': Imagery, '/brand/tone': Tone, '/brand/icons': IconsPage,
  '/hmi/drive-modes': DriveModes, '/hmi/materials': Materials, '/hmi/layout': Layout, '/hmi/telltales': Telltales,
  '/accessibility': Accessibility, '/glass': Glass,
  '/prototype/in-car': InCar, '/prototype/app': AppProto, '/prototype/web': Website, '/deck': Deck,
}
COMPONENT_KEYS.forEach(k => { PAGES['/components/' + k] = p => <BrandComponent name={k} {...p} /> })
HMI_COMPONENT_KEYS.forEach(k => { PAGES['/hmi/' + k] = p => <HmiComponent name={k} {...p} /> })
const FULL = p => p.startsWith('/prototype/') || p === '/deck'
const read = () => { const p = (window.location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/'; if (REDIRECTS[p]) { window.history.replaceState(null, '', '#' + REDIRECTS[p]); return REDIRECTS[p] } return p }

export default function App() {
  const [path, setPath] = useState(read())
  const [light, setLight] = useState(true)
  const [reduce, setReduce] = useState(false)
  const [open, setOpen] = useState(false)
  useEffect(() => {
    const on = () => { setPath(read()); setOpen(false); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const known = /^\/deck\/\d+$/.test(path) ? '/deck' : PAGES[path] ? path : '/'
  const Page = PAGES[known]
  const meta = FLAT.find(f => f.p === known)
  useEffect(() => { document.title = (meta ? meta.l + ', ' : '') + 'Bentley Design System, concept' }, [known])
  const theme = light ? 'daylight' : 'bentley'
  const props = { shellLight: light, reduce, setReduce }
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
  return (
    <GlassProvider reduceTransparency={reduce}>
      <div className="shell docs" data-theme={theme}>
        <a className="skip" href="#content">Skip to content</a>
        <header className="topbar">
          <button className="menubtn" aria-label="Menu" aria-expanded={open} aria-controls="sidenav" onClick={() => setOpen(!open)}><Icon name={open ? 'close' : 'apps'} size={20} /></button>
          <a href="#/" className="sitename">Bentley Design System<span>, concept</span></a>
          <span className="sp" />
          <a href="#/prototype/in-car" className="upper tl">Prototypes</a>
          <a href="#/deck" className="upper tl">Presentation</a>
          <div className="seg sm" role="group" aria-label="Site theme"><button aria-pressed={light} onClick={() => setLight(true)}>Light</button><button aria-pressed={!light} onClick={() => setLight(false)}>Dark</button></div>
        </header>
        <div className="frame">
          <nav id="sidenav" className={'sidenav' + (open ? ' open' : '')} aria-label="Design system">
            {NAV.map(([g, items]) => <div key={g} className="navgroup"><h2>{g}</h2><ul>{items.map(([p, l]) => <li key={p}><a href={'#' + p} aria-current={p === known ? 'page' : undefined}>{l}</a></li>)}</ul></div>)}
          </nav>
          <main id="content" tabIndex={-1}>
            <Suspense fallback={loading}><Page {...props} /></Suspense>
            <nav className="pager" aria-label="Previous and next">
              {prev ? <a href={'#' + prev.p}><span className="cap">Previous</span><b>{prev.l}</b></a> : <span />}
              {next ? <a href={'#' + next.p} className="r"><span className="cap">Next</span><b>{next.l}</b></a> : <span />}
            </nav>
            <footer className="foot">Concept work for an interview. Not an official Bentley Motors product.</footer>
          </main>
        </div>
      </div>
    </GlassProvider>
  )
}
