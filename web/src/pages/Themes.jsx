// Foundations pages added 16 Dec: Themes (the three theme roles), Bentley Glass and iOS Glass, Brand Book Audit.
import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Widget } from '../ds/Widgets.jsx'
import './themes.css'

const STAGE = { light: 'th-stage light', glass: 'th-stage glass', dark: 'th-stage dark' }
const Code = ({ children }) => <pre className="th-code" tabIndex={0}><code>{children}</code></pre>

export function Themes() {
  return (
    <Doc wide title="Themes">
      <p className="lead">One design system, three themes. Underneath they share the variables, the type, the colour roles, the icons, the grid and how components behave. Each theme has a job. The Curation Engine sits on top of every theme.</p>
      <Sec title="Three themes, three jobs">
        <div className="th-three">
          {[['light', 'Light', 'The Brand Book: Bentley Green #183319 and Heritage White #DCD8C0 on white. Paper, soft shadow.'],
            ['glass', 'Glass', 'Leads. How the car looks today, and the app default. Glass on black with light streaks.'],
            ['dark', 'Dark', 'Flat and accessible. The web\'s dark slices, and the app fallback when Reduce Transparency is on. No blur, no transparency.']].map(([k, n, d]) => (
            <figure key={k} className="th-fig">
              <div className={STAGE[k]}><Widget name="Range and charge" size="M" theme={k} /><Widget name="Scheduled charging" size="M" theme={k} /></div>
              <figcaption><b>{n}</b><span>{d}</span></figcaption>
            </figure>
          ))}
        </div>
      </Sec>
      <Sec title="Which theme where">
        <div className="scroll"><table className="th-table"><thead><tr><th>Touchpoint</th><th>Light</th><th>Glass</th><th>Dark</th></tr></thead><tbody>
          <tr><th scope="row">Car (head unit and Kombi)</th><td>The daylight theme</td><td>The car theme: how the Torcal looks today</td><td>Not a car theme</td></tr>
          <tr><th scope="row">App (iOS and Android)</th><td>Phone in light mode</td><td>Default: phone in dark mode</td><td>Fallback when Reduce Transparency (iOS) or the Android equivalent is on</td></tr>
          <tr><th scope="row">Web (website and configurator)</th><td>Light slices</td><td>Glass slices over full-bleed photography</td><td>Dark slices</td></tr>
        </tbody></table></div>
      </Sec>
      <Sec title="The app follows the phone">
        <ul className="th-list">
          <li><b>Phone in dark mode:</b> Glass.</li>
          <li><b>Phone in light mode:</b> Light.</li>
          <li><b>Override:</b> the owner can pin Light, Glass or Dark in Settings.</li>
          <li><b>Reduce Transparency on:</b> Glass falls back to Dark, so text always sits on a solid surface.</li>
        </ul>
        <Code>{`// iOS (SwiftUI)
@Environment(\\.colorScheme) var scheme
@Environment(\\.accessibilityReduceTransparency) var reduce
let role = BentleyThemeRole.resolve(colorScheme: scheme, reduceTransparency: reduce, override: settings.override)

// Android (Compose): no system glass, so the system draws its own; Dark where blur is unavailable
val role = resolveThemeRole(isSystemInDarkTheme(), settings.reduceTransparency, settings.themeOverride)

// React Native
const role = themeFor(useColorScheme(), await AccessibilityInfo.isReduceTransparencyEnabled(), settings.themeOverride)`}</Code>
      </Sec>
      <Sec title="The web is built from slices">
        <p>Each slice is Light, Dark or Glass, on desktop and mobile. One page can carry all three, so the site does not switch mode. A component takes its look from its slice: pick the Light, Dark or Glass component, never recolour one. See Web &amp; Configurator, Page Template.</p>
      </Sec>
      <Sec title="Curation on every theme">
        <p>Modes: Bentley, Comfort, Sport and Refresh (Refresh means more fresh air and brighter light). Car only: Dirt and Trail, Snow and Grass. The mood changes the light and the accent, never the legibility: text, surfaces and the primary action stay fixed, so every mode passes contrast by construction.</p>
        {['light', 'glass', 'dark'].map(th => (
          <div key={th} className="th-moods">
            <h3>{({ light: 'Light', glass: 'Glass', dark: 'Dark' })[th]}</h3>
            <div className={STAGE[th]}>{['bentley', 'comfort', 'sport', 'refresh'].map(m => <figure key={m} className="th-mood"><Widget name="Charge limit" size="S" theme={th} mood={m} /><figcaption>{m[0].toUpperCase() + m.slice(1)}</figcaption></figure>)}</div>
          </div>
        ))}
      </Sec>
      <Sec title="Superseded">
        <p>Until 16 December, Glass was dark only and Dark was the black car style. Both are superseded: the car is Glass, with Light for daylight, and Dark is the flat, accessible theme.</p>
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
          <li><b>Legibility first.</b> Both fall back to a solid surface when Reduce Transparency is on.</li>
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
