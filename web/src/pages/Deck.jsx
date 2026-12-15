import React, { useEffect, useState } from 'react'
import '../deck.css'
import { Icon } from '../icons.jsx'
import { checks } from '../directions.js'
import { SCRIPT, notesFor } from '../deck-script.js'

// Thirteen talking points over thirty slides, 15 minutes, 1920 x 1080, then an appendix for questions. The script lives in ../deck-script.js.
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
// P(beat, from, to, slide): one talking point from ../deck-script.js can run over two or three slides.
// Each slide carries its own lines of the script as notes, and its share of the beat's time. Demo and check lines sit on the beat's last slide.
const secs = t => { const [m, s] = t.split(':').map(Number); return m * 60 + s }
const mmss = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`
const wc = a => a.join(' ').split(/\s+/).filter(Boolean).length
const P = (i, a, b, o) => {
  const s = SCRIPT[i], n = s.say.length, end = b == null ? n : b, last = end >= n
  const tot = secs(s.time), all = wc(s.say), at = k => Math.round(tot * wc(s.say.slice(0, k)) / all / 5) * 5
  const t = (last ? tot : at(end)) - at(a)
  const notes = [...s.say.slice(a, end), ...(last && s.demo ? ['DEMO: ' + s.demo] : []), ...(last ? (s.check || []).map(c => 'CHECK: ' + c) : [])]
  return { title: s.title, beat: i, time: mmss(t), notes, ...o }
}
const Trio = ({ items, tall, top }) => items.map(([n, h, sub], i) => (
  <div key={h} className={'trio' + (tall ? ' tall' : '')} style={{ left: 120 + i * 570, top }}>
    <div className="win"><img src={g(n)} alt={h} decoding="async" /></div>
    <b>{h}</b>{sub && <span>{sub}</span>}
  </div>
))
// a chain of steps left to right, each with a picture, joined by an arrow
const Chain = ({ items, top = 330, h = 330 }) => (
  <ol className="chain" style={{ top, gridTemplateColumns: `repeat(${items.length}, 1fr)` }}>
    {items.map(([n, b, sub], k) => (
      <li key={b}>
        <div className="win" style={{ height: h }}><img src={g(n)} alt={b} decoding="async" /></div>
        <span className="ey">{String(k + 1).padStart(2, '0')}</span><b>{b}</b>{sub && <span>{sub}</span>}
        {k < items.length - 1 && <i className="arw"><Icon name="arrowRight" size={24} /></i>}
      </li>
    ))}
  </ol>
)

const SLIDES = [
  // 1. Bentley Design System
  P(0, 0, 1, {
    tone: 'dark', kind: 'cover', section: 'Introduction',
    render: () => (<>
      <div className="bgi dim"><img src={g('f-dash')} alt="" /></div>
      <K>Senior UX Designer assessment</K>
      <h1>Bentley<br />Design System</h1>
      <p className="lede">Car, app and web</p>
      <div className="meta"><span>Jake Rayner</span><span>16 December 2026</span></div>
    </>),
  }),
  P(0, 1, 2, {
    tone: 'dark', section: 'Introduction',
    render: () => (<>
      <K>2018 to 2021, the first UX Playbook</K>
      <div className="pull" style={{ top: 330 }}>
        <div><span className="ey">Brand</span><b>The brand playbook</b><span>Light</span></div>
        <i className="gap" aria-hidden="true"><Icon name="back" size={64} /><Icon name="arrowRight" size={64} /></i>
        <div><span className="ey">Product</span><b>The in-car UI</b><span>Dark</span></div>
      </div>
      <p className="foot-line" style={{ top: 760 }}>Always pulling in different directions.</p>
    </>),
  }),
  P(0, 2, null, {
    tone: 'dark', section: 'Introduction',
    render: () => (<>
      <K>Two parts</K>
      <h1>Closing the gap</h1>
      <div className="parts">
        <div><div className="win"><img src={g('f-car-glass')} alt="" /></div><span className="ey">Part one</span><b>The design system, and the screens from it</b></div>
        <div><div className="win"><img src={g('f-idea-dials')} alt="" /></div><span className="ey">Part two</span><b>Future design direction</b></div>
      </div>
    </>),
  }),

  // 2. The ask
  P(1, 0, 1, {
    tone: 'light', section: 'The ask',
    render: () => (<>
      <K>The ask</K>
      <h1>One system, three screens, one concept</h1>
      <ol className="opts wide" style={{ left: 120, top: 400, width: 1680 }}>
        <li><span>Design system</span><b>Car, web and mobile</b><i>Aligned to the Bentley Brand Book</i></li>
        <li><span>Task one</span><b>Three screens</b><i>In-car home, app landing page, web page</i></li>
        <li><span>Task two</span><b>A concept</b><i>From scratch</i></li>
      </ol>
    </>),
  }),
  P(1, 1, null, {
    tone: 'light', section: 'The ask',
    render: () => (<>
      <K>How I approached it</K>
      <h1>Discovery before Figma</h1>
      <Chain top={320} h={300} items={[['s-colour-light', 'Read the Brand Book', 'The fundamentals'], ['car-today', 'Audit the estate', 'Web, app and the Torcal'], ['x-concepts', 'Explore', 'Several directions'], ['f-car-glass', 'Pick', 'And say why']]} />
    </>),
  }),

  // 3. The gap today
  P(2, 0, 3, {
    tone: 'light', kind: 's3', section: 'The gap',
    render: () => (<>
      <div className="s3-dark" aria-hidden="true" />
      <K>The gap today</K>
      <h1>Light on the web.<br />Dark in the car.</h1>
      <Shot n="web-today" l={120} t={400} w={560} h={475} alt="Website today" />
      <Phone n="app-today" l={730} t={400} h={475} alt="App today" />
      <Shot n="car-today" l={1104} t={236} w={670} h={639} cls="ol" alt="In-car display today" />
      <Cap l={120} t={896}>The web</Cap>
      <div className="cap" style={{ left: 730, top: 896 }}><b>The app</b><span>No dark mode</span></div>
      <div className="cap on-dark" style={{ left: 1104, top: 896 }}><b>The car</b></div>
    </>),
  }),
  P(2, 3, null, {
    tone: 'dark', section: 'The gap',
    render: () => (<>
      <K>Where to draw the alignment</K>
      <h1>Light is easy. Dark is the hard part.</h1>
      <Shot n="f-car-light" l={120} t={320} w={820} h={620} cls="ol" pos="center" alt="Light, straight from the Brand Book" tag="Light, from the Brand Book" tagInv />
      <Shot n="f-car-glass" l={980} t={320} w={820} h={620} cls="ol" pos="center" alt="Dark, designed rather than inverted" tag="Dark, designed, not inverted" tagInv />
    </>),
  }),

  // 4. One design system, three themes
  P(3, 0, 2, {
    tone: 'dark', section: 'The answer',
    render: () => (<>
      <K>The answer</K>
      <h1>One design system, three themes</h1>
      <div className="layers" style={{ top: 330 }}>
        <div className="th l"><b>Light</b><span>Web and app</span><i>Straight from the Brand Book</i></div>
        <div className="th d"><b>Dark</b><span>App, and the darker parts of the web</span></div>
        <div className="th g"><b>Glass</b><span>The car</span><i>Dark only</i></div>
        <div className="base"><span className="ey">One shared system</span><b>Variables, type, colour roles, icons, grid, behaviour</b></div>
      </div>
    </>),
  }),
  P(3, 2, 4, {
    tone: 'dark', section: 'The answer',
    render: () => (<>
      <K>Optimised per platform</K>
      <h1>Each platform gets its own theme</h1>
      <Trio items={[['f-car-light', 'Light'], ['f-car-dark', 'Dark'], ['f-car-glass', 'Glass']]} />
    </>),
  }),
  P(3, 4, null, {
    tone: 'dark', section: 'The answer',
    render: () => (<>
      <K>The brand carries through</K>
      <h1>Same type, same icons, same green</h1>
      <Phone n="f-app-light" l={300} t={290} h={660} alt="App, light" />
      <Phone n="f-app-dark" l={810} t={290} h={660} alt="App, dark" />
      <Phone n="f-app-glass" l={1320} t={290} h={660} alt="App, glass" />
    </>),
  }),

  // 5. The design system
  P(4, 0, 2, {
    tone: 'dark', section: 'The design system',
    render: () => (<>
      <K>The design system</K>
      <h1>Everything in one place</h1>
      <Trio items={[['s-home-light', 'Light'], ['s-home-dark', 'Dark'], ['s-home-glass', 'Glass']]} />
      <p className="foot-line">Code and Figma, side by side.</p>
    </>),
  }),
  P(4, 2, 3, {
    tone: 'dark', section: 'The design system',
    render: () => (<>
      <K>Fundamentals first</K>
      <h1>A big box of Lego bricks</h1>
      <Chain top={320} h={300} items={[['s-colour-light', 'Variables'], ['f-btn-glass', 'Controls'], ['s-widgets-glass', 'Components'], ['f-car-glass', 'Screens']]} />
    </>),
  }),
  P(4, 3, null, {
    tone: 'dark', section: 'The design system',
    render: () => (<>
      <K>A two-way street</K>
      <h1>The people who use it maintain it</h1>
      <Trio items={[['f-btn-light', 'Light'], ['f-btn-dark', 'Dark'], ['f-btn-glass', 'Glass']]} />
      <p className="foot-line">Audited against the Brand Book, then fixed.</p>
      <Go href="#/" style={{ left: 1380, top: 872 }}>Open the design system</Go>
    </>),
  }),

  // 6. Task one: the screens
  P(5, 0, 2, {
    tone: 'dark', section: 'Task one',
    render: () => (<>
      <K>Task one, the in-car home</K>
      <h1>The car at the centre</h1>
      <Shot n="f-car-glass" l={120} t={290} w={880} h={660} cls="ol" pos="center" alt="In-car home" />
      <ul className="pts" style={{ left: 1080, top: 300, width: 720 }}>
        <li><b>Navigation</b></li>
        <li><b>Range</b></li>
        <li><b>What’s playing</b></li>
        <li><b>Ask Bentley</b></li>
        <li><b>Climate as status. The controls are physical.</b></li>
      </ul>
    </>),
  }),
  P(5, 2, 3, {
    tone: 'dark', section: 'Task one',
    render: () => (<>
      <K>Technology has to add value</K>
      <h1 style={{ whiteSpace: 'normal', width: 560 }}>Calm, not crowded</h1>
      <Shot n="f-comfort" l={760} t={110} w={1040} h={850} cls="ol" pos="center" alt="In-car home, Comfort" />
    </>),
  }),
  P(5, 3, null, {
    tone: 'dark', section: 'Task one',
    render: () => (<>
      <K>Task one, the app and the web</K>
      <h1>The same components</h1>
      <Phone n="f-app-glass" l={120} t={290} h={620} alt="App landing page" />
      <Shot n="f-web-torcal" l={500} t={290} w={1300} h={620} cls="ol" alt="Web page" />
      <Go href="./?demo=1#/prototype/in-car" style={{ left: 500, top: 930 }}>The car</Go>
      <Go href="#/prototype/app" style={{ left: 760, top: 930 }}>The app</Go>
      <Go href="#/prototype/web" style={{ left: 1020, top: 930 }}>The web</Go>
    </>),
  }),

  // 7. Customise the content, not the brand
  P(6, 0, 3, {
    tone: 'dark', section: 'Task one',
    render: () => (<>
      <K>Customisation</K>
      <h1>Customise the content, not the brand</h1>
      <Shot n="f-car-edit" l={120} t={320} w={820} h={620} cls="ol" pos="center" alt="Edit widgets" tag="Add, remove, reorder" tagInv />
      <Shot n="f-car-sport" l={980} t={320} w={820} h={620} cls="ol" pos="center" alt="Sport drive mode" tag="The light follows the drive mode" tagInv />
    </>),
  }),
  P(6, 3, null, {
    tone: 'dark', section: 'Task one',
    render: () => (<>
      <K>The shared platform</K>
      <h1>A partner, not a reskin</h1>
      <div className="nest" style={{ top: 320 }}>
        <span className="ey">Bentley container</span>
        <div className="in"><span className="ey">VW Group app</span><b>Uses our variables</b><i>Type, colour, surfaces, motion</i></div>
      </div>
      <Shot n="s-widgets-glass" l={1080} t={320} w={720} h={560} cls="ol" pos="left top" alt="Widgets in the Bentley container" />
    </>),
  }),

  // 8. Future design direction
  P(7, 0, 1, {
    tone: 'dark', kind: 'say', section: 'Part two',
    render: () => (<>
      <div className="bgi"><img src={g('bg-inlay')} alt="" /></div>
      <K>Part two</K>
      <h1>Future design direction</h1>
      <p className="lede">My honest view</p>
    </>),
  }),
  P(7, 1, 2, {
    tone: 'dark', section: 'Part two',
    render: () => (<>
      <K>One step further</K>
      <h1>Dark leads, on every platform</h1>
      <div className="rows" style={{ top: 300 }}>
        <span className="ey">Today</span>
        <Shot n="ff-web-light" w={560} h={290} alt="Web, light" /><Phone n="ff-app-light" h={290} alt="App, light" /><Shot n="f-car-glass" w={304} h={290} cls="ol" pos="center" alt="Car, glass" />
        <span className="ey">Next</span>
        <Shot n="ff-web-dark" w={560} h={290} cls="ol" alt="Web, dark" /><Phone n="ff-app-dark" h={290} alt="App, dark" /><Shot n="f-car-glass" w={304} h={290} cls="ol" pos="center" alt="Car, glass" />
      </div>
      <p className="foot-line" style={{ left: 1400, top: 330, width: 400, whiteSpace: 'normal' }}>With a light equivalent for the app and the web, where it’s needed.</p>
    </>),
  }),
  P(7, 2, null, {
    tone: 'dark', section: 'Part two',
    render: () => (<>
      <K>Both ways</K>
      <h1>Product shapes the brand, too</h1>
      <div className="duo" style={{ top: 360 }}>
        <div><span className="num">Brand to product</span><p>Colour, type and tone</p></div>
        <div><span className="num">Product to brand</span><p>The visual treatment</p></div>
      </div>
      <p className="foot-line" style={{ top: 800 }}>With the brand team, not around them.</p>
    </>),
  }),

  // 9. Glass, and the knurled effect
  P(8, 0, 2, {
    tone: 'dark', section: 'Part two',
    render: () => (<>
      <K>The material</K>
      <h1>Cut, not frosted</h1>
      <Trio items={[['f-ask-default', 'Ask Bentley'], ['f-ask-listen', 'Listening'], ['f-ask-reply', 'Answering']]} />
    </>),
  }),
  P(8, 2, null, {
    tone: 'dark', section: 'Part two',
    render: () => (<>
      <K>The knurled effect, from the cabin</K>
      <h1>In the dials and in the light</h1>
      <Trio tall items={[['f-idea-dials', 'Dials'], ['f-idea-wall', 'Light'], ['f-idea-detox2', 'Fewer, finer things']]} />
    </>),
  }),

  // 10. Renders
  P(9, 0, 1, {
    tone: 'dark', section: 'Part two',
    render: () => (<>
      <K>Renders</K>
      <h1>The interaction is the car</h1>
      <Shot n="f-car-climate2" l={120} t={300} w={1040} h={640} cls="ol" pos="center" alt="Aim the air" tag="Aim the air" tagInv />
      <Phone n="f-app-doors" l={1220} t={300} h={640} alt="Open a door" tag="Open a door" tagInv />
    </>),
  }),
  P(9, 1, null, {
    tone: 'dark', section: 'Part two',
    render: () => (<>
      <K>From CAD to the screen</K>
      <h1>As detailed as the hardware can hold</h1>
      <Shot n="f-charge" l={120} t={300} w={1040} h={640} cls="ol" pos="center" alt="Charging, in the car" />
      <Phone n="f-app-charge" l={1220} t={300} h={640} alt="Charging, in the app" />
      <p className="cap sm" style={{ left: 1560, top: 300, width: 240 }}>Stand-in renders here. The real 3D car in real life.</p>
    </>),
  }),

  // 11. Task two: three options, one pick
  P(10, 0, 4, {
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
    </>),
  }),
  P(10, 4, null, {
    tone: 'dark', section: 'Task two',
    render: () => (<>
      <K>Option three</K>
      <h1>A material Bentley owns</h1>
      <Phone n="f-app-askdef" l={120} t={290} h={600} alt="Ask Bentley in the app" />
      <Phone n="f-app-ask" l={530} t={290} h={600} alt="Listening" />
      <Phone n="f-app-reply" l={940} t={290} h={600} alt="Answering" />
      <Phone n="f-app-charge" l={1350} t={290} h={600} alt="Charging" />
      <Go href="#/prototype/app" style={{ left: 120, top: 912 }}>Open the app</Go>
    </>),
  }),

  // 12. Making it real
  P(11, 0, 1, {
    tone: 'light', section: 'Making it real',
    render: () => (<>
      <K>Making it real</K>
      <h1>One shared language</h1>
      <div className="hub" style={{ top: 360 }}>
        <b>Brand</b><b>HMI</b><b>Engineering</b><b>VW Group platform</b>
        <div className="bar"><span className="ey">Sign-off through</span><strong>The design system</strong></div>
      </div>
    </>),
  }),
  P(11, 1, null, {
    tone: 'light', section: 'Making it real',
    render: () => (<>
      <K>Making it real</K>
      <h1>AI for pace. The ideas are mine.</h1>
      <ol className="opts wide" style={{ left: 120, top: 400, width: 1680 }}>
        <li><span>AI</span><b>Assets, batch work, automation</b><i>Not ideas or creative direction</i></li>
        <li><span>Next</span><b>Test with real owners</b><i>And shoot capture room surfaces</i></li>
        <li><span>Then</span><b>Light themes and motion</b><i>For every drive mode</i></li>
      </ol>
    </>),
  }),

  // 13. Close
  P(12, 0, null, {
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
    <div className="dk" onClick={click} role="group" aria-roledescription="presentation" aria-label="Presentation, 30 slides and an appendix">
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
