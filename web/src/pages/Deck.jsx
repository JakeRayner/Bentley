import React, { useEffect, useState } from 'react'
import '../deck.css'
import '../glass/glass.css'
import { Icon } from '../icons.jsx'
import CutGlass from '../glass/CutGlass.jsx'

// Eight slides, 15 minutes. Each slide makes one point, and the point is its headline.
// Images are exports of Figma frames (file BY-26), stored in public/deck.
const img = n => `./deck/s/${n}.jpg`
const Fig = ({ n, cap, cls = '', alt }) => <figure className={cls}><img src={img(n)} alt={alt || cap} loading="lazy" decoding="async" />{cap && <figcaption>{cap}</figcaption>}</figure>
const Ticks = ({ items }) => <ul className="tick">{items.map(t => <li key={t}><Icon name="check" size={20} /><span>{t}</span></li>)}</ul>
const BRAND = [['Bentley Green', '#183319'], ['Heritage White', '#DCD8C0'], ['White', '#FFFFFF'], ['Black', '#040404']]

const SLIDES = [
  {
    eyebrow: 'Senior UX Designer assessment', title: 'One system, three stages', time: '1:00',
    notes: ['The brief: a global system, three screens and one free concept.', 'Three stages: as it is today, the brand design system, where it could go.', 'One hero screen leads each task. The rest is further exploration.', 'I went wider than the brief on purpose, and I will say where I stopped.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '1fr 1.25fr' }}>
        <div style={{ display: 'grid', gap: 22, alignContent: 'start' }}>
          {[['Stage one', 'As it is today', 'The production HMI, site, app and configurator, rebuilt as a working system.'], ['Stage two', 'Brand design system', 'Built strictly on the brand book, in light and dark. Task 1.'], ['Stage three', 'Future direction: Glass', 'Cut, not frosted. Task 2.']].map(([k, h, p]) => (
            <div className="rule" key={k}><span className="lab">{k}</span><p style={{ fontSize: 30 }}>{h}</p><p className="small">{p}</p></div>
          ))}
        </div>
        <div className="cols" style={{ gridTemplateColumns: '1.5fr .62fr 1fr .62fr', alignItems: 'start' }}>
          <Fig n="01" cap="In-car home" /><Fig n="03" cap="App landing" /><Fig n="04" cap="Web page" cls="crop" /><Fig n="05" cap="Task 2 concept" />
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Stage one, as it is today', title: 'Today’s home screen is a launcher', time: '1:30',
    notes: ['I rebuilt production as components, so I was critiquing something I could change.', 'Six drive modes, one colour each, dark and light.', 'Three findings: nothing live on home, service buried in the app, status colours off brand.', 'The cluster reference is a petrol layout and the brief is an electric car.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '1.9fr 1fr' }}>
        <div className="cols" style={{ gridTemplateRows: '1fr 1fr' }}>
          <Fig n="08" cap="Home, rebuilt from components, in every drive mode, dark and light" /><Fig n="07" cap="Mode switch in every drive mode" />
        </div>
        <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
          <span className="lab">What the audit found</span>
          {[['Nothing live on home', 'A grid of apps. No range, no route, no climate status.'], ['Service is buried in the app', 'One long status list, with service due at the bottom.'], ['Status colours are off brand', 'Lime, red and grey that are not in the palette.']].map(([h, p]) => <div className="rule" key={h}><p>{h}</p><p className="small">{p}</p></div>)}
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Stage two, the brand design system', title: 'One brand book, one token file, light and dark', time: '2:00',
    notes: ['Four colours with exact codes, the Bentley typeface, Wings always with the wordmark.', 'Every colour is a variable. One master per component.', 'One token file from the Figma variables drives the site and the prototypes. Show the site for 30 seconds.', 'I audited my own first pass against the brand book and fixed the breaches.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '1.15fr 1fr' }}>
        <div style={{ display: 'grid', gap: 28, alignContent: 'start' }}>
          <div className="cols" style={{ gridTemplateColumns: 'repeat(4,1fr)', gap: 14 }}>{BRAND.map(([n, c]) => <div className="sw" key={n}><i style={{ background: c }} /><span style={{ fontWeight: 400 }}>{n}</span><span>{c}</span></div>)}</div>
          <div><span className="lab">One source</span><div className="dflow" style={{ marginTop: 12 }}><span>Figma variables</span><b>to</b><span>tokens.json</span><b>to</b><span>Design system site</span><span>Prototypes</span></div></div>
          <p className="small">The digital palette in the brand book sits behind a login, so the extended ramps are a proposal and are labelled as one.</p>
          <a className="dbtn" href="#/brand/colour">Open the design system<Icon name="arrowRight" size={20} /></a>
        </div>
        <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
          <span className="lab">Breaches I found in my own first pass, and fixed</span>
          <Ticks items={['Wings shown without the wordmark', 'The B placed inside a circle', 'App icons in several colours, now Bentley Green only', 'A banned word in the copy', 'A dark green logo on black']} />
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Task 1, in-car home', title: 'A live home, with climate status', time: '2:30',
    notes: ['Range, cabin, next destination and route are live above the crease. Toggles sit below it.', 'Climate is status only, because the controls are physical.', 'Demo: change the drive mode. Colour changes, structure does not. Then light and dark.', 'Shared Volkswagen Group apps sit in the same frame and take the tokens.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '1.45fr 1fr' }}>
        <Fig n="01" cap="Hero: centre display, 1668 by 1592. Nothing crosses the crease." />
        <div style={{ display: 'grid', gap: 22, gridTemplateRows: '1fr auto auto', minHeight: 0 }}>
          <div className="cols" style={{ gridTemplateColumns: '1fr 1fr', gap: 18, minHeight: 0 }}>
            <Fig n="10" cap="Comfort: the mode changes colour, not structure" /><Fig n="02" cap="Brand-flat alternative, the same home on brand components" />
          </div>
          <Ticks items={['Climate status on the home screen', 'Glanceable above the crease, touch below it', 'Customers customise content, never brand']} />
          <a className="dbtn" href="#/prototype/in-car">Run the in-car demo<Icon name="arrowRight" size={20} /></a>
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Task 1, app and web', title: 'The same system on phone and web', time: '1:45',
    notes: ['App landing: greeting, the car, lock state, range and cabin in one view.', 'It follows iOS conventions and is still clearly Bentley.', 'Web: photography, the range story and the specification from the same components.', 'The link between them: plan on the phone, send to the car.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '.5fr .5fr 1.25fr 1fr' }}>
        <Fig n="03" cap="App landing, light" /><Fig n="06" cap="App landing, dark" /><Fig n="04" cap="Web page: Torcal range" cls="crop" />
        <div style={{ display: 'grid', gap: 18, alignContent: 'start' }}>
          <Ticks items={['Platform conventions kept: tab bar, sheets, system type sizes', 'Same colours, type and icons as the car', 'Photography leads on the web, with the specification beside the story']} />
          <a className="dbtn" href="#/prototype/web">Open the web page<Icon name="arrowRight" size={20} /></a>
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Stage three, Task 2', title: 'Cut, not frosted', time: '2:30',
    notes: ['Everyone has frosted glass now. Bentley already has a better material: hand-cut crystal.', 'Sharp facets, bright cut lines and refraction, with no blur. Real photographs, no generated imagery.', 'Text always sits on a solid plate, so contrast holds.', 'Demo: set the mode from the app before getting in.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '1fr 1fr .5fr' }}>
        <div style={{ display: 'grid', gap: 20, alignContent: 'start' }}>
          <p className="quote">Frosted glass blurs what is behind it. Cut crystal throws light.</p>
          <Ticks items={['Facets and cut lines, no blur', 'Text on a solid plate, AA contrast', 'Static and solid fallbacks for reduced motion and reduced transparency']} />
          <a className="dbtn" href="#/prototype/app">Run the app demo<Icon name="arrowRight" size={20} /></a>
        </div>
        <div className="cols" style={{ gridTemplateRows: '1fr 1fr', gap: 18 }} data-theme="bentley">
          <CutGlass edge={14} seed={4} cols={14} rows={6} style={{ minHeight: 0 }}><div style={{ padding: '26px 28px', display: 'grid', gap: 6, color: '#fff' }}><span className="lab">The material, live</span><span style={{ fontSize: 44 }}>312 mi</span><span className="small">Drawn stand-in until the photographs are in</span></div></CutGlass>
          <div className="slot" style={{ background: '#fff', color: '#040404' }}><span>Crystal photographs go here<br /><span className="small">Real cut crystal, photographed for this project</span></span></div>
        </div>
        <Fig n="05" cap="Concept base: mode tile and Prepare for departure" />
      </div>
    ),
  },
  {
    eyebrow: 'Workflow and sign-off', title: 'Who signs off what', time: '2:00',
    notes: ['Four layers, four change routes. The brand layer changes least and needs the most senior sign-off.', 'Four gates for a programme, ending in the vehicle.', 'Shared Volkswagen Group apps: we supply tokens and a frame, they keep their flows.', 'Customisation: content yes, brand no. Risks are distraction, inconsistency, dilution, QA load and multiple drivers.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '1fr 1.1fr' }}>
        <div style={{ display: 'grid', gap: 14, alignContent: 'start' }}>
          <span className="lab">Four layers, and who can change each</span>
          <div className="layers">{[['Brand', 'Brand Communications approval only'], ['Semantic', 'UX/UI Forum'], ['Platform', 'Platform lead, with core team review'], ['Component', 'Contribution model, open to every team']].map(([a, b]) => <div className="layer" key={a}><strong>{a}</strong><span>{b}</span></div>)}</div>
        </div>
        <div style={{ display: 'grid', gap: 26, alignContent: 'start' }}>
          <span className="lab">Four gates for a programme</span>
          <div className="gates">{[['1', 'Direction', 'Head of Design'], ['2', 'Foundations', 'UX/UI Forum, with Volkswagen Group alignment'], ['3', 'Components and screens', 'Tested, then product owner and engineering'], ['4', 'Vehicle validation', 'Distraction and legibility on the real display']].map(([n, a, b]) => <div className="gate" key={n}><span className="lab">Gate {n}</span><strong>{a}</strong>{b}</div>)}</div>
          <p className="quote">Customers customise content, never brand.</p>
        </div>
      </div>
    ),
  },
  {
    eyebrow: 'Critical analysis', title: 'What works, what does not, what is next', time: '1:45',
    notes: ['Be direct about the limits. They are the next steps.', 'AI: assets, batch work, automation and pace. The direction, the cuts and every correction were mine.', 'One example of each: an automated contrast check across ten themes, and a place I overrode it.', 'Close on the role: this is how I would run the system with your teams.'],
    body: (
      <div className="cols" style={{ gridTemplateColumns: '1fr 1fr 1fr', alignContent: 'start' }}>
        {[['What works', ['One source of truth, from Figma to code', 'Drive modes re-theme without changing structure', 'Light and dark across every component']], ['What does not, yet', ['Two drive modes have no light theme', 'Brand controls need proper in-car sizes', 'Nothing has been tested in a vehicle']], ['What is next', ['Validate in a driving simulator', 'Motion principles across every platform', 'An accessibility audit with real customers']]].map(([h, items]) => (
          <div key={h} style={{ display: 'grid', gap: 12, alignContent: 'start' }}><p style={{ fontSize: 32 }} className="rule">{h}</p><Ticks items={items} /></div>
        ))}
        <p className="quote" style={{ gridColumn: '1 / -1', marginTop: 20 }}>AI was used for assets, batch work, automation and pace. Not for ideas.</p>
      </div>
    ),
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
          <section key={n} className={'dk-slide' + (n === i ? ' on' : '')} aria-hidden={n !== i} aria-label={`Slide ${n + 1} of ${SLIDES.length}: ${x.title}`}>
            <header><span className="dk-eyebrow">{x.eyebrow}</span><h1>{x.title}</h1></header>
            <div className="dk-body">{Math.abs(n - i) <= 1 || typeof window === 'undefined' ? x.body : <PrintOnly>{x.body}</PrintOnly>}</div>
            <div className="dk-foot"><span>Concept work for an interview. Not an official Bentley Motors product.</span><span>{n + 1} / {SLIDES.length}</span></div>
          </section>
        ))}
      </div>
      {notes && (
        <aside className="dk-notes" aria-label="Speaker notes">
          <div className="lab"><span>Notes, slide {i + 1}</span><span>{s.time}</span></div>
          <ul>{s.notes.map(t => <li key={t}>{t}</li>)}</ul>
        </aside>
      )}
      <div className="dk-ui">
        <a href="#/">Exit</a>
        <span style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide"><Icon name="back" size={16} /></button>
          <span aria-live="polite">{i + 1} / {SLIDES.length}</span>
          <button onClick={() => go(i + 1)} disabled={i === SLIDES.length - 1} aria-label="Next slide"><Icon name="chevron" size={16} /></button>
          <button onClick={() => setNotes(!notes)} aria-pressed={notes}>Notes (N)</button>
          <button onClick={() => window.print()}>Print or save as PDF</button>
        </span>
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
