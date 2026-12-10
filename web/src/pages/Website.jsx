import React, { useEffect, useRef, useState } from 'react'
import '../proto.css'
import { Icon, PlusMinus } from '../icons.jsx'

// Task 1 web page: the Torcal range. Wording and photographs come from the Figma design (Brand design system, Web A, Torcal range).
const NAV_L = ['Models', 'Culture', 'Collaborations', 'Your Bentley', 'About']
const SECTIONS = [['range', 'Torcal Range'], ['torcal-s', 'Torcal S'], ['torcal', 'Torcal'], ['accessories', 'Accessories'], ['ownership', 'Ownership']]
// The six headings are from the design. The answers are short placeholders written for the prototype.
const OWN = [
  ['Connected at all times', 'See where your Torcal is, how much charge it has and whether it is locked, wherever you are.'],
  ['Charging made easy', 'Start, stop and schedule charging from your phone, and set the charge limit you want.'],
  ['Parking made easy', 'Let the car measure the space and steer itself in while you watch.'],
  ['A car that knows the way to your garage', 'Teach it the manoeuvre once and it repeats it each time you come home.'],
  ['Reverse out of any tight spot', 'The car retraces the last stretch it drove, in reverse.'],
  ['Remote control for your car', 'Move the car in or out of a narrow space while standing beside it.'],
]
const FOOT = {
  Models: ['Torcal', 'Bentayga', 'Flying Spur', 'Supersports', 'Continental GT', 'Mulliner', 'Pre-Owned'],
  'Your Bentley': ['Services', 'Technology', 'Accessories', 'Connected Car Support'],
  'Culture and Lifestyle': ['Latest Articles', 'Collaborations'],
  About: ['News', 'History and Heritage', 'People and Expertise', 'Factory Tours'],
  Corporate: ['Corporate Strategy', 'Sustainability', 'Governance and Risk'],
}

export default function Website() {
  const [current, setCurrent] = useState('range'), [open, setOpen] = useState(-1), [menu, setMenu] = useState(false), [said, setSaid] = useState('')
  const root = useRef(null)
  const go = id => { const el = root.current && root.current.querySelector('#w-' + id); if (el) el.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); setMenu(false) }
  // every link that would leave the page says where it would go, so there are no dead clicks
  const say = label => { setSaid(label); setMenu(false) }
  useEffect(() => { if (!said) return; const t = setTimeout(() => setSaid(''), 2600); return () => clearTimeout(t) }, [said])
  useEffect(() => {
    const els = SECTIONS.map(([id]) => root.current.querySelector('#w-' + id)).filter(Boolean)
    const io = new IntersectionObserver(es => { const v = es.filter(e => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0]; if (v) setCurrent(v.target.id.slice(2)) }, { rootMargin: '-80px 0px -55% 0px' })
    els.forEach(e => io.observe(e)); return () => io.disconnect()
  }, [])
  const Logo = () => <img className="logo" src="./assets/wings-positive.svg" alt="Bentley" width="71" height="40" />
  return (
    <div className="px pxw" data-theme="daylight" ref={root}>
      <header className="top">
        <button className="wmenu" aria-label="Menu" aria-expanded={menu} onClick={() => setMenu(!menu)}><Icon name={menu ? 'close' : 'menu'} /></button>
        <nav aria-label="Main">{NAV_L.map(n => <button key={n} className="lnk" onClick={() => say(n)}>{n}</button>)}</nav>
        <span className="mid"><Logo /></span>
        <nav className="r" aria-label="Actions"><button className="wbtn" onClick={() => say('Request test drive')}>Request test drive</button><button className="lnk" onClick={() => go('create')}>Configurator</button><button className="lnk" onClick={() => say('Locate dealer')}>Locate dealer</button></nav>
        <span className="wmenu" aria-hidden="true" />
        {menu && <div className="drawer">{[...NAV_L, 'Request test drive', 'Locate dealer'].map(n => <button key={n} className="lnk" onClick={() => say(n)}>{n}</button>)}<button className="lnk" onClick={() => go('create')}>Configurator</button></div>}
        {said && <div className="said" role="status">{said} is outside this prototype. This page is the Torcal range.</div>}
      </header>

      <section className="hero">
        <img src="./img/web-hero.jpg" alt="The Torcal in green, driving on a hillside road" width="1440" height="444" fetchpriority="high" />
        <div className="txt"><h1>Torcal Range</h1><p>A new world of automotive craft</p><button className="wbtn onimg" onClick={() => go('range')}>Discover</button></div>
      </section>

      <section className="intro">
        <span className="eyebrow">Torcal</span>
        <h2>The first all-new Bentley in a decade</h2>
        <p>The new Torcal brings a groundbreaking vision to the electric age, with a progressive design and a cabin shaped around the people inside it.</p>
      </section>

      <nav className="sub" aria-label="On this page">{SECTIONS.map(([id, label]) => <button key={id} aria-current={current === id} onClick={() => go(id)}>{label}</button>)}</nav>

      <section className="intro" id="w-range" style={{ scrollMarginTop: 72 }}>
        <span className="eyebrow">Torcal Range</span>
        <h2>A choice of two groundbreaking models</h2>
        <p>Together, the Torcal and the performance-led Torcal S mark the beginning of a new era, not just in performance, but in craftsmanship and the art of the possible.</p>
        <div className="ctas"><button className="wbtn solid" onClick={() => say('Enquire to buy')}>Enquire to buy</button><button className="wbtn" onClick={() => go('create')}>Create your own</button></div>
      </section>

      <section className="split" id="w-torcal-s">
        <div className="wcopy">
          <span className="eyebrow">Power and attitude in equal measure</span>
          <h2>Torcal S</h2>
          <p>Delivering 876 bhp and 1,350 Nm of torque, the Torcal S is the most powerful production Bentley ever built.</p>
          <table className="spec"><caption className="eyebrow">Specification</caption><tbody><tr><th scope="row">Power</th><td>876 bhp</td></tr><tr><th scope="row">Torque</th><td>1,350 Nm</td></tr></tbody></table>
          <button className="wbtn" onClick={() => say('Torcal S')}>Explore</button>
        </div>
        <div className="pic"><img src="./img/web-torcal-s.jpg" alt="Torcal S in silver, front three-quarter view" loading="lazy" width="840" height="700" /></div>
      </section>

      <section className="split flip" id="w-torcal">
        <div className="pic"><img src="./img/web-torcal.jpg" alt="Torcal in silver, front view" loading="lazy" width="840" height="700" /></div>
        <div className="wcopy">
          <span className="eyebrow">A new standard for the performance SUV</span>
          <h2>Torcal</h2>
          <p>The Torcal offers the perfect balance of exhilarating electric performance and progressive design.</p>
          <button className="wbtn" onClick={() => say('Torcal')}>Explore</button>
        </div>
      </section>

      <section className="split" id="w-accessories">
        <div className="wcopy">
          <span className="eyebrow">Accessories</span>
          <h2>Accessories and aftersales service</h2>
          <p>Genuine Bentley accessories to personalise and protect your Torcal, from carbon fibre styling to tailored covers.</p>
          <button className="wbtn" onClick={() => say('Locate a dealer')}>Locate a dealer</button>
        </div>
        <div className="pic"><img src="./img/web-accessories.jpg" alt="Close view of black leather grain" loading="lazy" width="700" height="700" /></div>
      </section>

      <section className="split flip" id="w-ownership">
        <div className="pic"><img src="./img/web-ownership.jpg" alt="The Torcal seen from above" loading="lazy" width="840" height="700" /></div>
        <div className="wcopy">
          <span className="eyebrow">Ownership</span>
          <h2>A digital ownership experience</h2>
          <p>Every Torcal is connected. Charge, park and control your car from your phone.</p>
          <button className="wbtn" onClick={() => say('Enquire to buy')}>Enquire to buy</button>
        </div>
      </section>
      <div className="acc">{OWN.map(([q, a], i) => (
        <div key={q}>
          <button aria-expanded={open === i} aria-controls={'w-a' + i} onClick={() => setOpen(open === i ? -1 : i)}><span>{q}</span><PlusMinus open={open === i} /></button>
          <div className={'ans' + (open === i ? ' open' : '')} id={'w-a' + i} role="region" aria-hidden={open !== i}><div><p>{a}</p></div></div>
        </div>
      ))}</div>

      <section className="band" id="w-create">
        <span className="eyebrow">Torcal</span>
        <h2>Create your Torcal</h2>
        <p>Choose your paint, wheels and interior, then save your commissioning code.</p>
        <button className="wbtn onimg" onClick={() => say('Create your own')}>Create your own</button>
      </section>

      <footer>
        <div className="row1"><button className="lnk" onClick={() => say('Newsletter')}>Newsletter</button><button className="lnk" onClick={() => go('create')}>Configurator</button><Logo /><button className="lnk" onClick={() => say('Locate dealer')}>Locate dealer</button><button className="lnk" onClick={() => say('Download brochure')}>Download brochure</button></div>
        <div className="cols">{Object.entries(FOOT).map(([h, items]) => <div key={h}><h3>{h}</h3><ul>{items.map(x => <li key={x}>{x}</li>)}</ul></div>)}</div>
        <p className="legal">Concept work for an interview. Not an official Bentley Motors website.</p>
      </footer>
    </div>
  )
}
