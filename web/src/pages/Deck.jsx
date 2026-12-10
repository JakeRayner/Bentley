import React, { useEffect, useState } from 'react'
import '../deck.css'
import '../glass/glass.css'
import { Icon } from '../icons.jsx'
import CutGlass from '../glass/CutGlass.jsx'

// Eight slides, 15 minutes. Each slide makes one point, and the point is its headline.
// Images are exports of Figma frames (file BY-26), stored in public/deck.
const img = n => `./deck/s/${n}.jpg`
const Shot = ({ n, cap, cls = '', alt, style }) => <figure className={'shot ' + cls} style={style}><div className="fr"><img src={img(n)} alt={alt || cap || ''} loading="lazy" decoding="async" /></div>{cap && <figcaption>{cap}</figcaption>}</figure>
const Head = ({ s }) => <header className="dk-head"><span className="dk-eyebrow">{s.eyebrow}</span><h1>{s.title}</h1></header>
const Cols = ({ items, n = items.length }) => <div className="ncols" style={{ gridTemplateColumns: `repeat(${n},1fr)` }}>{items.map(([h, p], i) => <div key={h}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3>{p && <p>{p}</p>}</div>)}</div>
const Stat = ({ v, l }) => <div className="stat"><b>{v}</b><span className="lab">{l}</span></div>
const Go = ({ href, children }) => <a className="dbtn" href={href}>{children}<Icon name="arrowRight" size={20} /></a>
const BRAND = [['Bentley Green', '#183319', '#fff'], ['Heritage White', '#DCD8C0', '#040404'], ['White', '#FFFFFF', '#040404'], ['Black', '#040404', '#fff']]

const SLIDES = [
  {
    tone: 'dark', kind: 'cover', section: 'Introduction', eyebrow: 'Senior UX Designer assessment', title: 'One system, three stages', time: '1:00',
    notes: ['The brief: a global system, three screens and one free concept.', 'Three stages: as it is today, the brand design system, where it could go.', 'One hero screen leads each task. The rest is further exploration.', 'I went wider than the brief on purpose, and I will say where I stopped.'],
    render: s => (<>
      <div className="cover-art" aria-hidden="true"><div className="flutes" />
        <div className="c-car"><img src={img('01')} alt="" /></div>
        <div className="c-phone"><img src={img('06')} alt="" /></div>
      </div>
      <div className="cover-txt">
        <span className="dk-eyebrow">{s.eyebrow}</span>
        <div><h1>One system,<br />three stages</h1>
          <ol className="stages">{[['As it is today'], ['Brand design system'], ['Future direction: Glass']].map(([t], i) => <li key={t}><span className="num">{String(i + 1).padStart(2, '0')}</span>{t}</li>)}</ol></div>
        <div className="cover-meta"><span>Jake Rayner</span><span>16 December 2026</span></div>
      </div>
    </>),
  },
  {
    tone: 'light', section: 'Stage one', eyebrow: 'Stage one, as it is today', title: 'Today’s home screen is a launcher', time: '1:30',
    notes: ['I rebuilt production as components, so I was critiquing something I could change.', 'Six drive modes, one colour each, dark and light.', 'Three findings: nothing live on home, service buried in the app, status colours off brand.', 'The cluster reference is a petrol layout and the brief is an electric car.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateRows: 'minmax(0,1fr) auto' }}>
        <Shot n="08" cls="wide dark" cap="Production home, rebuilt from components, in every drive mode, dark and light" />
        <Cols items={[['Nothing live on home', 'A grid of apps. No range, no route, no climate status.'], ['Service is buried in the app', 'One long status list, with service due at the bottom.'], ['Status colours are off brand', 'Lime, red and grey that are not in the palette.']]} />
      </div>
    </>),
  },
  {
    tone: 'light', section: 'Stage two', eyebrow: 'Stage two, the brand design system', title: 'One brand book, one token file, light and dark', time: '2:00',
    notes: ['Four colours with exact codes, the Bentley typeface, Wings always with the wordmark.', 'Every colour is a variable. One master per component.', 'One token file from the Figma variables drives the site and the prototypes. Show the site for 30 seconds.', 'I audited my own first pass against the brand book and fixed the breaches.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateColumns: '1fr 1.05fr', gap: 72 }}>
        <div className="bars">{BRAND.map(([n, c, t]) => <div key={n} style={{ background: c, color: t }}><span className="lab">{n}</span><span>{c}</span></div>)}</div>
        <div style={{ display: 'grid', gap: 36, alignContent: 'space-between' }}>
          <div className="stats"><Stat v="4" l="Brand colours, exact codes" /><Stat v="10" l="Themes from one file" /><Stat v="52" l="Library icons, one weight" /><Stat v="5" l="Breaches found and fixed" /></div>
          <div className="dflow"><span>Figma variables</span><i /><span>tokens.json</span><i /><span>Site and prototypes</span></div>
          <Go href="#/brand/colour">Open the design system</Go>
        </div>
      </div>
    </>),
  },
  {
    tone: 'dark', kind: 'hero', section: 'Task 1', eyebrow: 'Task 1, in-car home', title: 'A live home, with climate status', time: '2:30',
    notes: ['Range, cabin, next destination and route are live above the crease. Toggles sit below it.', 'Climate is status only, because the controls are physical.', 'Demo: change the drive mode. Colour changes, structure does not. Then light and dark.', 'Shared Volkswagen Group apps sit in the same frame and take the tokens.'],
    render: s => (
      <div className="split">
        <div className="hero-shot"><div className="glow" /><Shot n="01" cls="dark" /></div>
        <div className="side">
          <Head s={s} />
          <ul className="rows">{['Live above the crease, touch below it', 'Climate is status only: the controls are physical', 'Customers customise content, never brand'].map(t => <li key={t}>{t}</li>)}</ul>
          <div className="thumbs"><Shot n="10" cls="dark" cap="Comfort: colour changes, structure does not" /><Shot n="02" cap="Brand-flat alternative" /></div>
          <Go href="#/prototype/in-car">Run the in-car demo</Go>
        </div>
      </div>
    ),
  },
  {
    tone: 'light', section: 'Task 1', eyebrow: 'Task 1, app and web', title: 'The same system on phone and web', time: '1:45',
    notes: ['App landing: greeting, the car, lock state, range and cabin in one view.', 'It follows iOS conventions and is still clearly Bentley.', 'Web: photography, the range story and the specification from the same components.', 'The link between them: plan on the phone, send to the car.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateColumns: 'auto auto minmax(0,1.2fr) 1fr', gap: 44, alignItems: 'start' }}>
        <Shot n="03" cls="ph" cap="App, light" /><Shot n="06" cls="ph" cap="App, dark" /><Shot n="04" cls="browser" cap="Web: Torcal range" />
        <div style={{ display: 'grid', gap: 28, alignContent: 'start' }}>
          <ul className="rows">{['Platform conventions kept: tab bar, sheets, system type sizes', 'The same colours, type and icons as the car', 'Photography leads on the web, with the specification beside the story'].map(t => <li key={t}>{t}</li>)}</ul>
          <Go href="#/prototype/web">Open the web page</Go>
        </div>
      </div>
    </>),
  },
  {
    tone: 'dark', kind: 'glass', section: 'Task 2', eyebrow: 'Stage three, Task 2', title: 'Cut, not frosted', time: '2:30',
    notes: ['Everyone has frosted glass now. Bentley already has a better material: hand-cut crystal.', 'Sharp facets, bright cut lines and refraction, with no blur. Real photographs, no generated imagery.', 'Text always sits on a solid plate, so contrast holds.', 'Demo: set the mode from the app before getting in.'],
    render: s => (
      <div className="split g" data-theme="bentley">
        <div className="side">
          <span className="dk-eyebrow">{s.eyebrow}</span>
          <h1 className="xl">Cut,<br />not frosted</h1>
          <p className="big">Frosted glass blurs what is behind it. Cut crystal throws light.</p>
          <ul className="rows">{['Facets and cut lines, no blur', 'Text on a solid plate, AA contrast', 'Solid fallbacks for reduced motion and transparency'].map(t => <li key={t}>{t}</li>)}</ul>
          <Go href="#/prototype/app">Run the app demo</Go>
        </div>
        <div className="glass-col">
          <CutGlass edge={14} seed={4} cols={14} rows={7} style={{ minHeight: 0 }}><div className="gl-in"><span className="lab">The material, live</span><span className="gl-v">312 mi</span><span className="small">Drawn stand-in until the photographs are in</span></div></CutGlass>
          <div className="slot"><span>Crystal photographs go here<br /><span className="small">Real cut crystal, photographed for this project</span></span></div>
        </div>
        <Shot n="05" cls="ph" cap="Concept base" />
      </div>
    ),
  },
  {
    tone: 'light', section: 'Workflow', eyebrow: 'Workflow and sign-off', title: 'Who signs off what', time: '2:00',
    notes: ['Four layers, four change routes. The brand layer changes least and needs the most senior sign-off.', 'Four gates for a programme, ending in the vehicle.', 'Shared Volkswagen Group apps: we supply tokens and a frame, they keep their flows.', 'Customisation: content yes, brand no. Risks are distraction, inconsistency, dilution, QA load and multiple drivers.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateColumns: '1fr 1.15fr', gap: 80 }}>
        <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
          <span className="lab">Four layers, and who can change each</span>
          <div className="layers">{[['Brand', 'Brand Communications approval only'], ['Semantic', 'UX/UI Forum'], ['Platform', 'Platform lead, with core team review'], ['Component', 'Contribution model, open to every team']].map(([a, b]) => <div className="layer" key={a}><strong>{a}</strong><span>{b}</span></div>)}</div>
        </div>
        <div style={{ display: 'grid', gap: 36, alignContent: 'space-between' }}>
          <div style={{ display: 'grid', gap: 18 }}><span className="lab">Four gates for a programme</span>
            <Cols items={[['Direction', 'Head of Design'], ['Foundations', 'UX/UI Forum, with Volkswagen Group alignment'], ['Components and screens', 'Tested, then product owner and engineering'], ['Vehicle validation', 'Distraction and legibility on the real display']]} /></div>
          <p className="big">Customers customise content, never brand.</p>
        </div>
      </div>
    </>),
  },
  {
    tone: 'dark', section: 'Critical analysis', eyebrow: 'Critical analysis', title: 'What works, what does not, what is next', time: '1:45',
    notes: ['Be direct about the limits. They are the next steps.', 'AI: assets, batch work, automation and pace. The direction, the cuts and every correction were mine.', 'One example of each: an automated contrast check across ten themes, and a place I overrode it.', 'Close on the role: this is how I would run the system with your teams.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateRows: 'auto 1fr', gap: 48 }}>
        <div className="ncols" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
          {[['What works', ['One source of truth, from Figma to code', 'Drive modes re-theme without changing structure', 'Light and dark across every component']], ['What does not, yet', ['Two drive modes have no light theme', 'Brand controls need proper in-car sizes', 'Nothing has been tested in a vehicle']], ['What is next', ['Validate in a driving simulator', 'Motion principles across every platform', 'An accessibility audit with real customers']]].map(([h, items], i) => (
            <div key={h}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><ul className="rows sm">{items.map(t => <li key={t}>{t}</li>)}</ul></div>
          ))}
        </div>
        <p className="big end">AI was used for assets, batch work, automation and pace. Not for ideas.</p>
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
    const calc = () => setScale(Math.min(window.innerWidth / 1600, window.innerHeight / 900))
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
      <div className="dk-stage" style={{ transform: `scale(${scale})`, marginLeft: -800 * scale, marginTop: -450 * scale }}>
        {SLIDES.map((x, n) => (
          <section key={n} className={'dk-slide ' + x.tone + (x.kind ? ' k-' + x.kind : '') + (n === i ? ' on' : '')} aria-hidden={n !== i} aria-label={`Slide ${n + 1} of ${SLIDES.length}: ${x.title}`}>
            <div className="dk-in">{Math.abs(n - i) <= 1 ? x.render(x) : <PrintOnly>{x.render(x)}</PrintOnly>}</div>
            <div className="dk-foot"><img src={x.tone === 'dark' ? './assets/wings-negative.svg' : './assets/wings-positive.svg'} alt="Bentley" /><span className="sp" /><span className="lab">{x.section}</span><span className="lab pg"><b>{String(n + 1).padStart(2, '0')}</b> / {String(SLIDES.length).padStart(2, '0')}</span></div>
          </section>
        ))}
      </div>
      <div className="dk-prog" aria-hidden="true"><i style={{ width: ((i + 1) / SLIDES.length * 100) + '%' }} /></div>
      {notes && (
        <aside className="dk-notes" aria-label="Speaker notes">
          <div className="lab"><span>Notes, slide {i + 1}</span><span>{s.time}</span></div>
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
