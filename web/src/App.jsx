import React, { useEffect, useState } from 'react'
import { GlassProvider } from './glass/CutGlass.jsx'
import Overview from './pages/Overview.jsx'
import Brand from './pages/Brand.jsx'
import Hmi from './pages/Hmi.jsx'
import { Icons, Logos, Accessibility } from './pages/Rules.jsx'
import Glass from './pages/Glass.jsx'
import InCar from './pages/InCar.jsx'
import AppProto from './pages/AppProto.jsx'

const ROUTES = [
  ['/', 'Overview', Overview], ['/brand', 'Brand', Brand], ['/hmi', 'HMI', Hmi], ['/icons', 'Icons', Icons],
  ['/logos', 'Logos and imagery', Logos], ['/accessibility', 'Accessibility', Accessibility], ['/glass', 'Glass', Glass],
  ['/prototype/in-car', 'In-car prototype', InCar], ['/prototype/app', 'App prototype', AppProto],
]
const read = () => (window.location.hash.replace(/^#/, '') || '/').replace(/\/$/, '') || '/'

export default function App() {
  const [path, setPath] = useState(read())
  const [light, setLight] = useState(true)
  const [reduce, setReduce] = useState(false)
  useEffect(() => {
    const on = () => { setPath(read()); window.scrollTo(0, 0) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  const route = ROUTES.find(r => r[0] === path) || ROUTES[0]
  const Page = route[2]
  useEffect(() => { document.title = route[1] + ', Bentley concept design system' }, [route])
  const theme = light ? 'daylight' : 'bentley'
  return (
    <GlassProvider reduceTransparency={reduce}>
      <div className="shell" data-theme={theme}>
        <nav className="topnav" aria-label="Sections">
          <a href="#/" aria-label="Overview"><img src={light ? './assets/wings-positive.svg' : './assets/wings-negative.svg'} alt="Bentley" width="80" /></a>
          {ROUTES.slice(1).map(([p, label]) => <a key={p} href={'#' + p} className="upper" aria-current={p === path ? 'page' : undefined}>{label}</a>)}
          <span className="sp" />
          <button className="upper" onClick={() => setLight(!light)} aria-pressed={!light}>{light ? 'Dark' : 'Light'}</button>
        </nav>
        <main><Page shellLight={light} reduce={reduce} setReduce={setReduce} /></main>
        <footer className="foot">Concept work for an interview. Not an official Bentley Motors product.</footer>
      </div>
    </GlassProvider>
  )
}
