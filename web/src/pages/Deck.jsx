import React, { useEffect, useState } from 'react'
import '../deck.css'
import { Icon } from '../icons.jsx'
import { checks } from '../directions.js'

// Eleven slides, 15 minutes, 1920 x 1080, then an appendix for questions.
// The story runs in three acts, shown top right: today (the brand book system), the new direction (Bentley Glass), beyond.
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

const ACTS = ['Today', 'The new direction', 'Beyond']

const SLIDES = [
  {
    tone: 'dark', kind: 'cover', section: 'Introduction', title: 'One Bentley, every screen', time: '0:20',
    notes: ['Name, role, 15 minutes, questions after.', 'One line: a design system for car, app and web, then where I would take it next.'],
    render: () => (<>
      <span className="ey top">Senior UX Designer assessment</span>
      <h1>One Bentley,<br />every screen</h1>
      <div className="meta ey"><span>Jake Rayner</span><span>16 December 2026</span></div>
      <Shot n="w-home" l={1000} t={110} w={860} h={821} cls="ol" alt="In-car home, Bentley Glass, Comfort" />
      <Phone n="sl-app-dark" l={860} t={440} h={516} alt="App home, Bentley Glass, dark" />
    </>),
  },
  {
    tone: 'light', section: 'The ask', title: 'The ask, and how I worked', time: '1:10',
    notes: ['Task 1: one design system from the brand book, and car, app and web screens from it.', 'Task 2: one unconstrained direction, free of the brand book.', 'Also asked: sign-off across teams, critique, how I used AI, what I would improve.', 'Product and brand work hand in hand. The brand book steers the ethos, colour and type. The product shapes the rest.', 'Never one version straight out: discover, explore several, test, review, refine.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s2-asks">
        <div><span className="ey">Task 1</span><p>One design system from the brand book, with car, app and web screens</p></div>
        <div><span className="ey">Task 2</span><p>One direction, unconstrained</p></div>
        <div><span className="ey">Also</span><p>Sign-off across teams, critique, AI use, what I’d improve</p></div>
      </div>
      <div className="s2-proc">
        {[
          ['Discover', 'p-discover', 'Brand book, today’s web, app and car, benchmarks', 'With owners and the brand team'],
          ['Explore', 'p-explore', 'Ten themes, six surface patterns', 'Hand in hand with brand'],
          ['Test', 'p-test', 'Contrast measured on every surface', 'Owners, in a simulator'],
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
    tone: 'light', kind: 's3', act: 0, section: 'The problem', title: 'The brand book is light. The car is dark.', time: '1:20',
    notes: ['The brand book and the web are white, flat and square. The app follows it loosely and has no dark mode.', 'The car will not go light any time soon: glare, night driving, the industry standard.', 'The car already speaks glass: shine, blur, refraction. A different language to the brand book.', 'A straight dark version of the brand is white on black. It goes flat and generic, which is not where the industry or the Torcal is heading.', 'From my time at Bentley: the playbook and the in-car UI always pulled in different directions.'],
    render: () => (<>
      <div className="s3-dark" aria-hidden="true" />
      <h1>The brand book is light.<br />The car is dark.</h1>
      <Shot n="web-today" l={120} t={330} w={600} h={509} alt="Website today" tag="Light, flat and square" />
      <Phone n="app-today" l={756} t={330} h={509} alt="App today" tag="No dark mode" />
      <Shot n="car-today" l={1104} t={190} w={696} h={664} cls="ol" alt="In-car display today" tag="Dark glass" tagInv />
      <div className="cap" style={{ left: 120, top: 866 }}><b>Web</b><span>Follows the brand book</span></div>
      <div className="cap" style={{ left: 756, top: 866 }}><b>App</b><span>Follows it loosely</span></div>
      <div className="cap on-dark" style={{ left: 1104, top: 872 }}><b>In-car</b><span>A different language</span></div>
    </>),
  },
  {
    tone: 'light', act: 0, section: 'The idea', title: 'Two experiences, one system', time: '0:40',
    notes: ['Not split by touch point. Split by experience.', 'Brand is choosing a Bentley: the brochure, the website, the configurator.', 'Vehicle is owning one: the HMI and Kombi, the connected car app, the watch, the widgets on the phone.', 'One design system serves both, in three modes: Light, Dark and Glass. Any mode works in either experience.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <p className="sub" style={{ marginBottom: 24 }}>Split by experience, not by touch point</p>
      <div className="s2-asks">
        <div><span className="ey">Brand</span><p>Choosing a Bentley: the brochure, the website, the configurator</p></div>
        <div><span className="ey">Vehicle</span><p>Owning one: the HMI and Kombi, the connected car app, the watch, the widgets on the phone</p></div>
        <div><span className="ey">Modes</span><p>Light, Dark and Glass, in either experience</p></div>
      </div>
      <Shot n="web-torcal" l={120} t={580} w={600} h={338} pos="0% 0%" cls="bleed" alt="The website, the Torcal range" tag="Brand" />
      <Shot n="b1-parked" l={810} t={580} w={354} h={338} cls="ol" alt="In-car home" tag="Vehicle" tagInv />
      <Phone n="app-dark" l={1200} t={580} h={338} alt="Connected car app, dark" />
    </>),
  },
  {
    tone: 'light', act: 0, section: 'System one', title: 'System one: built from the brand book', time: '2:00',
    notes: ['Task 1, done by the book: brand colours, type and ethos turned into tokens and components.', 'Live, about 90 s. Colour, then Drive Modes (light and dark), then In-Car Components, then Examples.', 'Every colour token is labelled brand book or proposal. Every text pair passes AA in every mode.', 'Building the light version is easy. Defining dark is the hard part.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <p className="sub">Brand book colour, type and ethos, as tokens and components for car, app and web, light and dark</p>
      <Shot n="ds1-colour" l={120} t={300} w={840} h={525} alt="Design system one, colour" tag="Foundations" />
      <Shot n="ds1-modes" l={990} t={300} w={405} h={253} alt="Design system one, drive modes" tag="Drive modes" />
      <Shot n="ds1-widgets" l={990} t={572} w={405} h={253} alt="Design system one, in-car widgets" tag="In-car components" />
      <ul className="pts" style={{ left: 1435, top: 300, width: 365 }}>
        <li><b>Foundations</b>Colour, type, layout, motion, icons</li>
        <li><b>Shared components</b>One set for every platform</li>
        <li><b>Per platform</b>In-car, app, web, configurator</li>
        <li><b>Every mode</b>Light and dark, AA throughout</li>
      </ul>
      <Go href="#/foundations/colour" style={{ left: 120, top: 868 }}>Open system one</Go>
    </>),
  },
  {
    tone: 'dark', act: 0, section: 'System one', title: 'What system one makes', time: '1:20',
    notes: ['Task 1 screens: in-car home, app landing light and dark, web page. All from the same tokens and components.', 'It works: one system, every platform, AA everywhere.', 'But dark is white on black. It goes flat, and the car and the brand still look like two families.', 'That is the case for system two.', 'If asked: the widget home parked, driving and in edit mode is appendix A5.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="b1-parked" l={120} t={236} w={540} h={515} cls="ol" alt="In-car home on system one" tag="In-car" tagInv />
      <Phone n="app-today" l={696} t={236} h={515} alt="App landing, light" tag="App" />
      <Phone n="app-dark" l={957} t={236} h={515} alt="App landing, dark" />
      <Shot n="web-torcal" l={1230} t={236} w={570} h={515} pos="0% 0%" cls="bleed" alt="Web page, the Torcal range" tag="Web" />
      <div className="vrd" style={{ left: 120, top: 790, width: 1680 }}>
        <div><span className="ey">Works</span><p>One system, every platform, AA everywhere</p></div>
        <div><span className="ey">Falls short</span><p>Dark is white on black, so it goes flat. Car and brand still look like two families.</p></div>
      </div>
    </>),
  },
  {
    tone: 'dark', kind: 's6', act: 1, section: 'System two', title: 'System two: Bentley Glass', time: '2:00',
    notes: ['My recommendation: align everything around dark, then make a light equivalent for app and web where needed.', 'One style for car, app and web. No platform split. Lit by the drive mode.', 'The light comes from the car itself: the crystal inlays in the doors, and the Torcal screens made by filming light through Cumbria Crystal.', 'In reality: shoot real crystal in a capture room and a darkroom, and rebuild the surfaces as interface materials.', 'Bentley-owned, so it is the same on iOS, Android and the head unit. Platform glass is iOS only.', 'Live, about 90 s: switch the drive mode, then dark and light.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <p className="sub">Dark first, with a light equivalent for app and web. Frosted blocks lit from within by the drive mode.</p>
      <Shot n="ds2-home" l={120} t={300} w={880} h={550} cls="ol" alt="Bentley Glass Design System" tag="Bentley Glass Design System" tagInv />
      <Shot n="inlay-photo" l={1040} t={300} w={760} h={436} cls="ol" alt="The crystal inlay lighting in the car" tag="Where the light comes from" tagInv />
      <ul className="pts" style={{ left: 1040, top: 766, width: 760 }}>
        <li>Captured from real crystal, not drawn</li>
        <li>The same on iOS, Android and the head unit</li>
      </ul>
      <Go href="./solid.html" style={{ left: 120, top: 880 }}>Open system two</Go>
    </>),
  },
  {
    tone: 'dark', act: 1, section: 'System two', title: 'One car, the same widgets', time: '1:45',
    notes: ['The car is the focal point. Its hotspots (charge port, doors, boot) are the controls.', 'Parked: up to four widgets. Driving: the car shrinks, navigation and media lead.', 'The app shows the same car and the same widgets in the same order, so the two read as one family.', 'Climate is status only. The controls stay physical.', 'Customisation: content yes, brand no, apart from Curation moods.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="w-home" l={120} t={236} w={720} h={687} cls="ol" alt="In-car home, Bentley Glass" tag="In-car home" tagInv />
      <Phone n="sl-app-dark" l={880} t={236} h={687} alt="App home, Bentley Glass" tag="App home" tagInv />
      <ul className="pts" style={{ left: 1260, top: 236, width: 540 }}>
        <li><b>The car is the focus</b>Its hotspots are the controls</li>
        <li><b>Parked and driving</b>Driving, the car shrinks and navigation leads</li>
        <li><b>Same on the phone</b>Same car, same widgets, same order</li>
        <li><b>Climate is status</b>The controls stay physical</li>
        <li><b>Content yes, brand no</b>Apart from Curation moods</li>
      </ul>
    </>),
  },
  {
    tone: 'dark', act: 1, section: 'System two', title: 'Yours, and ready before you are', time: '1:30',
    notes: ['Tap and hold to rearrange, like phone widgets: lift, drag, drop, add from a library in three sizes.', 'Prepare my Torcal: pick a time and a mood. Temperature, scent, crystal light, seat and drive mode are set before you get in. One step beyond pre-heating.', 'Powered doors open from the phone as you walk up. Remote parking: the phone as a remote, hold to move.', 'Rearrange the car home on the phone on the sofa, and it is waiting in the car.', 'Ask Bentley: one assistant in the car and the app. Warm it for 8, Comfort. What is my charge. Voice first in the car, tap first on the phone.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="w-edit" l={120} t={236} w={400} h={382} cls="ol" alt="Hold to edit the home screen" tag="Hold to edit" tagInv />
      <Shot n="w-drag" l={544} t={236} w={400} h={382} cls="ol" alt="Drag a widget to move it" tag="Drag to move" tagInv />
      <Shot n="w-prepare" l={968} t={236} w={382} h={382} cls="ol" alt="Prepare my Torcal widget" tag="Prepare my Torcal" tagInv />
      <Shot n="w-layout" l={1380} t={236} w={420} h={214} cls="ol" alt="A new home layout sent from the phone" />
      <Shot n="w-ready" l={1380} t={460} w={420} h={214} cls="ol" alt="The cabin getting ready" />
      <div className="feat" style={{ left: 120, top: 712, width: 1680 }}>
        {[['Prepare my Torcal', 'A time and a mood set cabin, scent, light, seat and drive mode'], ['Doors', 'Powered doors open from the phone as you walk up'], ['Remote parking', 'The phone as a remote, hold to move'], ['Home from the sofa', 'Rearrange the car’s widgets on the phone'], ['Ask Bentley', 'One assistant in the car and the app']].map(([h, t]) => <div key={h}><b>{h}</b><span>{t}</span></div>)}
      </div>
    </>),
  },
  {
    tone: 'dark', act: 2, section: 'The platform', title: 'One platform, a Bentley seat at the table', time: '1:30',
    notes: ['A frank point: the Torcal is widely reported to share its platform with Porsche, inside the VW Group operating model.', 'Porsche’s design system and infotainment are very good. Use what is shared, own what makes it Bentley.', 'Two versions, car and app: platform-led on the shared start screen, or Bentley-led with more freedom.', 'Platform-led: faster, cheaper, shared updates. Bentley-led: more distinct, more to maintain.', 'The aim: Bentley working with Porsche on UX as a partner, the flagship variant of a shared system, not a reskin at the end.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <p className="sub">Use what is shared. Own what makes it Bentley.</p>
      <div className="co" style={{ left: 120, top: 320, width: 760 }}>
        <div className="rc"><h3>Carry over</h3><ul>{['Operating system and apps', 'Maps, voice and services', 'Safety-critical HMI', 'Layout grid and widgets'].map(t => <li key={t}>{t}</li>)}</ul></div>
        <div className="rc"><h3>Make it Bentley</h3><ul>{['Material and light', 'Type, colour and Wings', 'Curation and drive modes', 'The car and its scene', 'Sound and motion'].map(t => <li key={t}>{t}</li>)}</ul></div>
      </div>
      <figure className="vcard" style={{ left: 940, top: 320 }}><Ph title="Platform-led" sub="Bentley on the shared start screen, design to come" /></figure>
      <figure className="vcard" style={{ left: 1380, top: 320 }}><img src={g('w-home')} alt="Bentley-led in-car home" /></figure>
      <div className="cap" style={{ left: 940, top: 744, width: 420 }}><b>Platform-led</b><span>Faster, shared updates</span></div>
      <div className="cap" style={{ left: 1380, top: 744, width: 420 }}><b>Bentley-led</b><span>More freedom, more to maintain</span></div>
      <p className="foot-line" style={{ top: 868, fontSize: 30, lineHeight: '40px' }}>Bentley as a partner on the shared system, not a reskin at the end.</p>
    </>),
  },
  {
    tone: 'dark', act: 2, section: 'Beyond', title: 'Three directions beyond', time: '1:00',
    notes: ['Three directions we could take next, each with its own features.', 'Crystal light: the background lit like the door inlays, in the drive mode colour.', 'Faceted calm: Facet Field with embossed flat cards. Tactile and quiet, strongest in light mode.', 'The Bentley companion: an AI assistant with a crystal form, the same in the car, app, watch and headset. A nod to the EXP 100 GT concept.', 'Then the rest of the ecosystem: configurator, Apple Watch, iOS widgets, Vision Pro.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['bg-inlay', 'Crystal light', 'The background lit like the door inlays'], ['ff-car-dark', 'Faceted calm', 'Embossed flat cards on a faceted field'], [null, 'The Bentley companion', 'A crystal AI assistant in car, app and beyond']].map(([img, h, t], i) => (
        <div key={h} className="dirc" style={{ left: 120 + i * 570 }}>
          <div className="win">{img ? <img src={g(img)} alt={h} /> : <Ph title="Crystal assistant" sub="Design to come" />}</div>
          <span className="ey">{'0' + (i + 1)}</span><b>{h}</b><span>{t}</span>
        </div>
      ))}
      <p className="foot-line" style={{ top: 888, fontSize: 28, lineHeight: '38px' }}>Then: configurator, Apple Watch, iOS widgets and Vision Pro</p>
    </>),
  },
  {
    tone: 'light', section: 'Making it real', title: 'Making it real', time: '1:05',
    notes: ['One 3D car from CAD: the same real-time model in the configurator, the app and the car. Interactive, not a picture.', 'A performance budget: latency, frame rate and resolution on the head unit. Blur and real-time 3D cost processing power, so there is a static fallback.', 'Prototype and test: in-car and app prototypes, owners in a driving simulator.', 'Sign-off: Brand Communications, the UX/UI Forum, vehicle validation, the platform lead, VW Group and Porsche for shared parts.', 'AI: assets, batch work and pace. Not ideation.', 'Close on the thesis.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <div className="s8-cols" style={{ top: 250 }}>
        {[['One 3D car', ['From CAD, one real-time model', 'Configurator, app and car', 'Interactive, not a picture']], ['Performance', ['Latency and frame rate', 'Resolution and processing power', 'A static fallback']], ['Prototype', ['In-car and app prototypes', 'Owners in a simulator', 'Contrast measured outdoors']], ['Sign-off', ['Brand Communications', 'UX/UI Forum, vehicle validation', 'Platform lead, VW Group, Porsche']]].map(([h, items]) => (
          <div key={h} className="rc"><h3>{h}</h3><ul>{items.map(t => <li key={t}>{t}</li>)}</ul></div>
        ))}
      </div>
      <div className="vrd lt" style={{ left: 120, top: 600, width: 1680 }}>
        <div><span className="ey">AI</span><p>Assets, batch work and pace. Not ideation.</p></div>
        <div><span className="ey">With more time</span><p>A driving simulator, light themes for every mode</p></div>
      </div>
      <p className="s8-close" style={{ top: 800 }}>Product and brand should shape each other. The interface is where most owners meet the brand.</p>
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
  {
    tone: 'dark', appendix: 'A5', section: 'Appendix', title: 'System one: parked, driving and edit', time: 'Q&A',
    notes: ['The widget home on system one, black glass. Parked, driving (the car steps back, navigation leads) and edit mode.', 'Run the in-car demo if asked: S for the mode switch, M to change mode.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['b1-parked', 'Parked'], ['b1-driving', 'Driving'], ['b1-edit', 'Edit']].map(([n, t], i) => <Shot key={n} n={n} l={120 + i * 570} t={264} w={540} h={515} cls="ol" alt={t} tag={t} tagInv />)}
      <Go href="./?demo=1#/prototype/in-car" style={{ left: 120, top: 860 }}>Run the in-car demo</Go>
    </>),
  },
  {
    tone: 'dark', appendix: 'A6', section: 'Appendix', title: 'The widget library', time: 'Q&A',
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
    <div className="dk" onClick={click} role="group" aria-roledescription="presentation" aria-label="Presentation, eleven slides and an appendix">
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
