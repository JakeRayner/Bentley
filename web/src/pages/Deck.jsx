import React, { useEffect, useState } from 'react'
import '../deck.css'
import '../glass/glass.css'
import { Icon } from '../icons.jsx'
import CutGlass from '../glass/CutGlass.jsx'
import { checks } from '../directions.js'

// Eight slides, 15 minutes, 1920 x 1080. Each slide makes one point, and the point is its headline.
// Layout follows the owner's Figma slides (file BY-26, page Presentation deck, section 449:3).
// Images are exports of the Figma frames on those slides, stored in public/deck/f.
const f = n => `./deck/f/${n}.jpg`
const Img = ({ n, w, h, alt = '', cls = 'sh', style }) => <img className={'im ' + cls} src={f(n)} alt={alt} width={w} height={h} style={{ width: w, height: h, ...style }} decoding="async" />
const Go = ({ href, children, style }) => <a className="dbtn" href={href} style={style}>{children}<Icon name="arrowRight" size={20} /></a>
const Cap = ({ b, t, style }) => <div className="cap" style={style}><b>{b}</b>{t && <span>{t}</span>}</div>
const Ph = ({ title, sub, style }) => <div className="ph" style={style}><b>{title}</b>{sub && <span>{sub}</span>}</div>
const Verdict = ({ o }) => { const d = checks(o, false)[1].outdoors, l = checks(o, true)[1].outdoors; const ok = d >= 4.5 && l >= 4.5; return <span className={'vd ' + (ok ? 'ok' : 'no')}>Outdoors: {d.toFixed(1)} dark, {l.toFixed(1)} light. {ok ? 'Passes AA' : 'Fails AA'}</span> }

const SLIDES = [
  {
    tone: 'dark', kind: 'cover', section: 'Introduction', title: 'Closing the gap', time: '0:30',
    notes: ['Say the opening line. It is the whole talk.', 'Three beats: the gap today, one system, where it goes next.', 'Product and brand should shape each other. The interface is where most owners meet the brand.'],
    render: () => (<>
      <img className="bg" src={f('cover-art')} alt="" aria-hidden="true" />
      <span className="ey top">Senior UX Designer assessment</span>
      <h1>Closing the gap</h1>
      <p className="open">“When I was here in 2019, the playbook and the in-car UI were always pulling in different directions. This is how I’d close that gap.”</p>
      <ol className="beats">{['The gap today', 'One system, four materials', 'Where it goes next'].map((t, i) => <li key={t}><span>{i + 1}</span>{t}</li>)}</ol>
      <div className="meta ey"><span>Jake Rayner</span><span>16 December 2026</span></div>
      <Img n="cover-car" w={732} h={699} cls="car sh ol" alt="In-car home on dark glass" />
      <Img n="cover-phone" w={240} h={522} cls="phone sh" alt="App landing, dark" />
    </>),
  },
  {
    tone: 'light', section: 'The ask', title: 'The ask, and how I approached it', time: '1:30',
    notes: ['Task 1: a global system from the brand book, plus three screens.', 'Task 2: one app concept, unconstrained.', 'Also asked: sign-off across teams, critique, AI use, what I would improve.', 'The process is the real one, compressed. Never one version straight out.', 'In reality every step happens with the brand team and owners.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s2-tasks">
        <div className="rc"><h3>Task 1</h3><ul><li>A design system from the brand book</li><li>In-car home, app landing, web page</li></ul></div>
        <div className="rc"><h3>Task 2</h3><ul><li>One app concept, unconstrained</li></ul></div>
        <div className="rc"><h3>Also</h3><ul><li>Workflow and sign-off</li><li>Critical analysis and AI use</li><li>What I’d improve</li></ul></div>
      </div>
      <div className="s2-proc">
        <span />
        {['Discover', 'Explore', 'Test', 'Review', 'Refine'].map((t, i) => <span key={t} className={'st' + (i === 4 ? ' last' : '')}><span className="ey">{String(i + 1).padStart(2, '0')}</span>{t}</span>)}
        <span className="rl ey">Here</span>
        {['Brand book and benchmarks', 'Four materials, three app directions', 'Contrast calculated for outdoors', 'My own critique, breaches fixed', 'The app crystal tuned for daylight'].map(t => <span key={t} className="cl">{t}</span>)}
        <span className="rl ey">In reality</span>
        {['Plus research with owners', 'With the brand team', 'With owners, in a simulator', 'Brand, HMI, engineering', 'Until sign-off'].map(t => <span key={t} className="cl re">{t}</span>)}
      </div>
    </>),
  },
  {
    tone: 'light', kind: 's3', section: 'The gap today', title: 'Two visual languages that do not talk to each other', time: '1:30',
    notes: ['Web follows the brand book. The app follows it loosely, with no dark mode.', 'The brand book is built for light. The car has to be dark: glare, night driving, the industry standard.', 'The car speaks glass, not the brand book.', 'A straight dark version of a light brand goes flat. That is not where the industry or the Torcal is heading.', 'These are my rebuilds of the live site, the app and the production display.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Img n="today-web" w={739} h={560} style={{ left: 120, top: 264 }} alt="Website today" />
      <Img n="today-app" w={258} h={560} style={{ left: 907, top: 264 }} alt="App today" />
      <Img n="today-car" w={587} h={560} style={{ left: 1213, top: 264 }} cls="sh" alt="In-car display today" />
      <span className="tag" style={{ left: 144, top: 326 }}>Light, flat and square</span>
      <span className="tag" style={{ left: 921, top: 288 }}>No dark mode</span>
      <span className="tag inv" style={{ left: 1237, top: 690 }}>Dark glass, no Bentley Green</span>
      <Cap b="Web" t="Follows the brand book" style={{ left: 120, top: 852 }} />
      <Cap b="App" t="Follows it loosely" style={{ left: 907, top: 852 }} />
      <Cap b="In-car" t="A different language" style={{ left: 1213, top: 852 }} />
    </>),
  },
  {
    tone: 'dark', section: 'One system, four materials', title: 'One system, four materials', time: '2:00',
    notes: ['One system underneath: tokens, type, icons, grid, component behaviour.', 'The material is a switchable layer on top. Components never change structure.', 'Today: flat paper for web and app, black and glass for the car.', 'Dark is white text with Bentley Green as the accent, never a plain inversion. The car only ships dark.', 'My own first pass broke the brand book in places. I found them and fixed them.', 'Live, 45 s: the design system site, toggle light and dark, then the material.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s4-grid"><img src={f('slide3')} alt="Light and dark, current and next: flat, glass, embossed, crystal" /></div>
      <div className="s4-dim" aria-hidden="true" />
      <div className="s4-now"><span className="t28" style={{ fontWeight: 400 }}>One system underneath</span><ul className="t24" style={{ display: 'grid', gap: 6 }}>{['Tokens', 'Type', 'Icons', 'Grid', 'Component behaviour'].map(t => <li key={t}>{t}</li>)}</ul></div>
      <Go href="#/foundations/materials" style={{ left: 120, top: 852 }}>Open the design system</Go>
    </>),
  },
  {
    tone: 'dark', section: 'Task 1, the screens', title: 'Task 1: car, app and web from one system', time: '3:00',
    notes: ['In-car home: climate status, range, destination and Curation mood. Nothing across the crease.', 'Climate is status only: the controls are physical.', 'Customisation: content yes (widgets, order). Brand no (colour, type), apart from Curation moods.', 'App landing and web page come from the same tokens and components.', 'VW Group shared apps sit inside our tokens and frame. Not restyled.', 'Demo, 1:15: S for the mode switch, M to change mode. Colour changes, structure does not. L for light.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s5-row">
        <figure><Img n="home-bentley" w={482} h={460} cls="sh ol" alt="In-car home" /><Cap b="In-car home" t="Climate, range, route, mood" /></figure>
        <figure><Img n="app-light" w={212} h={460} alt="App landing" /><Cap b="App" t="Light, with a dark mode" /></figure>
        <figure><Img n="web" w={773} h={460} alt="Web page, the Torcal range" /><Cap b="Web" t="Photography leads" /></figure>
      </div>
      <div className="s5-foot">
        <div className="rc"><span><b style={{ fontWeight: 400 }}>Customise content, not brand</b>, apart from Curation moods</span></div>
        <div className="rc"><span><b style={{ fontWeight: 400 }}>VW Group apps</b> wrapped in our tokens, not restyled</span></div>
        <Go href="./?demo=1#/prototype/in-car">Run the in-car demo</Go>
      </div>
    </>),
  },
  {
    tone: 'dark', section: 'Task 2, where it goes next', title: 'Three ways to bring the car’s material to the app', time: '2:30',
    notes: ['Cut Light: light and refraction from real cut crystal. A prism spectrum on edges and moments only. The drive mode colour leads.', '1, Liquid Glass: generic, and iOS only. Android stays flat, so Android owners get a different Bentley.', '2, the car’s crystal copied: muddy and low contrast on a phone in daylight.', '3, the pick: the same crystal source, finer facets, AA outdoors, identical on iOS and Android.', 'Say the key line. Contrast is calculated, not yet measured on devices.', 'Demo, 1:15: press 1, 2, 3, then L.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[[1, 'Liquid Glass'], [2, 'Car glass, copied'], [3, 'Bentley crystal']].map(([o, name], i) => (
        <React.Fragment key={o}>
          <div className={'s6-panel' + (o === 3 ? ' pick' : '')} style={{ left: 120 + i * 576 }}><img src={f('opt' + o)} alt={`Option ${o}, ${name}`} /></div>
          <div className="s6-cap" style={{ left: 120 + i * 576 }}><Cap b={`Option ${o}`} t={name} /><Verdict o={o} /></div>
        </React.Fragment>
      ))}
      <div className="s6-key"><p>A Bentley-owned material works the same on iOS and Android. Platform glass does not.</p><Go href="./?opt=3#/prototype/app">Run the app demo</Go></div>
    </>),
  },
  {
    tone: 'dark', section: 'Task 2, where it goes next', title: 'Cut, not frosted', time: '1:30',
    notes: ['Everyone has frosted glass. Bentley already has hand-cut crystal.', 'Surfaces shot in a capture room and a darkroom, then recreated as UI materials.', 'The Torcal screens were made by filming light through Cumbria Crystal. Same idea, carried into the app.', 'Text sits on a solid plate, so it holds AA.', 'Land the thesis: this is the brand book learning from the car.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <ul className="s7-lines">{['Bentley already has hand-cut crystal', 'Text sits on a solid plate', 'The brand book learning from the car'].map(t => <li key={t}>{t}</li>)}</ul>
      <div className="s7-tie"><span className="t24" style={{ fontWeight: 400 }}>The Torcal tie</span><span className="t24">Its screens were made by filming light through Cumbria Crystal</span></div>
      <img className="im s7-hero" src={f('crystal')} alt="Cut crystal, Bentley drive mode" style={{ objectPosition: '50% 20%' }} />
      <div className="s7-flow">
        <figure><Ph title="Capture room photo" sub="My own crystal, to come" style={{ height: 150 }} /><figcaption><b>Capture room</b></figcaption></figure>
        <figure><Ph title="Darkroom photo" sub="My own crystal, to come" style={{ height: 150 }} /><figcaption><b>Darkroom</b></figcaption></figure>
        <figure><div className="box cg" data-theme="bentley"><CutGlass edge={8} seed={4} cols={22} rows={7} className="cg-fine"><span className="s7-gv"><span>Range</span><b>312 mi</b></span></CutGlass></div><figcaption><b>UI material</b></figcaption></figure>
      </div>
    </>),
  },
  {
    tone: 'light', section: 'How it ships', title: 'How it ships, and what I would improve', time: '2:30',
    notes: ['Sign-off: Brand Communications for the brand layer, the UX/UI Forum then vehicle validation for the car, the platform lead for engineering, VW Group for shared apps.', 'Customisation risks: distraction, inconsistency, dilution. Content yes, brand no.', 'Accessibility: AA on every glass surface, text on a solid plate, a solid fallback for reduced transparency.', 'AI: assets, batch work and pace. Not ideation.', 'With more time: a driving simulator, contrast measured on devices outdoors, light themes for the last two drive modes.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s8-cols">
        {[['Sign-off', ['Brand Communications', 'The UX/UI Forum', 'The platform lead', 'VW Group']], ['Customisation', ['Content yes', 'Brand no', 'Risk: distraction, inconsistency, dilution']], ['Accessibility', ['AA on glass', 'Text on a solid plate']], ['AI', ['Assets, batch work, pace', 'Not ideation']], ['With more time', ['A driving simulator', 'Contrast measured outdoors', 'Two more light themes']]].map(([h, items]) => (
          <div key={h} className="rc"><h3>{h}</h3><ul>{items.map(t => <li key={t}>{t}</li>)}</ul></div>
        ))}
      </div>
    </>),
  },
]

// Deep link: add ?slide=3 before the hash, for example ./?slide=3#/deck (a #/deck/3 address is read too, if the shell routes it).
const fromHash = () => { const m = window.location.search.match(/[?&]slide=(\d+)/) || window.location.hash.match(/deck\/(\d+)/); const n = m ? parseInt(m[1], 10) : 1; return Math.min(SLIDES.length, Math.max(1, n || 1)) - 1 }

export default function Deck() {
  const [i, setI] = useState(fromHash), [notes, setNotes] = useState(false), [scale, setScale] = useState(1)
  const go = n => setI(Math.min(SLIDES.length - 1, Math.max(0, n)))
  useEffect(() => {
    const calc = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080))
    calc(); window.addEventListener('resize', calc); return () => window.removeEventListener('resize', calc)
  }, [])
  useEffect(() => {
    const key = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { if (e.target.closest && e.target.closest('a,button')) return; e.preventDefault(); setI(v => Math.min(SLIDES.length - 1, v + 1)) }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); setI(v => Math.max(0, v - 1)) }
      else if (e.key === 'n' || e.key === 'N') setNotes(v => !v)
      else if (e.key === 'Home') setI(0)
      else if (e.key === 'End') setI(SLIDES.length - 1)
    }
    const hash = () => { if (/deck/.test(window.location.hash)) setI(fromHash()) }
    window.addEventListener('keydown', key); window.addEventListener('hashchange', hash)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('hashchange', hash) }
  }, [])
  // keep the address in step without firing a route change, so a refresh or a shared link lands on the same slide
  useEffect(() => { try { window.history.replaceState(null, '', window.location.pathname + '?slide=' + (i + 1) + '#/deck') } catch (e) { /* ignore */ } document.title = `${i + 1}. ${SLIDES[i].title}` }, [i])
  useEffect(() => () => { try { window.history.replaceState(null, '', window.location.pathname + window.location.hash) } catch (e) { /* ignore */ } }, [])
  const click = e => { if (e.target.closest('a,button,.dk-notes,.dk-ui')) return; const r = e.currentTarget.getBoundingClientRect(); go(i + (e.clientX - r.left < r.width * 0.25 ? -1 : 1)) }
  const s = SLIDES[i]
  return (
    <div className="dk" onClick={click} role="group" aria-roledescription="presentation" aria-label="Presentation, eight slides">
      <div className="dk-stage" style={{ transform: `scale(${scale})`, marginLeft: -960 * scale, marginTop: -540 * scale }}>
        {SLIDES.map((x, n) => (
          <section key={n} className={'dk-slide ' + x.tone + (x.kind ? ' k-' + x.kind : '') + (n === i ? ' on' : '')} aria-hidden={n !== i} aria-label={`Slide ${n + 1} of ${SLIDES.length}: ${x.title}`}>
            <div className={'dk-in ' + (x.kind || '')}>{Math.abs(n - i) <= 1 ? x.render(x) : <PrintOnly>{x.render(x)}</PrintOnly>}</div>
            <div className="dk-foot"><img src={x.tone === 'dark' ? './assets/wings-negative.svg' : './assets/wings-positive.svg'} alt="Bentley" /><span className="sp" /><span className="ey">{x.section}</span><span className="ey">{String(n + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}</span></div>
          </section>
        ))}
      </div>
      <div className="dk-prog" aria-hidden="true"><i style={{ width: ((i + 1) / SLIDES.length * 100) + '%' }} /></div>
      {notes && (
        <aside className="dk-notes" aria-label="Speaker notes">
          <div className="ey"><span>Notes, slide {i + 1}</span><span>{s.time}</span></div>
          <ul>{s.notes.map(t => <li key={t}>{t}</li>)}</ul>
        </aside>
      )}
      <div className="dk-ui">
        <a href="#/">Exit</a>
        <button onClick={() => setNotes(!notes)} aria-pressed={notes}>Notes</button>
        <button onClick={() => window.print()}>PDF</button>
        <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide"><Icon name="back" size={16} /></button>
        <span aria-live="polite">{String(i + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}</span>
        <button onClick={() => go(i + 1)} disabled={i === SLIDES.length - 1} aria-label="Next slide"><Icon name="chevron" size={16} /></button>
      </div>
    </div>
  )
}

// Slides far from the current one only mount their content when printing, so the first load stays light.
function PrintOnly({ children }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const a = () => setOn(true), b = () => setOn(false)
    window.addEventListener('beforeprint', a); window.addEventListener('afterprint', b)
    return () => { window.removeEventListener('beforeprint', a); window.removeEventListener('afterprint', b) }
  }, [])
  return on ? children : null
}
