import React, { useEffect, useState } from 'react'
import '../deck.css'
import '../glass/glass.css'
import { Icon } from '../icons.jsx'
import CutGlass from '../glass/CutGlass.jsx'
import { DirectionCard } from './appkit.jsx'
import { checks, dir } from '../directions.js'

// Eight slides, 15 minutes. Each slide makes one point, and the point is its headline.
// Images are exports of Figma frames (file BY-26), stored in public/deck.
const img = n => `./deck/s/${n}.jpg`
const Shot = ({ n, cap, cls = '', alt, style }) => <figure className={'shot ' + cls} style={style}><div className="fr"><img src={img(n)} alt={alt || cap || ''} loading="lazy" decoding="async" /></div>{cap && <figcaption>{cap}</figcaption>}</figure>
const Head = ({ s }) => <header className={'dk-head' + (s.sm ? ' sm' : '')}><span className="dk-eyebrow">{s.eyebrow}</span><h1>{s.title}</h1></header>
const Cols = ({ items, n = items.length }) => <div className="ncols" style={{ gridTemplateColumns: `repeat(${n},1fr)` }}>{items.map(([h, p], i) => <div key={h}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3>{p && <p>{p}</p>}</div>)}</div>
const Stat = ({ v, l }) => <div className="stat"><b>{v}</b><span className="lab">{l}</span></div>
const Go = ({ href, children }) => <a className="dbtn" href={href}>{children}<Icon name="arrowRight" size={20} /></a>
const TODAY = [
  ['./img/today-web.jpg', 'Web', 'Follows the brand book', ['White, flat and square', 'Bentley Green for every action'], { flex: 1 }],
  ['./img/today-app.jpg', 'App', 'Follows it loosely', ['Its own tiles, shadows and tab bar', 'No dark mode'], { width: 196 }],
  ['./img/today-car.jpg', 'In-car', 'A different language', ['Dark glass, lit from above', 'No Bentley Green anywhere'], { width: 446 }],
]
const OPTS = [[1, 'Native and cheap, but generic, and iOS only.'], [2, 'Consistent, but muddy on a phone in daylight.'], [3, 'The same crystal, tuned for small screens. The same on iOS and Android.']]
const Verdict = ({ o }) => { const d = checks(o, false)[1].outdoors, l = checks(o, true)[1].outdoors; const ok = d >= 4.5 && l >= 4.5; return <span className={'vd ' + (ok ? 'ok' : 'no')}>Labels outdoors: {d.toFixed(1)} dark, {l.toFixed(1)} light. {ok ? 'Passes AA' : 'Fails AA'}</span> }

const SLIDES = [
  {
    tone: 'dark', kind: 'cover', section: 'Introduction', eyebrow: 'Senior UX Designer assessment', title: 'Closing the gap', time: '1:00',
    notes: ['Open with the line on the slide. It is the whole talk in one sentence.', 'The brief: a global system, three screens and one free concept.', 'Three beats: the gap today, one system with two expressions, where it goes next.', 'One hero per task. Everything else is further exploration.'],
    render: s => (<>
      <div className="cover-art" aria-hidden="true"><div className="flutes" />
        <div className="c-car"><img src={img('01')} alt="" /></div>
        <div className="c-phone"><img src={img('06')} alt="" /></div>
      </div>
      <div className="cover-txt">
        <span className="dk-eyebrow">{s.eyebrow}</span>
        <div><h1>Closing<br />the gap</h1>
          <p className="open">“When I was here in 2019, the playbook and the in-car UI were always pulling in different directions. This is how I’d close that gap.”</p>
          <ol className="stages">{['The gap today', 'One system, two expressions', 'Where it goes next'].map((t, i) => <li key={t}><span className="num">{String(i + 1).padStart(2, '0')}</span>{t}</li>)}</ol></div>
        <div className="cover-meta"><span>Jake Rayner</span><span>16 December 2026</span></div>
      </div>
    </>),
  },
  {
    tone: 'light', sm: true, section: 'The gap today', eyebrow: 'Beat one, the gap today', title: 'Two visual languages that do not talk to each other', time: '2:00',
    notes: ['Web and app follow the brand book. The app only loosely, and there is no dark mode.', 'The car is a different language: dark glass, no Bentley Green.', 'Forcing the brand book into the cabin looks wrong. That is why the car needs its own expression.', 'These are my Figma rebuilds of the live site, the app and the production display.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body three">
        {TODAY.map(([src, n, v, notes, st]) => (
          <figure key={n} className="tshot" style={st}><div className="fr"><img src={src} alt={`${n} today`} /></div>
            <figcaption><span className="lab">{n}</span><h3>{v}</h3><ul className="rows sm">{notes.map(t => <li key={t}>{t}</li>)}</ul></figcaption></figure>
        ))}
      </div>
    </>),
  },
  {
    tone: 'dark', section: 'One system, two expressions', eyebrow: 'Beat two, Task 1', title: 'One system, two expressions', time: '2:00',
    notes: ['The fix, in order: align the app to the car, formalise the car, then the brand book learns from it.', 'One foundation: tokens, type, colour, icons and tone from the brand book.', 'Two expressions: Brand, light and flat, for app and web. Glass, dark, for the car.', 'Live, 45 seconds: open the site, step through Brand, In-car and Crystal on the Button page (G), then light and dark (L).'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateColumns: '1fr 1.15fr', gap: 80 }}>
        <div style={{ display: 'grid', gap: 36, alignContent: 'space-between' }}>
          <Cols n={1} items={[['Align the app to the car first', 'Owners move between them every day.'], ['Formalise the in-car interface', 'Give it the brand book’s type, colour and tone.'], ['The brand book learns from the car', 'Dark mode and the Glass material flow back.']]} />
          <Go href="#/components/button">Open the design system</Go>
        </div>
        <div className="exprs">
          <div className="found"><span className="lab">Shared foundation</span><span>Tokens, colour, type, logo, icons, tone</span></div>
          <div className="ex" data-theme="daylight"><div className="ex-st"><span className="btn primary">Create your own</span><span className="switch" aria-hidden="true" aria-checked="true" /></div><div className="ex-cap"><b>Brand</b><span>App and web, light and dark</span></div></div>
          <div className="ex" data-theme="bentley"><div className="ex-st hmi-stage glass-skin"><div className="streaks" /><span className="btn primary" style={{ position: 'relative' }}>Create your own</span><span className="switch" aria-hidden="true" aria-checked="true" style={{ position: 'relative' }} /></div><div className="ex-cap"><b>Glass</b><span>In-car, dark first</span></div></div>
          <div className="stats four"><Stat v="4" l="Brand colours" /><Stat v="10" l="Themes, one file" /><Stat v="52" l="Library icons" /><Stat v="2" l="Expressions" /></div>
        </div>
      </div>
    </>),
  },
  {
    tone: 'dark', kind: 'hero', section: 'Task 1, in-car', eyebrow: 'Task 1, the Glass expression', title: 'In the car: a live home on dark glass', time: '2:30',
    notes: ['Range, cabin, next destination and route are live above the crease. Toggles sit below it.', 'Brand book type, colour and tone, on the car’s own material.', 'Climate is status only, because the controls are physical.', 'Demo, 1:15: S for the mode switch, M to change mode. Colour changes, structure does not. L for light.'],
    render: s => (
      <div className="split">
        <div className="hero-shot"><div className="glow" /><Shot n="01" cls="dark" /></div>
        <div className="side">
          <Head s={s} />
          <ul className="rows">{['Live above the crease, touch below it', 'Brand book type, colour and tone, on glass', 'Climate is status only: the controls are physical'].map(t => <li key={t}>{t}</li>)}</ul>
          <div className="thumbs"><Shot n="10" cls="dark" cap="A drive mode changes colour, not structure" /><Shot n="02" cap="The brand book forced into the car" /></div>
          <Go href="./?demo=1#/prototype/in-car">Run the in-car demo</Go>
        </div>
      </div>
    ),
  },
  {
    tone: 'light', sm: true, section: 'Task 1, app and web', eyebrow: 'Task 1, the Brand expression', title: 'On phone and web: the brand book, with a dark mode', time: '1:30',
    notes: ['App landing: the car, lock state, range and cabin in one view.', 'The brand book has no dark mode today. This one is black and white, on the same tokens.', 'Web: photography, the range story and the specification from the same components.', 'Platform conventions are kept on iOS and Android.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateColumns: 'auto auto minmax(0,1.2fr) 1fr', gap: 44, alignItems: 'start' }}>
        <Shot n="03" cls="ph" cap="App, light" /><Shot n="06" cls="ph" cap="App, dark" /><Shot n="04" cls="browser" cap="Web: Torcal range" />
        <div style={{ display: 'grid', gap: 28, alignContent: 'start' }}>
          <ul className="rows">{['A dark mode the brand book does not have yet', 'The same tokens, type and icons as the car', 'Photography leads on the web, with the specification beside the story'].map(t => <li key={t}>{t}</li>)}</ul>
          <Go href="#/prototype/web">Open the web page</Go>
        </div>
      </div>
    </>),
  },
  {
    tone: 'dark', sm: true, section: 'Where it goes next', eyebrow: 'Beat three, Task 2', title: 'Three ways to bring the car’s material to the app', time: '2:15',
    notes: ['Thirty seconds on the options, then straight into the demo.', 'One: platform glass. Native, cheap, generic, and Android stays flat.', 'Two: the car’s glass copied across. Tuned for a dark cabin, so it goes muddy outdoors.', 'Three: the same crystal, tuned for small screens. Demo, 1:15: press 1, 2, 3, then L, then set a departure.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateRows: 'minmax(0,1fr) auto', gap: 28 }}>
        <div className="opts">
          {OPTS.map(([o, line]) => (
            <div key={o} className={'opt' + (o === 3 ? ' pick' : '')}>
              <div className="opt-ph"><DirectionCard opt={o} /><DirectionCard opt={o === 1 ? 'flat' : o} platform="android" /></div>
              <div className="opt-tx"><span className="lab">Option {o}{o === 3 ? ', the pick' : ''}</span><h3>{dir(o).name}</h3><p>{line}</p><Verdict o={o} /></div>
            </div>
          ))}
        </div>
        <div className="endrow"><p className="big">A Bentley-owned material works the same on iOS and Android. Platform glass does not.</p><Go href="./?opt=3#/prototype/app">Run the app demo</Go></div>
      </div>
    </>),
  },
  {
    tone: 'dark', kind: 'glass', section: 'Where it goes next', eyebrow: 'Task 2, the material', title: 'Cut, not frosted', time: '1:45',
    notes: ['Everyone has frosted glass. Bentley already has hand-cut crystal.', 'I photograph real cut crystal myself: facets, a highlight map and a refraction map. Nothing generated.', 'Text sits on a solid plate, so it passes AA in light mode outdoors, the hardest case.', 'Land the thesis: this is the brand book learning from the car.'],
    render: s => (
      <div className="split g" data-theme="bentley">
        <div className="side">
          <span className="dk-eyebrow">{s.eyebrow}</span>
          <h1 className="xl">Cut,<br />not frosted</h1>
          <Cols items={[['Shoot', 'Real cut crystal, one hard light.'], ['Extract', 'Facets, highlights, refraction.'], ['Apply', 'Text on a solid plate: AA outdoors.'], ['Tune', 'Finer facets for the phone.']]} />
          <p className="big">This is the brand book learning from the car.</p>
        </div>
        <div className="glass-col">
          <CutGlass edge={18} seed={4} cols={8} rows={5} style={{ minHeight: 0 }}><div className="gl-in"><span className="lab">Car tuning</span><span className="gl-v">312 mi</span><span className="small">Large facets for a large, dark screen</span></div></CutGlass>
          <CutGlass edge={8} seed={4} cols={26} rows={12} className="cg-fine" style={{ minHeight: 0 }}><div className="gl-in"><span className="lab">App tuning</span><span className="gl-v">312 mi</span><span className="small">Finer facets, less refraction, holds in daylight</span></div></CutGlass>
        </div>
        <div className="slot tall"><span>Crystal photographs go here<br /><span className="small">Real cut crystal, photographed for this project</span></span></div>
      </div>
    ),
  },
  {
    tone: 'light', section: 'How it ships', eyebrow: 'Workflow, risk and what is next', title: 'How it ships, and what I would improve', time: '2:00',
    notes: ['Sign-off: the brand layer changes least and needs the most senior approval.', 'Volkswagen Group shared apps get tokens and a frame, and keep their flows.', 'Customisation: content yes, brand no. The risks are distraction, inconsistency and dilution.', 'AI: assets, batch work and pace, not ideation. Then what I would do with more time.'],
    render: s => (<>
      <Head s={s} />
      <div className="dk-body" style={{ gridTemplateRows: 'auto 1fr', gap: 44 }}>
        <div className="ncols" style={{ gridTemplateColumns: 'repeat(4,1fr)' }}>
          {[['Sign-off', ['Brand layer: Brand Communications', 'In-car: UX/UI Forum, then vehicle validation', 'Engineering: platform lead', 'VW Group shared apps: our tokens and frame, their flows']], ['Customisation', ['Customers customise content, never brand', 'Risks: distraction, inconsistency, dilution']], ['AI', ['Used for assets, batch work and pace', 'Not for ideation: direction and every cut were mine']], ['With more time', ['Test in a driving simulator', 'Measure contrast on devices, outdoors', 'Light themes for the last two drive modes']]].map(([h, items], i) => (
            <div key={h}><span className="num">{String(i + 1).padStart(2, '0')}</span><h3>{h}</h3><ul className="rows sm">{items.map(t => <li key={t}>{t}</li>)}</ul></div>
          ))}
        </div>
        <p className="big end">Align the app to the car, formalise the car, and let the brand book learn from it.</p>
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
