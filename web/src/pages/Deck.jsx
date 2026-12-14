import React, { useEffect, useState } from 'react'
import '../deck.css'
import { Icon } from '../icons.jsx'
import { checks } from '../directions.js'
import { SCRIPT, notesFor } from '../deck-script.js'

// Thirteen slides, 15 minutes, 1920 x 1080, then an appendix for questions. The script lives in ../deck-script.js.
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

const K = ({ children }) => <span className="ey kick">{children}</span>
const Cap = ({ l, t, w, children }) => <div className="cap" style={{ left: l, top: t, width: w }}><b>{children}</b></div>

const S = (i, o) => ({ title: SCRIPT[i].title, time: SCRIPT[i].time, notes: notesFor(i), ...o })
const Trio = ({ items, tall }) => items.map(([n, h, sub], i) => (
  <div key={h} className={'trio' + (tall ? ' tall' : '')} style={{ left: 120 + i * 570 }}>
    <div className="win"><img src={g(n)} alt={h} /></div>
    <b>{h}</b>{sub && <span>{sub}</span>}
  </div>
))

const SLIDES = [
  S(0, {
    tone: 'dark', kind: 'cover', section: 'Introduction',
    render: () => (<>
      <div className="bgi dim"><img src={g('f-dash')} alt="" /></div>
      <K>Senior UX Designer assessment</K>
      <h1>A design system<br />for the Torcal</h1>
      <p className="lede">Car, app and web</p>
      <div className="meta"><span>Jake Rayner</span><span>16 December 2026</span></div>
    </>),
  }),
  S(1, {
    tone: 'light', kind: 'say', section: 'The ask',
    render: () => (<>
      <K>The ask</K>
      <h1>A single design system for<br />the car, the web and mobile</h1>
      <p className="lede">Aligned to the Bentley Brand Book. Then three screens from it, and a concept from scratch.</p>
    </>),
  }),
  S(2, {
    tone: 'light', kind: 's3', section: 'The gap',
    render: () => (<>
      <div className="s3-dark" aria-hidden="true" />
      <K>The gap today</K>
      <h1>Light on the web.<br />Dark in the car.</h1>
      <Shot n="web-today" l={120} t={400} w={560} h={475} alt="Website today" />
      <Phone n="app-today" l={730} t={400} h={475} alt="App today" />
      <Shot n="car-today" l={1104} t={236} w={670} h={639} cls="ol" alt="In-car display today" />
      <Cap l={120} t={896}>The web</Cap>
      <div className="cap" style={{ left: 730, top: 896 }}><b>The app</b><span>Sat in the middle</span></div>
      <div className="cap on-dark" style={{ left: 1104, top: 896 }}><b>The car</b></div>
    </>),
  }),
  S(3, {
    tone: 'dark', section: 'The answer',
    render: s => (<>
      <K>The answer</K>
      <h1>{s.title}</h1>
      <Trio items={[['f-car-light', 'Light'], ['f-car-dark', 'Dark'], ['f-car-glass', 'Glass']]} />
      <p className="foot-line">Each platform has the theme that is optimised for it.</p>
    </>),
  }),
  S(4, {
    tone: 'dark', section: 'The design system',
    render: () => (<>
      <K>The design system</K>
      <h1>Everything in one place</h1>
      <Trio items={[['f-btn-light', 'Light'], ['f-btn-dark', 'Dark'], ['f-btn-glass', 'Glass']]} />
      <p className="foot-line">One button set, three themes.</p>
      <Go href="#/" style={{ left: 1380, top: 872 }}>Open the design system</Go>
    </>),
  }),
  S(5, {
    tone: 'dark', section: 'Task one',
    render: () => (<>
      <K>Task one</K>
      <h1>Car, app and web, from one system</h1>
      <Shot n="f-car-glass" l={120} t={310} w={587} h={560} cls="ol" alt="In-car home" />
      <Phone n="f-app-glass" l={820} t={310} h={560} alt="App landing page" />
      <Shot n="f-web-torcal" l={1190} t={310} w={610} h={560} cls="ol" alt="Web page" />
      <Go href="./?demo=1#/prototype/in-car" style={{ left: 120, top: 900 }}>The car</Go>
      <Go href="#/prototype/app" style={{ left: 820, top: 900 }}>The app</Go>
      <Go href="#/prototype/web" style={{ left: 1190, top: 900 }}>The web</Go>
    </>),
  }),
  S(6, {
    tone: 'dark', section: 'Task one',
    render: () => (<>
      <K>Task one</K>
      <h1>Customise the content, not the brand</h1>
      <Shot n="f-car-edit" l={120} t={320} w={628} h={600} cls="ol" alt="Edit widgets" />
      <Shot n="f-car-sport" l={788} t={320} w={628} h={600} cls="ol" alt="Sport drive mode" />
      <ul className="pts" style={{ left: 1476, top: 320, width: 324 }}>
        <li><b>Add, remove, reorder</b></li>
        <li><b>Colour, type and material stay fixed</b></li>
        <li><b>The light follows the drive mode</b></li>
      </ul>
    </>),
  }),
  S(7, {
    tone: 'dark', kind: 'say', section: 'Part two',
    render: s => (<>
      <div className="bgi"><img src={g('bg-inlay')} alt="" /></div>
      <K>Part two</K>
      <h1>{s.title}</h1>
      <p className="lede">Dark leads on every platform. Product and brand shape each other.</p>
    </>),
  }),
  S(8, {
    tone: 'dark', section: 'Part two',
    render: s => (<>
      <K>The material</K>
      <h1>{s.title}</h1>
      <Trio tall items={[['f-car-ask', 'Cut, not frosted'], ['f-idea-wall', 'The knurled effect'], ['f-idea-detox', 'Fewer, finer things']]} />
    </>),
  }),
  S(9, {
    tone: 'dark', section: 'Part two',
    render: () => (<>
      <K>Renders</K>
      <h1>The interaction is based on the car</h1>
      <Shot n="f-car-climate" l={120} t={320} w={628} h={600} cls="ol" alt="Climate, detailed" />
      <Phone n="f-app-doors" l={838} t={320} h={600} alt="App, doors" />
      <ul className="pts" style={{ left: 1204, top: 320, width: 596 }}>
        <li><b>The design team’s CAD</b></li>
        <li><b>A 3D car, as detailed as the hardware can hold</b></li>
        <li><b>Loaded in. Here the assets are stand-ins.</b></li>
      </ul>
    </>),
  }),
  S(10, {
    tone: 'dark', section: 'Task two',
    render: () => (<>
      <K>Task two, the app</K>
      <h1>Three options, one pick</h1>
      <ol className="opts" style={{ left: 120, top: 296, width: 1040 }}>
        <li><span>One</span><b>Platform glass</b><i>Native, but generic. iOS only.</i></li>
        <li><span>Two</span><b>The car’s crystal, copied</b><i>Consistent, but muddy on a phone in daylight.</i></li>
        <li className="pick"><span>Three, my pick</span><b>Crystal, made for the app</b><i>Same source. Finer facets, contrast that holds outdoors.</i></li>
      </ol>
      <Phone n="f-app-glass" l={1360} t={200} h={740} alt="App home, glass" />
      <Go href="#/prototype/app" style={{ left: 120, top: 890 }}>Open the app</Go>
    </>),
  }),
  S(11, {
    tone: 'light', section: 'Making it real',
    render: s => (<>
      <K>Making it real</K>
      <h1>{s.title}</h1>
      <ol className="opts wide" style={{ left: 120, top: 380, width: 1680 }}>
        <li><span>Sign-off</span><b>Brand, HMI, engineering and the VW Group platform team</b></li>
        <li><span>AI</span><b>For assets and pace. The ideas are mine.</b></li>
        <li><span>Next</span><b>Test with real owners</b></li>
      </ol>
    </>),
  }),
  S(12, {
    tone: 'dark', kind: 'close', section: 'Close',
    render: () => (<>
      <div className="bgi dim"><img src={g('bg-inlay')} alt="" /></div>
      <h1>Product and brand should<br />shape each other.</h1>
      <p className="lede">Thank you</p>
    </>),
  }),
  // Appendix, for questions
  {
    tone: 'dark', kind: 'apx', appendix: 'A1', section: 'Appendix', title: 'The light follows the drive mode', time: 'Q&A',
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
    tone: 'light', kind: 'apx', appendix: 'A2', section: 'Appendix', title: 'Both styles, light and dark, on the app', time: 'Q&A',
    notes: ['Solid Light with Chrome Rim, and Facet Field with embossed cards. One system, so they swap without a rebuild.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['sl-app-dark', 'Solid Light, dark'], ['sl-app-sport', 'Solid Light, Sport'], ['sl-app-light', 'Solid Light, light'], ['ff-app-dark', 'Facet Field, dark'], ['ff-app-light', 'Facet Field, light']].map(([n, t], i) => (
        <React.Fragment key={n}><Phone n={n} l={120 + i * 344} t={264} h={600} alt={t} /><div className="cap sm" style={{ left: 120 + i * 344, top: 884 }}><b>{t}</b></div></React.Fragment>
      ))}
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A3', section: 'Appendix', title: 'Ten themes and six patterns, to reach three', time: 'Q&A',
    notes: ['Ten free themes for the car and app landing. Then six surface patterns from the crystal mood board.', 'Kept: Facet Field, Solid Light, Chrome Rim. Dropped: Spectral Edge, Prism Sweep, Cut Glass Tile. Too decorative, or too close to platform glass.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="x-concepts" l={120} t={264} w={820} h={560} pos="0% 0%" alt="Ten concept themes" tag="Ten themes" tagInv />
      <Shot n="x-patterns" l={980} t={264} w={820} h={560} pos="0% 0%" alt="Six surface patterns" tag="Six patterns" tagInv />
      <p className="foot-line">Kept: Facet Field, Solid Light and Chrome Rim.</p>
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A4', section: 'Appendix', title: 'Why not platform glass', time: 'Q&A',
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
  {
    tone: 'dark', kind: 'apx', appendix: 'A5', section: 'Appendix', title: 'System one: parked, driving and edit', time: 'Q&A',
    notes: ['The widget home on system one, black glass. Parked, driving (the car steps back, navigation leads) and edit mode.', 'Run the in-car demo if asked: S for the mode switch, M to change mode.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['b1-parked', 'Parked'], ['b1-driving', 'Driving'], ['b1-edit', 'Edit']].map(([n, t], i) => <Shot key={n} n={n} l={120 + i * 570} t={264} w={540} h={515} cls="ol" alt={t} tag={t} tagInv />)}
      <Go href="./?demo=1#/prototype/in-car" style={{ left: 120, top: 860 }}>Run the in-car demo</Go>
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A6', section: 'Appendix', title: 'The widget library', time: 'Q&A',
    notes: ['Three tiers. Fixed: status, climate, lock. Picked by the owner: the library. Shows up when needed: charging complete, door open, cabin ready, incoming call, low range, a layout from the phone.', 'Three sizes on a four-column grid: 1 x 1, 2 x 1, 2 x 2.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="w-small" l={120} t={236} w={680} h={713} cls="ol" alt="Small widgets" tag="Picked by the owner" tagInv />
      <Shot n="w-ctx" l={840} t={236} w={880} h={711} cls="ol" alt="Contextual widgets" tag="Shows up when needed" tagInv />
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
    <div className="dk" onClick={click} role="group" aria-roledescription="presentation" aria-label="Presentation, 21 slides and an appendix">
      <div className="dk-stage" style={{ transform: `scale(${scale})`, marginLeft: -960 * scale, marginTop: -540 * scale }}>
        {SLIDES.map((x, n) => (
          <section key={n} className={'dk-slide ' + x.tone + (x.kind ? ' k-' + x.kind : '') + (n === i ? ' on' : '')} aria-hidden={n !== i} aria-label={`Slide ${label(n)}: ${x.title}`}>
            <div className={'dk-in ' + (x.kind || '')}>{Math.abs(n - i) <= 1 ? x.render(x) : <PrintOnly>{x.render(x)}</PrintOnly>}</div>
            <div className="dk-foot"><img src={x.tone === 'dark' ? './assets/wings-negative.svg' : './assets/wings-positive.svg'} alt="Bentley" /><span className="sp" /><span className="ey">{label(n)}</span></div>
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
