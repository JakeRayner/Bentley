// Foundations pages added 16 Dec: Themes (two modes, Light and Dark, and the Reduce transparency switch), Bentley Glass and iOS Glass, Brand Book Audit.
import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Widget } from '../ds/Widgets.jsx'
import { ModeSwitch } from '../docs/ModeSwitch.jsx'
import './themes.css'

const STAGE = { light: 'th-stage light', glass: 'th-stage glass', dark: 'th-stage dark' }
const Code = ({ children }) => <pre className="th-code" tabIndex={0}><code>{children}</code></pre>

export function Themes({ shellLight, setLight, reduce, setReduce }) {
  // the demo follows the page's own switch, so the whole page and the widgets change together
  const light = !!shellLight
  const t = light ? 'light' : reduce ? 'dark' : 'glass'
  return (
    <Doc wide title="Themes">
      <p className="lead">One design system, two modes: Light and Dark. Underneath they share the variables, the type, the colour roles, the icons, the grid and how components behave. Dark is the glass. Reduce transparency is not a third theme: it is a switch inside Dark that turns the components flat. The Curation Engine sits on both modes.</p>
      <Sec title="Try it">
        <ModeSwitch light={light} setLight={v => setLight && setLight(v)} reduce={!!reduce} setReduce={v => setReduce && setReduce(v)} inline />
        <div className={STAGE[t]}><Widget name="Range and charge" size="M" theme={t} /><Widget name="Scheduled charging" size="M" theme={t} /><Widget name="Charge limit" size="S" theme={t} /></div>
        <p className="th-note">{light ? 'Light: Bentley Green and Heritage White on white. Paper, soft shadow.' : reduce ? 'Dark, reduce transparency: plain black #040404, solid #121212 surfaces, no blur, no transparency.' : 'Dark: the shiny dark glass on black. A subtle black fill, background blur, a soft sheen and a bright top edge, over light streaks.'}</p>
      </Sec>
      <Sec title="Two modes">
        <div className="th-three">
          {[['light', 'Light', 'Bentley Green #183319 and Heritage White #DCD8C0 on white. You get this when the phone is in light mode.'],
            ['glass', 'Dark', 'The shiny dark glass on black, as the car looks today. You get this when the phone is in dark mode.'],
            ['dark', 'Dark, reduce transparency', 'A switch inside Dark: the same components, flat. #040404 canvas, #121212 surfaces, no blur.']].map(([k, n, d]) => (
            <figure key={k} className="th-fig">
              <div className={STAGE[k]}><Widget name="Now playing" size="M" theme={k} /></div>
              <figcaption><b>{n}</b><span>{d}</span></figcaption>
            </figure>
          ))}
        </div>
      </Sec>
      <Sec title="Reduce transparency">
        <ul className="th-list">
          <li><b>App:</b> it appears when someone turns on Reduce Transparency (iOS: Accessibility, Display and Text Size; Android has a similar option).</li>
          <li><b>Car:</b> the HMI offers it as a setting, for people who prefer the car without glass.</li>
          <li><b>Web:</b> the site follows the browser's reduced transparency preference where it is available.</li>
          <li><b>On this site:</b> the switch sits next to Light and Dark, appears only in Dark, and flattens every component on the page. It persists from page to page.</li>
        </ul>
      </Sec>
      <Sec title="The app follows the phone">
        <ul className="th-list">
          <li><b>Phone in light mode:</b> Light.</li>
          <li><b>Phone in dark mode:</b> Dark, the glass.</li>
          <li><b>Reduce Transparency on:</b> Dark, flat.</li>
          <li><b>Override:</b> the owner can pin Light or Dark, and reduce transparency, in Settings.</li>
        </ul>
        <Code>{`// iOS (SwiftUI)
@Environment(\\.colorScheme) var scheme
@Environment(\\.accessibilityReduceTransparency) var reduce
let mode = BentleyMode.resolve(colorScheme: scheme, reduceTransparency: reduce, override: settings.override)
// mode.base is .light or .dark; mode.flat is true when transparency is reduced

// Android (Compose)
val mode = resolveBentleyMode(isSystemInDarkTheme(), settings.reduceTransparency, settings.modeOverride)

// React Native
const mode = modeFor(useColorScheme(), await AccessibilityInfo.isReduceTransparencyEnabled(), settings.modeOverride)`}</Code>
      </Sec>
      <Sec title="Car, app and web">
        <div className="scroll"><table className="th-table"><thead><tr><th>Touchpoint</th><th>Light</th><th>Dark</th><th>Reduce transparency</th></tr></thead><tbody>
          <tr><th scope="row">Car (head unit and Kombi)</th><td>The daylight theme</td><td>The glass: how the Torcal looks today</td><td>An HMI setting</td></tr>
          <tr><th scope="row">App (iOS and Android)</th><td>Phone in light mode</td><td>Phone in dark mode</td><td>Follows the phone's setting</td></tr>
          <tr><th scope="row">Web (website and configurator)</th><td>Light slices</td><td>Dark slices, glass over photography</td><td>Follows the browser where it can</td></tr>
        </tbody></table></div>
      </Sec>
      <Sec title="Curation on both modes">
        <p>Modes: Bentley, Comfort, Sport and Refresh (Refresh means more fresh air and brighter light). Car only: Dirt and Trail, Snow and Grass. The mood changes the light and the accent, never the legibility: text, surfaces and the primary action stay fixed, so every mode passes contrast by construction.</p>
        {[['light', 'Light'], ['glass', 'Dark']].map(([th, n]) => (
          <div key={th} className="th-moods">
            <h3>{n}</h3>
            <div className={STAGE[th]}>{['bentley', 'comfort', 'sport', 'refresh'].map(m => <figure key={m} className="th-mood"><Widget name="Charge limit" size="S" theme={th} mood={m} /><figcaption>{m[0].toUpperCase() + m.slice(1)}</figcaption></figure>)}</div>
          </div>
        ))}
      </Sec>
      <Sec title="Superseded">
        <p>Earlier on 16 December the system had three themes, Light, Glass and Dark, with Dark as a separate flat theme. Superseded: there are two modes, Light and Dark, and Dark is the glass. Flat is the Reduce transparency switch inside Dark.</p>
      </Sec>
    </Doc>
  )
}

export function GlassVsIos() {
  return (
    <Doc wide title="Bentley Glass and iOS Glass">
      <p className="lead">The same idea, built for a different job. For the app: harmonise the Bentley glass with Apple's glass, or align the app to ours.</p>
      <Sec title="Side by side">
        <p>The same backdrop and the same content. Left: Bentley glass, the widget library's card. Right: an approximation of Apple's system glass, for comparison only.</p>
        <div className="th-vs">
          <figure className="th-fig"><div className="th-vs-stage"><Widget name="Range and charge" size="M" theme="glass" /></div><figcaption><b>Bentley glass</b></figcaption></figure>
          <figure className="th-fig"><div className="th-vs-stage"><div className="th-ios" style={{ borderRadius: 28 }}><span>Range</span><b>322 <small>mi</small></b><span>86%, charging</span></div></div><figcaption><b>iOS glass (approximation)</b></figcaption></figure>
        </div>
      </Sec>
      <Sec title="What is shared">
        <ul className="th-list">
          <li><b>Layering.</b> Content sits underneath; controls and cards float above it.</li>
          <li><b>Background blur.</b> What passes underneath softens, so the layer reads as a layer.</li>
          <li><b>Legibility first.</b> Both go flat when Reduce Transparency is on.</li>
        </ul>
      </Sec>
      <Sec title="What is different">
        <div className="scroll"><table className="th-table"><thead><tr><th /><th>Bentley glass</th><th>iOS glass</th></tr></thead><tbody>
          <tr><th scope="row">Tint</th><td>Black at 22%: glass on black, the light streaks show through</td><td>Clear or lightly tinted, taking its colour from what is behind</td></tr>
          <tr><th scope="row">Edge</th><td>A bright line along the top edge only</td><td>A refracting rim all round the shape</td></tr>
          <tr><th scope="row">Corners</th><td>Square, radius 0, as everywhere in the system</td><td>Continuous rounded corners</td></tr>
          <tr><th scope="row">Platforms</th><td>The car, the app on iOS and Android, and the web: the system draws it</td><td>Apple platforms only</td></tr>
          <tr><th scope="row">Mood</th><td>The Curation mood lights the streaks behind it</td><td>No mood</td></tr>
        </tbody></table></div>
      </Sec>
      <Sec title="Proposal">
        <p>Keep Apple's glass for the native iOS bars (navigation and tab bar), as the platform draws them. Use Bentley glass for every card, widget and sheet, so the app matches the car on iOS and Android alike.</p>
      </Sec>
    </Doc>
  )
}

const AUDIT = [
  ['Primary colours at their exact codes: Bentley Green #183319, Heritage White #DCD8C0, White, Black #040404', 'Pass'],
  ['Black is #040404, never #000000', 'Fixed in the design system tokens; three Figma export values open'],
  ['Bentley typeface, Light and Regular; Arial the only fallback', 'Pass'],
  ['Headlines in sentence case, tracked at -15', 'Fixed on the docs site'],
  ['Type in black or white; grey only for functional reasons', 'Pass'],
  ['Uppercase only for navigation, buttons and retailer names', 'Fixed: kickers, chips, table headers, tags and widget labels in sentence case'],
  ['Logo: official Wings only, the central B white, never redrawn', 'Pass'],
  ['Digital brand mark on Bentley Green only', 'Pass'],
  ['No AI imagery in the real product', 'Pass: stand-ins are labelled in the deck'],
  ['Tone: simple, confident, authentic; no banned words or clichés', 'Fixed'],
  ['"Extraordinary" used alone, never a synonym', 'Pass'],
  ['No middle dots or em dashes (design system rule)', 'Fixed'],
]
export function BrandAudit() {
  return (
    <Doc wide title="Brand Book Audit">
      <p className="lead">Everything in the design system audited against the public Bentley Brand Book. The rules are in docs/brand-book-rules.md and the full audit, with file references, in docs/brand-book-audit.md.</p>
      <Sec title="Results">
        <div className="scroll"><table className="th-table"><thead><tr><th>Rule</th><th>Result</th></tr></thead><tbody>
          {AUDIT.map(([r, v]) => <tr key={r}><td>{r}</td><td>{v}</td></tr>)}
        </tbody></table></div>
      </Sec>
      <Sec title="Open">
        <ul className="th-list">
          <li>Figma: the in-car widget titles still need sentence case on the masters.</li>
          <li>Figma variables: three values still use #000000 (bound to existing screens).</li>
          <li>The Brand Book's digital palette is behind a login, so scales, moods and surfaces stay labelled as proposals.</li>
        </ul>
      </Sec>
    </Doc>
  )
}
