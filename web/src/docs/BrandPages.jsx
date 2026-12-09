import React, { useState } from 'react'
import tokens from '../../../tokens/tokens.json'
import { Icon, ICON_NAMES } from '../icons.jsx'
import { Doc, Sec, Rules, DoDont } from './DocKit.jsx'

const G = 'Brand design system'
const BRAND = [['Bentley Green', '#183319', '24, 51, 25'], ['Heritage White', '#DCD8C0', '220, 216, 192'], ['White', '#FFFFFF', '255, 255, 255'], ['Black', '#040404', '4, 4, 4']]
const ramp = p => Object.entries(tokens.colours).filter(([k]) => k.startsWith(p)).map(([k, v]) => [k.replace(p, ''), v.value])
function LightDark({ children, shellLight }) {
  const [light, setLight] = useState(shellLight)
  return (<div className="cfg"><div className="cfg-theme"><div className="seg sm" role="group" aria-label="Theme"><button aria-pressed={light} onClick={() => setLight(true)}>Light</button><button aria-pressed={!light} onClick={() => setLight(false)}>Dark</button></div></div>
    <div className="cfg-stage block" data-theme={light ? 'daylight' : 'bentley'}>{children}</div></div>)
}
export function Colour({ shellLight }) {
  const sem = ['surface/canvas', 'surface/raised', 'text/primary', 'action/primary', 'text/on-action', 'stroke/hairline', 'stroke/strong', 'focus/ring']
  return (
    <Doc group={G} title="Colour" lead="Four primary colours, taken from the brand book with their exact codes. Everything else is built from them.">
      <Sec title="Primary colours">
        <div className="grid">{BRAND.map(([n, h, rgb]) => <div key={n} className="swatch"><i style={{ background: h, height: 120 }} /><b>{n}</b><span>{h}</span><span className="cap">RGB {rgb}</span></div>)}</div>
      </Sec>
      <Sec title="Extended ramps, a proposal">
        <p>The digital palette in the brand book sits behind a login. These ramps extend the four primaries and are a proposal, labelled as one.</p>
        {[['Green', 'Core/Green/'], ['Heritage', 'Core/Heritage/'], ['Off black', 'Core/Off black/'], ['Grey', 'Core/Grey/']].map(([n, p]) => <div key={n} className="rampwrap"><h3>{n}</h3><div className="ramp">{ramp(p).map(([k, v]) => <i key={k} style={{ background: v }} title={`${k} ${v}`} />)}</div><div className="ramp lab">{ramp(p).map(([k]) => <span key={k} className="cap">{k}</span>)}</div></div>)}
      </Sec>
      <Sec title="Light and dark">
        <p>Components never use a colour directly. They use a role, and the role changes with the theme. Brand dark stays black and white.</p>
        <LightDark shellLight={shellLight}><div className="grid">{sem.map(k => <div key={k} className="swatch"><i style={{ background: `var(--${k.replace('/', '-')})`, height: 64 }} /><b>{k}</b></div>)}</div></LightDark>
      </Sec>
      <Sec title="Rules"><Rules items={['Text is Black on light surfaces and White on dark surfaces.', 'Black is #040404, never pure black.', 'Bentley Green is the action colour on light. White is the action colour on dark.', 'Status colours are kept for status and telltales only.']} /></Sec>
    </Doc>
  )
}
export function Typography({ shellLight }) {
  return (
    <Doc group={G} title="Typography" lead="The Bentley typeface, in Light and Regular.">
      <Sec>
        <LightDark shellLight={shellLight}><div className="typo">
          <div><span className="cap">Headline, Light, sentence case, tracking -15</span><p style={{ fontSize: 'clamp(36px,6vw,64px)', lineHeight: 1.08, letterSpacing: '-0.015em' }}>Extraordinary, electric</p></div>
          <div><span className="cap">Title, Light, 30 px</span><p style={{ fontSize: 30, letterSpacing: '-0.015em' }}>The first all-new Bentley in a decade</p></div>
          <div><span className="cap">Body, Light, 16 px</span><p>The Torcal brings a progressive design and a cabin shaped around the people inside it.</p></div>
          <div><span className="cap">Label, Regular, 16 px</span><p style={{ fontWeight: 400 }}>Range 312 mi</p></div>
          <div><span className="cap">Navigation and buttons, Regular, uppercase, tracking 140</span><p className="upper">Models, Configurator, Bentley Manchester</p></div>
        </div></LightDark>
        <p className="cap">The typeface is licensed and is not in this public build, so this page may show a fallback. The Figma file uses the real typeface.</p>
      </Sec>
      <Sec title="Rules"><Rules items={['Light and Regular are the two weights in use.', 'Headlines are in sentence case with tracking of -15. No widows.', 'Uppercase is for navigation, buttons and retailer names only.', 'Type is black or white. Hierarchy comes from size and weight, not from grey.', 'Numbers to ten are written in words, from 11 in figures.']} /></Sec>
    </Doc>
  )
}
export function Logo() {
  const bg = [['White', '#FFFFFF', '#040404'], ['Bentley Green', '#183319', '#FFFFFF'], ['Black', '#040404', '#FFFFFF'], ['Heritage White', '#DCD8C0', '#040404']]
  return (
    <Doc group={G} title="Logo" lead="The Bentley Wings and the BENTLEY wordmark, used exactly as the brand book sets out.">
      <Sec title="Four backgrounds">
        <div className="grid">{bg.map(([n, c, ink]) => <div key={n} className="swatch"><i style={{ background: c, color: ink, height: 180, display: 'grid', placeItems: 'center' }}><svg viewBox="0 0 120 32" width="150" role="img" aria-label={`Logo placeholder on ${n}`}><rect x=".5" y=".5" width="119" height="31" fill="none" stroke="currentColor" /><text x="60" y="20" textAnchor="middle" fontSize="9" letterSpacing="2" fill="currentColor" fontFamily="Arial, Helvetica, sans-serif">LOGO</text></svg></i><b>{n}</b></div>)}</div>
        <p className="cap">Logo files are licensed and are not in this public build. See the Figma file.</p>
      </Sec>
      <Sec title="Rules"><Rules items={['The Wings and the BENTLEY wordmark always appear together.', 'Minimum width is 80 px on screen.', 'Clear space is at least 20% of the emblem width on every side.', 'Brand colour backgrounds only: White, Bentley Green, Black, Heritage White.', 'Use the supplied negative version on dark backgrounds. The central B is always white.', 'The B alone is for the car badge and digital applications. It is never placed in a circle.', 'The app icon is the B on Bentley Green only.']} /></Sec>
      <Sec title="Breaches found in my own first pass, and fixed">
        <div className="scroll"><table><thead><tr><th>Breach</th><th>Rule</th><th>Fix</th></tr></thead><tbody>
          <tr><td>Wings without the wordmark as a component</td><td>Always together</td><td>Component removed, four wordmark colourways kept</td></tr>
          <tr><td>Wings at 62 px in the mobile web header</td><td>Minimum 80 px</td><td>Header logo set to 80 px</td></tr>
          <tr><td>App icon on Black, White and Heritage White</td><td>Bentley Green only</td><td>One green app icon</td></tr>
          <tr><td>Pure black #000000 on 69 layers</td><td>Brand Black is #040404</td><td>Linked to the Black variable</td></tr>
          <tr><td>The B inside a circle in the mode selector</td><td>The B is never in a circle</td><td>Ring removed from the B, selected or not</td></tr>
        </tbody></table></div>
      </Sec>
    </Doc>
  )
}
export function Imagery() {
  return (
    <Doc group={G} title="Imagery" lead="Photography that looks the way the eye sees it.">
      <Sec title="Rules"><Rules items={['Candid and authentic, with people relaxed and at ease.', 'Natural light only, with an invisible grade.', 'Lenses from 28 to 75 mm.', 'No AI-generated imagery, anywhere.', 'The crystal textures for Glass are photographed, not generated.']} /></Sec>
      <Sec><DoDont dos={['Use real Bentley Media press photographs in designs.', 'Show the car in a real place, in real light.', 'Let the photograph fill its frame, edge to edge.']} donts={['Do not add glow, floor shadows or a stage under a car render.', 'Do not use wide-angle distortion.', 'Do not generate, extend or retouch images with AI.']} /></Sec>
      <p className="cap">This public site shows no press photography in its documentation pages. The Figma file holds the imagery board.</p>
    </Doc>
  )
}
export function Tone() {
  return (
    <Doc group={G} title="Tone of voice" lead="Plain, confident and down to earth.">
      <Sec title="Rules"><Rules items={['Write as the explorer: curious, direct and warm.', 'Headlines in sentence case.', 'Uppercase only for navigation, buttons and retailer names.', 'Leave out the superlatives the brand book bans, such as peerless and sumptuous.', 'Numbers to ten in words, from 11 in figures.']} /></Sec>
      <Sec><DoDont dos={['Extraordinary, electric', 'Your Torcal will be ready when you get in.', 'Service due in 212 days']} donts={['The peerless pinnacle of motoring', 'Your vehicle pre-conditioning request has been successfully submitted', 'SERVICE DUE!']} /></Sec>
    </Doc>
  )
}
export function IconsPage() {
  return (
    <Doc group={G} title="Icons" lead="Icons carry meaning beside a label. They are drawn once and coloured by the text around them.">
      <Sec><div className="grid icons">{ICON_NAMES.map(n => <div key={n}><Icon name={n} size={28} /><span className="cap">{n}</span></div>)}</div></Sec>
      <Sec title="One icon, three sizes, the same 1 pt line"><div className="row" style={{ gap: 28 }}><Icon name="car" size={24} /><Icon name="car" size={48} /><Icon name="car" size={96} /></div></Sec>
      <Sec title="Rules"><Rules items={['Every icon is one shape on a 24 by 24 grid, so one colour change recolours the whole icon.', 'The line is 1 pt at every size. Icons scale, the line does not.', 'An icon is always the same colour as its label.', 'Selected states change the surface or the fill, never the line weight.', 'Telltales are not icons. They have their own page under the in-car design system.']} /></Sec>
    </Doc>
  )
}
export function Tokens() {
  const themes = [...tokens.modes.dark, ...tokens.modes.light]
  const t = n => tokens.theme[n]
  return (
    <Doc group="Introduction" title="Tokens and themes" lead="One token file drives this site and every prototype. It is exported from the Figma variables.">
      <Sec title="How a colour reaches the screen">
        <ol className="flow"><li><b>Figma variables</b><span>Colours, then one automatic Theme collection</span></li><li><b>tokens.json</b><span>Exported by one script, never edited by hand</span></li><li><b>tokens.css</b><span>CSS custom properties per theme</span></li><li><b>Components</b><span>Use roles such as text/primary, never a hex code</span></li></ol>
      </Sec>
      <Sec title="Three layers"><Rules items={['Core: White, Black, Bentley Green, Heritage White and their ramps.', 'Modes: one accent family for each of the six drive modes.', 'Status and telltales: fixed colours that no theme changes.']} /></Sec>
      <Sec title="The ten themes">
        <div className="scroll"><table><thead><tr><th>Theme</th><th>Kind</th><th>Canvas</th><th>Text</th><th>Accent</th><th>Action</th></tr></thead>
          <tbody>{themes.map(n => <tr key={n}><td>{n}</td><td>{tokens.modes.dark.includes(n) ? 'Dark' : 'Light'}</td>{['surface/canvas', 'text/primary', 'accent', 'action/primary'].map(k => <td key={k}><i className="dot" style={{ background: t(n)[k].value }} />{t(n)[k].value.toUpperCase()}</td>)}</tr>)}</tbody></table></div>
        <p className="cap">{tokens.note}</p>
      </Sec>
    </Doc>
  )
}
