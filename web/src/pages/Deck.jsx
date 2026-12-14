import React, { useEffect, useState } from 'react'
import '../deck.css'
import { Icon } from '../icons.jsx'
import { checks } from '../directions.js'

// Fourteen slides, 15 minutes, 1920 x 1080, then an appendix for questions.
// The story: the brief, the Brand Book, research, exploration, the design system (light, dark and glass), Bentley Glass, the platform, beyond, how it ships.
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

const SLIDES = [
  {
    tone: 'dark', kind: 'cover', section: 'Introduction', title: 'A design system for the Torcal', time: '0:20',
    notes: ['I’m Jake. Fifteen minutes, then questions.', 'One design system for the car, the app and the web. Then where I’d take it next.'],
    render: () => (<>
      <div className="bgi dim"><img src={g('inlay-photo')} alt="" /></div>
      <K>Senior UX Designer assessment</K>
      <h1>A design system<br />for the Torcal</h1>
      <p className="lede">Car, app and web</p>
      <div className="meta"><span>Jake Rayner</span><span>16 December 2026</span></div>
      <Shot n="w-home" l={1040} t={160} w={760} h={726} cls="ol" alt="In-car home" />
      <Phone n="sl-app-dark" l={930} t={470} h={500} alt="App home" />
    </>),
  },
  {
    tone: 'light', section: 'The brief', title: 'Two tasks', time: '0:50',
    notes: ['Task one: one design system from the Brand Book, with car, app and web screens made from it.', 'Task two: one direction with no constraints.', 'You also asked for the process, the sign-off, a critique and how I used AI. I’ll cover each as we go.'],
    render: s => (<>
      <K>The brief</K>
      <h1>{s.title}</h1>
      <div className="duo" style={{ top: 400 }}>
        <div><span className="num">01</span><p>One design system from the Brand Book, for car, app and web</p></div>
        <div><span className="num">02</span><p>One direction with no constraints</p></div>
      </div>
      <p className="foot-line">Plus the process, the sign-off, a critique and how I used AI.</p>
    </>),
  },
  {
    tone: 'light', section: 'Brand Book', title: 'I started with the Brand Book', time: '1:00',
    notes: ['Step one. I read the Brand Book end to end before drawing anything.', 'Four colours, one typeface, and a voice that is simple, confident and authentic.', 'It is written for print and the web. It is light, flat and square. Nothing in the public book covers an interface in the dark.', 'Brand and product should work hand in hand, so the book steers colour, type and tone, and the product shapes the rest.'],
    render: s => (<>
      <K>01 Brand Book</K>
      <h1>{s.title}</h1>
      <div className="swatches">
        {[['Bentley Green', '#183319', '#183319', '#fff'], ['Heritage White', '#DCD8C0', '#DCD8C0', '#040404'], ['White', '#FFFFFF', '#ffffff', '#040404'], ['Black', '#040404', '#040404', '#fff']].map(([n, hex, bg, fg]) => (
          <div key={n} style={{ background: bg, color: fg }}><b>{n}</b><span>{hex}</span></div>
        ))}
      </div>
      <p className="foot-line">Four colours, one typeface, one voice.</p>
    </>),
  },
  {
    tone: 'light', kind: 's3', section: 'Research', title: 'The Brand Book is light. The car is dark.', time: '1:10',
    notes: ['Step two. I studied the Torcal’s infotainment, and the web and app as they are today.', 'The web follows the Brand Book: white, flat, square. The app follows it loosely and has no dark mode.', 'The car is dark, and it has to be: glare, night driving, the industry standard.', 'The car already speaks glass: shine, blur and light. A different language from the book.', 'That gap is the problem I set out to solve.'],
    render: () => (<>
      <div className="s3-dark" aria-hidden="true" />
      <K>02 Research</K>
      <h1>The Brand Book is light.<br />The car is dark.</h1>
      <Shot n="web-today" l={120} t={400} w={560} h={475} alt="Website today" />
      <Phone n="app-today" l={730} t={400} h={475} alt="App today" />
      <Shot n="car-today" l={1104} t={236} w={670} h={639} cls="ol" alt="In-car display today" />
      <Cap l={120} t={896}>Web</Cap>
      <Cap l={730} t={896}>App</Cap>
      <div className="cap on-dark" style={{ left: 1104, top: 896 }}><b>In-car</b></div>
    </>),
  },
  {
    tone: 'dark', section: 'Exploration', title: 'Ten themes, six patterns, three kept', time: '0:50',
    notes: ['Step three. I never go with the first version.', 'Ten free themes for the car and the app. Then six surface patterns from a crystal mood board.', 'I tested each for contrast and kept three: Facet Field, Solid Light and Chrome Rim.', 'The rest were too decorative, or too close to the glass a phone already gives you.'],
    render: s => (<>
      <K>03 Exploration</K>
      <h1>{s.title}</h1>
      <Shot n="x-concepts" l={120} t={330} w={820} h={560} pos="0% 0%" alt="Ten concept themes" />
      <Shot n="x-patterns" l={980} t={330} w={820} h={560} pos="0% 0%" alt="Six surface patterns" />
    </>),
  },
  {
    tone: 'dark', section: 'The design system', title: 'Light, dark and glass', time: '2:10',
    notes: ['One design system, three modes, serving two experiences.', 'Brand is choosing a Bentley: the brochure, the website, the configurator. Vehicle is owning one: the car, the app, the watch.', 'Light is the Brand Book as it stands. Dark is the same system for the car. Glass is the new direction.', 'Live, about 90 seconds: Colour, Drive Modes, In-Car Components. Every colour is labelled Brand Book or proposal, and every text pair passes AA.', 'Light was the easy part. Defining dark was the hard part.'],
    render: s => (<>
      <K>The design system</K>
      <h1>{s.title}</h1>
      {[['ds1-colour', 'Light', 'The Brand Book, as it stands'], ['b1-parked', 'Dark', 'The same system, for the car'], ['w-home', 'Glass', 'Dark first, lit by the drive mode']].map(([n, h, t], i) => (
        <div key={h} className="trio" style={{ left: 120 + i * 570 }}>
          <div className="win"><img src={g(n)} alt={h} /></div>
          <b>{h}</b><span>{t}</span>
        </div>
      ))}
      <Go href="#/foundations/colour" style={{ left: 120, top: 890 }}>Open light and dark</Go>
      <Go href="./solid.html" style={{ left: 470, top: 890 }}>Open Bentley Glass</Go>
    </>),
  },
  {
    tone: 'dark', section: 'Light and dark', title: 'It works. In the dark, it falls flat.', time: '1:10',
    notes: ['These are the task one screens: car, app in light and dark, and web. One set of tokens and components.', 'It works. One system, every platform, AA everywhere.', 'But a straight dark version of the brand is white on black. It goes flat, and the car and the brand still look like two families.', 'That is the case for glass.'],
    render: s => (<>
      <K>Light and dark</K>
      <h1>{s.title}</h1>
      <Shot n="b1-parked" l={120} t={330} w={540} h={515} cls="ol" alt="In-car home, dark" />
      <Phone n="app-today" l={700} t={330} h={515} alt="App, light" />
      <Phone n="app-dark" l={965} t={330} h={515} alt="App, dark" />
      <Shot n="web-torcal" l={1240} t={330} w={560} h={515} pos="0% 0%" cls="bleed" alt="Web, the Torcal range" />
      <Cap l={120} t={866}>In-car</Cap>
      <Cap l={700} t={866}>App</Cap>
      <Cap l={1240} t={866}>Web</Cap>
    </>),
  },
  {
    tone: 'dark', kind: 'hero', section: 'Bentley Glass', title: 'Glass, lit from within', time: '1:20',
    notes: ['My recommendation: design around dark first, then make a light equivalent for the app and the web.', 'The light comes from the car itself: the crystal inlays in the doors, and the Torcal’s screens, made by filming light through hand-cut crystal.', 'So the material is Bentley’s own. It looks the same on iOS, Android and the head unit.', 'In reality I’d shoot real crystal in a darkroom and build the surfaces from that.', 'Live, about 60 seconds: change the drive mode, then dark and light.'],
    render: s => (<>
      <div className="bgi"><img src={g('inlay-photo')} alt="The crystal inlay lighting in the Torcal" /></div>
      <K>Bentley Glass</K>
      <h1>{s.title}</h1>
      <p className="lede">The light comes from the car’s own crystal.</p>
      <Go href="./solid.html" style={{ left: 120, top: 850 }}>Open Bentley Glass</Go>
    </>),
  },
  {
    tone: 'dark', section: 'Bentley Glass', title: 'The same home, car and phone', time: '1:30',
    notes: ['The car is the focal point. Its hotspots, the charge port, doors and boot, are the controls.', 'Parked, you get up to four widgets. Driving, the car steps back and navigation leads.', 'The phone shows the same car and the same widgets in the same order, so the two read as one family.', 'Climate is status only. The controls stay physical.'],
    render: s => (<>
      <K>Bentley Glass</K>
      <h1>{s.title}</h1>
      <Shot n="w-home" l={120} t={310} w={670} h={640} cls="ol" alt="In-car home, Bentley Glass" />
      <Phone n="sl-app-dark" l={850} t={310} h={640} alt="App home, Bentley Glass" />
      <ul className="pts" style={{ left: 1260, top: 330, width: 540 }}>
        <li><b>The car leads</b>Its hotspots are the controls</li>
        <li><b>Parked and driving</b>On the move, navigation takes over</li>
        <li><b>The same on the phone</b>Same widgets, same order</li>
      </ul>
    </>),
  },
  {
    tone: 'dark', section: 'Bentley Glass', title: 'Yours to arrange, ready before you are', time: '1:20',
    notes: ['Tap and hold to rearrange, as you would on a phone: lift, drag, drop, or add from a library in three sizes.', 'You can do it from the sofa on your phone, and the layout is waiting in the car.', 'Prepare my Torcal: pick a time and a mood. Cabin, scent, crystal light, seat and drive mode are set before you get in.', 'Ask Bentley is one assistant in the car and the app. Voice first in the car, tap first on the phone.'],
    render: s => (<>
      <K>Bentley Glass</K>
      <h1>{s.title}</h1>
      <Shot n="w-edit" l={120} t={330} w={540} h={515} cls="ol" alt="Hold to edit the home screen" />
      <Shot n="w-drag" l={690} t={330} w={540} h={515} cls="ol" alt="Drag a widget to move it" />
      <Shot n="w-prepare" l={1260} t={330} w={540} h={515} pos="center" cls="ol" alt="Prepare my Torcal" />
      <Cap l={120} t={866}>Hold to edit</Cap>
      <Cap l={690} t={866}>Drag to move</Cap>
      <Cap l={1260} t={866}>Prepare my Torcal</Cap>
    </>),
  },
  {
    tone: 'dark', section: 'The platform', title: 'Share the platform. Own the feel.', time: '1:10',
    notes: ['A frank point. The Torcal is widely reported to share its platform with Porsche, inside the Volkswagen Group.', 'Porsche’s design system and infotainment are very good. I’d use what is shared and own what makes it a Bentley.', 'Two versions, for car and app: platform-led on the shared start screen, or Bentley-led with more freedom.', 'Platform-led is faster and gets shared updates. Bentley-led is more distinct and more to maintain.', 'The aim: Bentley at the table with Porsche as a partner on UX, not a reskin at the end.'],
    render: s => (<>
      <K>The platform</K>
      <h1>{s.title}</h1>
      <div className="co" style={{ left: 120, top: 380, width: 1100 }}>
        <div className="rc"><h3>Carry over</h3><ul>{['Operating system and apps', 'Maps, voice and services', 'Safety-critical controls'].map(t => <li key={t}>{t}</li>)}</ul></div>
        <div className="rc"><h3>Make it Bentley</h3><ul>{['Material and light', 'Curation and drive modes', 'The car and its scene'].map(t => <li key={t}>{t}</li>)}</ul></div>
      </div>
      <figure className="vcard" style={{ left: 1300, top: 380, width: 500 }}><Ph title="Platform-led home" sub="Design to come" /></figure>
      <p className="foot-line">A partner on the shared system, not a reskin at the end.</p>
    </>),
  },
  {
    tone: 'dark', section: 'Beyond', title: 'Three directions from here', time: '0:50',
    notes: ['Three directions I’d explore next.', 'Crystal light: the background lit like the door inlays, in the drive mode colour.', 'Faceted calm: flat cards raised from a faceted field. Quiet and tactile, strongest in light mode.', 'The Bentley companion: an assistant with a crystal form, the same in the car and the app. A nod to the EXP 100 GT.', 'After that: the configurator, Apple Watch, phone widgets and Vision Pro.'],
    render: s => (<>
      <K>Beyond</K>
      <h1>{s.title}</h1>
      {[['bg-inlay', 'Crystal light'], ['ff-car-dark', 'Faceted calm'], [null, 'The Bentley companion']].map(([img, h], i) => (
        <div key={h} className="trio tall" style={{ left: 120 + i * 570 }}>
          <div className="win">{img ? <img src={g(img)} alt={h} /> : <Ph title="Crystal assistant" sub="Design to come" />}</div>
          <b>{h}</b>
        </div>
      ))}
    </>),
  },
  {
    tone: 'light', section: 'Making it real', title: 'How it ships', time: '1:00',
    notes: ['One 3D car from CAD: the same real-time model in the configurator, the app and the car. You can turn it and touch it.', 'A performance budget: frame rate, latency and resolution on the head unit. Blur and real-time 3D cost processing power, so there is a static fallback.', 'Prototype and test: in-car and app prototypes, with owners in a driving simulator.', 'Sign-off: Brand, HMI and engineering, then the Group and Porsche for anything shared.', 'AI helped with assets, batch work and pace. The ideas and the decisions are mine.', 'With more time: a simulator study, and a light theme for every drive mode.'],
    render: s => (<>
      <K>Making it real</K>
      <h1>{s.title}</h1>
      <div className="s8-cols" style={{ top: 400 }}>
        {[['One 3D car', 'One real-time model from CAD, in the configurator, app and car'], ['A performance budget', 'Frame rate, latency, and a static fallback'], ['Prototype and test', 'With owners, in a driving simulator'], ['Sign-off', 'Brand, HMI, engineering and the Group']].map(([h, t]) => (
          <div key={h} className="rc"><h3>{h}</h3><p>{t}</p></div>
        ))}
      </div>
      <p className="foot-line">AI for assets and pace. The ideas are mine.</p>
    </>),
  },
  {
    tone: 'dark', kind: 'close', section: 'Close', title: 'Product and brand should shape each other', time: '0:20',
    notes: ['The interface is where most owners meet the brand, every day.', 'So product and brand should shape each other. Thank you. I’d love your questions.'],
    render: () => (<>
      <div className="bgi dim"><img src={g('bg-inlay')} alt="" /></div>
      <h1>Product and brand should<br />shape each other.</h1>
      <p className="lede">Thank you</p>
    </>),
  },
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
    <div className="dk" onClick={click} role="group" aria-roledescription="presentation" aria-label="Presentation, fourteen slides and an appendix">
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
