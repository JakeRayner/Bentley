import React, { useEffect, useState } from 'react'
import '../deck.css'
import { Icon } from '../icons.jsx'
import { checks } from '../directions.js'

// Eight slides, 15 minutes, 1920 x 1080, then an appendix for questions.
// The story runs in three acts, shown top right on every slide: the gap today, one system, where it goes next.
// Every picture is a full-size export of a real Figma frame (public/deck/g), never a mock-up made for the deck.
const g = n => `./deck/g/${n}.jpg`
const Shot = ({ n, alt = '', l, t, w, h, pos = 'top', cls = '', tag, tagInv }) => (
  <figure className={'shot ' + cls} style={{ left: l, top: t, width: w, height: h }}>
    <img src={g(n)} alt={alt} style={{ objectPosition: pos }} decoding="async" />
    {tag && <figcaption className={'tag' + (tagInv ? ' inv' : '')}>{tag}</figcaption>}
  </figure>
)
const Phone = ({ n, alt = '', l, t, h, tag, tagInv }) => (
  <figure className="shot phone" style={{ left: l, top: t, width: Math.round(h * 402 / 874), height: h }}>
    <img src={g(n)} alt={alt} decoding="async" />
    {tag && <figcaption className={'tag' + (tagInv ? ' inv' : '')}>{tag}</figcaption>}
  </figure>
)
const Go = ({ href, children, style }) => <a className="dbtn" href={href} style={style}>{children}<Icon name="arrowRight" size={20} /></a>
const Ph = ({ title, sub, style }) => <div className="ph" style={style}><b>{title}</b>{sub && <span>{sub}</span>}</div>
const Verdict = ({ o }) => { const d = checks(o, false)[1].outdoors, l = checks(o, true)[1].outdoors; const ok = d >= 4.5 && l >= 4.5; return <span className={'vd ' + (ok ? 'ok' : 'no')}>Outdoors: {d.toFixed(1)} dark, {l.toFixed(1)} light. {ok ? 'Passes AA' : 'Fails AA'}</span> }

const ACTS = ['The gap today', 'One system', 'Where it goes next']

const SLIDES = [
  {
    tone: 'dark', kind: 'cover', section: 'Introduction', title: 'Closing the gap', time: '0:30',
    notes: ['Say the opening line. It is the whole talk.', 'Three acts: the gap today, one system, where it goes next.', 'Product and brand should shape each other. The interface is where most owners meet the brand.'],
    render: () => (<>
      <span className="ey top">Senior UX Designer assessment</span>
      <h1>Closing<br />the gap</h1>
      <p className="open">“When I was here in 2019, the playbook and the in-car UI were always pulling in different directions. This is how I’d close that gap.”</p>
      <ol className="acts-big">{ACTS.map((t, i) => <li key={t}><span className="ey">{'0' + (i + 1)}</span>{t}</li>)}</ol>
      <div className="meta ey"><span>Jake Rayner</span><span>16 December 2026</span></div>
      <Shot n="sl-car-sport" l={930} t={96} w={930} h={888} cls="ol" alt="In-car home, the car in its environment, Solid Light" />
      <Phone n="sl-app-dark" l={792} t={390} h={594} alt="App home, Solid Light, dark" />
    </>),
  },
  {
    tone: 'light', section: 'The ask', title: 'The ask, and how I approached it', time: '1:30',
    notes: ['Task 1: a global system from the brand book, plus three screens.', 'Task 2: one app concept, unconstrained.', 'Also asked: sign-off across teams, critique, AI use, what I would improve.', 'The process is the real one, compressed. Never one version straight out: ten themes, six patterns, three kept.', 'In reality every step happens with the brand team and with owners.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s2-asks">
        <div><span className="ey">Task 1</span><p>A global design system from the brand book, with an in-car home, an app landing and a web page</p></div>
        <div><span className="ey">Task 2</span><p>One app concept, unconstrained</p></div>
        <div><span className="ey">Also</span><p>Sign-off across teams, critical analysis, AI use, what I’d improve</p></div>
      </div>
      <div className="s2-proc">
        {[
          ['Discover', 'p-discover', 'Brand book, today’s web, app and car', 'Plus research with owners'],
          ['Explore', 'p-explore', 'Ten themes, six surface patterns', 'With the brand team'],
          ['Test', 'p-test', 'Contrast measured on every surface', 'With owners, in a simulator'],
          ['Review', 'p-review', 'My own critique, breaches fixed', 'Brand, HMI and engineering'],
          ['Refine', 'p-refine', 'Three patterns kept, one direction', 'Until sign-off'],
        ].map(([t, img, here, real], i) => (
          <div key={t} className="st">
            <img src={g(img)} alt="" />
            <span className="n ey">{'0' + (i + 1)}</span>
            <b>{t}</b>
            <span className="here">{here}</span>
            <span className="real"><i className="ey">In reality</i>{real}</span>
          </div>
        ))}
      </div>
    </>),
  },
  {
    tone: 'light', kind: 's3', act: 0, section: 'The gap today', title: 'Two visual languages that do not talk to each other', time: '1:30',
    notes: ['Web follows the brand book. The app follows it loosely, with no dark mode.', 'The brand book is built for light. The car has to be dark: glare, night driving, the industry standard.', 'The car speaks glass, not the brand book.', 'A straight dark version of a light brand goes flat. That is not where the industry or the Torcal is heading.', 'These are my rebuilds of the live site, the app and the production display.'],
    render: () => (<>
      <div className="s3-dark" aria-hidden="true" />
      <h1>Two visual languages<br />that do not talk to each other</h1>
      <Shot n="web-today" l={120} t={330} w={600} h={509} alt="Website today" tag="Light, flat and square" />
      <Phone n="app-today" l={756} t={330} h={509} alt="App today" tag="No dark mode" />
      <Shot n="car-today" l={1104} t={190} w={696} h={664} cls="ol" alt="In-car display today" tag="Dark glass, no Bentley Green" tagInv />
      <div className="cap" style={{ left: 120, top: 866 }}><b>Web</b><span>Follows the brand book</span></div>
      <div className="cap" style={{ left: 756, top: 866 }}><b>App</b><span>Follows it loosely</span></div>
      <div className="cap on-dark" style={{ left: 1104, top: 872 }}><b>In-car</b><span>A different language</span></div>
    </>),
  },
  {
    tone: 'dark', act: 1, section: 'One system, four materials', title: 'One system, four materials', time: '2:00',
    notes: ['One system underneath: tokens, type, icons, grid, component behaviour.', 'The material is a switchable layer on top. Components never change structure.', 'Today: flat paper for web and app, black glass for the car.', 'Next: an embossed facet field in light, Solid Light in dark. Slides 6 and 7.', 'Dark is white text with Bentley Green as the accent, never a plain inversion. The car only ships dark.', 'My own first pass broke the brand book in places. I found them and fixed them.', 'Live, 45 s: the design system site, toggle light and dark, then the material.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[
        ['Flat paper', 'Web and app, light', 'app-today', 'top', 'Today'],
        ['Black glass', 'In-car, dark', 'car-home', '18% 0%', 'Today'],
        ['Embossed facets', 'Web and app, light', 'ff-app-light', 'top', 'Next'],
        ['Solid Light', 'In-car and app, dark', 'sl-car-sport', '22% 0%', 'Next'],
      ].map(([name, where, img, pos, when], i) => (
        <div key={name} className={'s4-card' + (when === 'Next' ? ' next' : '')} style={{ left: 120 + i * 428 }}>
          <span className="when ey">{when}</span>
          <div className="win"><img src={g(img)} alt={`${name}: ${where}`} style={{ objectPosition: pos }} /></div>
          <b>{name}</b><span>{where}</span>
        </div>
      ))}
      <div className="s4-base"><b>One system underneath</b>{['Tokens', 'Type', 'Icons', 'Grid', 'Component behaviour'].map(t => <span key={t}>{t}</span>)}<Go href="#/foundations/materials">Open the design system</Go></div>
    </>),
  },
  {
    tone: 'dark', act: 1, section: 'Task 1, the screens', title: 'Task 1: car, app and web from one system', time: '3:00',
    notes: ['In-car home: climate status, range, destination and Curation mood. Nothing across the crease.', 'Climate is status only: the controls are physical.', 'Customisation: content yes (widgets, order). Brand no (colour, type), apart from Curation moods.', 'App landing and web page come from the same tokens and components.', 'VW Group shared apps sit inside our tokens and frame. Not restyled.', 'Demo, 1:15: S for the mode switch, M to change mode. Colour changes, structure does not. L for light.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="car-home" l={120} t={236} w={744} h={710} cls="ol" alt="In-car home" tag="In-car home" tagInv />
      <Phone n="app-today" l={904} t={236} h={548} alt="App landing, light" tag="App" />
      <Phone n="app-dark" l={1176} t={236} h={548} alt="App landing, dark" />
      <Shot n="web-torcal" l={1448} t={236} w={472} h={548} pos="0% 0%" cls="bleed" alt="Web page, the Torcal range" tag="Web" />
      <ul className="s5-pts">
        <li><b>Customise content, not brand</b> apart from Curation moods</li>
        <li><b>VW Group apps</b> wrapped in our tokens, not restyled</li>
      </ul>
      <Go href="./?demo=1#/prototype/in-car" style={{ left: 1448, top: 852 }}>Run the in-car demo</Go>
    </>),
  },
  {
    tone: 'dark', kind: 's6', act: 2, section: 'Task 2, where it goes next', title: 'Where it goes next: Cut Light', time: '2:30',
    notes: ['Cut Light: light held in real cut crystal. Three patterns, kept from six: Solid Light, Chrome Rim, Facet Field.', 'Solid Light: frosted blocks lit from within. The drive mode colour is diffused through the whole scene, never a spot.', 'Chrome Rim: only on round controls, so the eye finds what can be pressed.', 'The same material on the car, the app and the web. That is the gap closed.', 'Why not platform glass: Liquid Glass is iOS only, so Android owners would get a different Bentley. Say the key line.', 'Live, 1:15: Cut Light Patterns, the Together section. Switch the drive mode, then light and dark.', 'If asked why not platform glass: appendix A4, and the app prototype with 1, 2, 3.'],
    render: () => (<>
      <h1>Where it goes next: Cut Light</h1>
      <p className="sub">Frosted blocks lit from within, a chrome rim on every control, the drive mode colour diffused through the whole scene</p>
      <Shot n="sl-car-sport" l={120} t={330} w={640} h={611} cls="ol" alt="In-car home, Solid Light, Sport" tag="In-car" tagInv />
      <Shot n="sl-web-dark" l={800} t={330} w={700} h={438} cls="ol" alt="Website, Solid Light, dark" tag="Web" tagInv />
      <Phone n="sl-app-dark" l={1540} t={330} h={520} alt="App home, Solid Light, dark" />
      <Go href="#/foundations/cut-light" style={{ left: 1540, top: 884 }}>See it live</Go>
      <p className="s6-key">A Bentley-owned material works the same in the car, on iOS, on Android and on the web. Platform glass does not.</p>
    </>),
  },
  {
    tone: 'light', act: 2, section: 'Task 2, where it goes next', title: 'Cut, not frosted', time: '1:30',
    notes: ['Everyone has frosted glass. Bentley already has hand-cut crystal.', 'The light-mode counterpart: a faceted field as the background, flat cards embossed out of it. Calm and tactile.', 'Surfaces are shot in a capture room and a darkroom, then recreated as interface materials.', 'The Torcal screens were made by filming light through Cumbria Crystal. Same idea, carried to every screen.', 'Text never sits on texture, so it holds AA.', 'Land the thesis: this is the brand book learning from the car.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <p className="sub">In light, the same crystal becomes a faceted field with flat cards embossed out of it</p>
      <Shot n="ff-web-light" l={120} t={330} w={680} h={450} alt="Website, Facet Field, light" tag="Web" />
      <Phone n="ff-app-light" l={836} t={330} h={450} alt="App home, Facet Field, light" />
      <Phone n="sl-app-light" l={1079} t={330} h={450} alt="App home, Solid Light, light" />
      <Shot n="ff-car-day" l={1322} t={330} w={471} h={450} alt="In-car home, Facet Field, daylight study" tag="In-car, daylight study" />
      <div className="s7-flow">
        <span className="ey">How it is made</span>
        <figure><Ph title="Capture room" sub="My own crystal photo, to come" /></figure>
        <figure><Ph title="Darkroom" sub="My own crystal photo, to come" /></figure>
        <figure><img src={g('p-material')} alt="The interface material" /></figure>
        <p>The Torcal’s screens were made by filming light through Cumbria Crystal. The same idea, carried to every screen.</p>
      </div>
    </>),
  },
  {
    tone: 'dark', section: 'How it ships', title: 'How it ships, and what I would improve', time: '2:30',
    notes: ['Sign-off: Brand Communications for the brand layer, the UX/UI Forum then vehicle validation for the car, the platform lead for engineering, VW Group for shared apps.', 'Customisation risks: distraction, inconsistency, dilution. Content yes, brand no.', 'Accessibility: AA on every surface, text never on texture, a solid fallback for reduced transparency.', 'AI: assets, batch work and pace. Not ideation.', 'With more time: a driving simulator, contrast measured on devices outdoors, light themes for the last two drive modes.', 'Close on the thesis: product and brand shaping each other.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s8-flow">
        <span className="ey">Sign-off</span>
        {[['Brand Communications', 'The brand layer'], ['UX/UI Forum', 'The in-car experience'], ['Vehicle validation', 'Safe to drive with'], ['Platform lead', 'Engineering'], ['VW Group', 'Shared apps']].map(([a, b]) => <div key={a}><b>{a}</b><span>{b}</span></div>)}
      </div>
      <p className="s8-close">Product and brand should shape each other. The interface is where most owners meet the brand.</p>
      <div className="s8-cols">
        {[['Customisation', ['Content yes, brand no', 'Risks: distraction, inconsistency, dilution']], ['Accessibility', ['AA on every surface', 'Text never sits on texture', 'Solid fallback for reduced transparency']], ['AI', ['Assets, batch work and pace', 'Not ideation']], ['With more time', ['A driving simulator', 'Contrast measured outdoors, on devices', 'Light themes for two more drive modes']]].map(([h, items]) => (
          <div key={h} className="rc"><h3>{h}</h3><ul>{items.map(t => <li key={t}>{t}</li>)}</ul></div>
        ))}
      </div>
    </>),
  },
  // Appendix, for questions
  {
    tone: 'dark', appendix: 'A1', section: 'Appendix', title: 'The light follows the drive mode', time: 'Q&A',
    notes: ['The structure never moves. Only the light and the environment change with the drive mode.', 'Bentley is neutral white. Sport is blue. Comfort is warm.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="sl-car-bentley" l={120} t={264} w={540} h={515} cls="ol" alt="Solid Light, Bentley" tag="Bentley" tagInv />
      <Shot n="sl-car-sport" l={690} t={264} w={540} h={515} cls="ol" alt="Solid Light, Sport" tag="Sport" tagInv />
      <Shot n="sl-car-day" l={1260} t={264} w={540} h={515} cls="ol" alt="Solid Light, Comfort, daylight study" tag="Comfort, daylight study" />
      <p className="foot-line">Colour changes. Structure does not.</p>
    </>),
  },
  {
    tone: 'light', appendix: 'A2', section: 'Appendix', title: 'Both styles, light and dark, on the app', time: 'Q&A',
    notes: ['Solid Light with Chrome Rim, and Facet Field with embossed cards. One system, so they swap without a rebuild.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['sl-app-dark', 'Solid Light, dark'], ['sl-app-sport', 'Solid Light, Sport'], ['sl-app-light', 'Solid Light, light'], ['ff-app-dark', 'Facet Field, dark'], ['ff-app-light', 'Facet Field, light']].map(([n, t], i) => (
        <React.Fragment key={n}><Phone n={n} l={120 + i * 344} t={264} h={600} alt={t} /><div className="cap sm" style={{ left: 120 + i * 344, top: 884 }}><b>{t}</b></div></React.Fragment>
      ))}
    </>),
  },
  {
    tone: 'dark', appendix: 'A3', section: 'Appendix', title: 'Ten themes and six patterns, to reach three', time: 'Q&A',
    notes: ['Ten free themes for the car and app landing. Then six surface patterns from the crystal mood board.', 'Kept: Facet Field, Solid Light, Chrome Rim. Dropped: Spectral Edge, Prism Sweep, Cut Glass Tile. Too decorative, or too close to platform glass.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="x-concepts" l={120} t={264} w={820} h={560} pos="0% 0%" alt="Ten concept themes" tag="Ten themes" tagInv />
      <Shot n="x-patterns" l={980} t={264} w={820} h={560} pos="0% 0%" alt="Six surface patterns" tag="Six patterns" tagInv />
      <p className="foot-line">Kept: Facet Field, Solid Light and Chrome Rim.</p>
    </>),
  },
  {
    tone: 'dark', appendix: 'A4', section: 'Appendix', title: 'Why not platform glass', time: 'Q&A',
    notes: ['1, Liquid Glass: generic, and iOS only. Android stays flat.', '2, the car’s crystal copied: muddy and low contrast on a phone in daylight.', '3, a Bentley-owned material tuned for the phone: AA outdoors, identical on iOS and Android.', 'Contrast is calculated, not yet measured on devices.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[[1, 'Liquid Glass'], [2, 'Car glass, copied'], [3, 'Bentley-owned material']].map(([o, name], i) => (
        <React.Fragment key={o}>
          <div className={'s6-panel' + (o === 3 ? ' pick' : '')} style={{ left: 120 + i * 576 }}><img src={`./deck/f/opt${o}.jpg`} alt={`Option ${o}, ${name}`} /></div>
          <div className="s6-cap" style={{ left: 120 + i * 576 }}><div className="cap"><b>Option {o}</b><span>{name}</span></div><Verdict o={o} /></div>
        </React.Fragment>
      ))}
      <Go href="./?opt=3#/prototype/app" style={{ left: 1500, top: 880 }}>Run the app demo</Go>
    </>),
  },
]
const MAIN = SLIDES.filter(s => !s.appendix).length
const label = n => (SLIDES[n].appendix ? SLIDES[n].appendix : String(n + 1).padStart(2, '0') + ' / ' + String(MAIN).padStart(2, '0'))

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
      else if (e.key === 'End') setI(MAIN - 1)
    }
    const hash = () => { if (/deck/.test(window.location.hash)) setI(fromHash()) }
    window.addEventListener('keydown', key); window.addEventListener('hashchange', hash)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('hashchange', hash) }
  }, [])
  // keep the address in step without firing a route change, so a refresh or a shared link lands on the same slide
  useEffect(() => { try { window.history.replaceState(null, '', window.location.pathname + '?slide=' + (i + 1) + '#/deck') } catch (e) { /* ignore */ } document.title = `${SLIDES[i].appendix || i + 1}. ${SLIDES[i].title}` }, [i])
  useEffect(() => () => { try { window.history.replaceState(null, '', window.location.pathname + window.location.hash) } catch (e) { /* ignore */ } }, [])
  const click = e => { if (e.target.closest('a,button,.dk-notes,.dk-ui')) return; const r = e.currentTarget.getBoundingClientRect(); go(i + (e.clientX - r.left < r.width * 0.25 ? -1 : 1)) }
  const s = SLIDES[i]
  return (
    <div className="dk" onClick={click} role="group" aria-roledescription="presentation" aria-label="Presentation, eight slides and an appendix">
      <div className="dk-stage" style={{ transform: `scale(${scale})`, marginLeft: -960 * scale, marginTop: -540 * scale }}>
        {SLIDES.map((x, n) => (
          <section key={n} className={'dk-slide ' + x.tone + (x.kind ? ' k-' + x.kind : '') + (n === i ? ' on' : '')} aria-hidden={n !== i} aria-label={`Slide ${label(n)}: ${x.title}`}>
            <div className={'dk-in ' + (x.kind || '')}>{Math.abs(n - i) <= 1 ? x.render(x) : <PrintOnly>{x.render(x)}</PrintOnly>}</div>
            {x.act != null && <ol className="dk-acts" aria-label="Where we are in the story">{ACTS.map((t, k) => <li key={t} className={k === x.act ? 'on' : ''} aria-current={k === x.act ? 'step' : undefined}><span>{'0' + (k + 1)}</span>{t}</li>)}</ol>}
            <div className="dk-foot"><img src={x.tone === 'dark' ? './assets/wings-negative.svg' : './assets/wings-positive.svg'} alt="Bentley" /><span className="sp" /><span className="ey">{x.section}</span><span className="ey">{label(n)}</span></div>
          </section>
        ))}
      </div>
      <div className="dk-prog" aria-hidden="true"><i style={{ width: (Math.min(i + 1, MAIN) / MAIN * 100) + '%' }} /></div>
      {notes && (
        <aside className="dk-notes" aria-label="Speaker notes">
          <div className="ey"><span>Notes, slide {s.appendix || i + 1}</span><span>{s.time}</span></div>
          <ul>{s.notes.map(t => <li key={t}>{t}</li>)}</ul>
        </aside>
      )}
      <div className="dk-ui">
        <a href="#/">Exit</a>
        <button onClick={() => setNotes(!notes)} aria-pressed={notes}>Notes</button>
        <button onClick={() => window.print()}>PDF</button>
        <button onClick={() => go(i - 1)} disabled={i === 0} aria-label="Previous slide"><Icon name="back" size={16} /></button>
        <span aria-live="polite">{label(i)}</span>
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
