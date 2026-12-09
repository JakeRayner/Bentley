import React from 'react'
import tokens from '../../../tokens/tokens.json'
import { Icon, ICON_NAMES, Telltale, TELLTALES, telltaleLabel } from '../icons.jsx'

export function Icons() {
  return (
    <div className="page">
      <header><span className="upper">Rules</span><h1>Icons and telltales</h1><p>Icons carry meaning beside a label. Telltales are regulated warnings. They follow different rules and are never mixed.</p></header>
      <section className="sec"><h2>Icons</h2>
        <ol className="rules"><li>Every icon is one shape on a 24 by 24 grid, so one colour change recolours the whole icon.</li><li>The line is 1 pt at every size. Icons scale, the line does not.</li><li>An icon is always the same colour as its label.</li><li>Selected states change the surface or fill, never the line weight.</li></ol>
        <div className="grid" style={{ gridTemplateColumns: 'repeat(auto-fill,minmax(110px,1fr))' }}>{ICON_NAMES.map(n => <div key={n} className="panel" style={{ justifyItems: 'center', padding: 16 }}><Icon name={n} size={32} /><span className="cap">{n}</span></div>)}</div>
        <div className="row" style={{ gap: 28 }}><span className="cap">One icon at three sizes, same 1 pt line</span><Icon name="car" size={24} /><Icon name="car" size={48} /><Icon name="car" size={96} /></div>
      </section>
      <section className="sec"><h2>Telltales</h2>
        <ol className="rules"><li>Telltales use a 2 pt line so they read at a glance in the cluster.</li><li>Colours are fixed by regulation: red for danger, yellow for caution, green for active, blue for main beam. A drive mode never recolours them.</li><li>They keep the same colour in light and dark themes.</li></ol>
        <div data-theme="bentley" className="grid" style={{ padding: 20, gridTemplateColumns: 'repeat(auto-fill,minmax(140px,1fr))' }}>{TELLTALES.map(n => <div key={n} style={{ display: 'grid', justifyItems: 'center', gap: 8, padding: 12 }}><Telltale name={n} size={40} /><span className="cap">{telltaleLabel(n)}</span></div>)}</div>
      </section>
    </div>
  )
}

export function Logos() {
  const bg = [['White', '#FFFFFF', 'positive'], ['Bentley Green', '#183319', 'negative'], ['Black', '#040404', 'negative'], ['Heritage White', '#DCD8C0', 'positive']]
  return (
    <div className="page">
      <header><span className="upper">Rules</span><h1>Logo and imagery</h1><p>Taken from the public brand book. Where my first pass broke a rule, the breach and the fix are listed.</p></header>
      <section className="sec"><h2>Bentley Wings</h2>
        <div className="grid">{bg.map(([n, c, v]) => <div key={n} className="swatch"><i style={{ background: c, height: 180, display: 'grid', placeItems: 'center' }}><img src={`./assets/wings-${v}.svg`} alt={`Bentley Wings on ${n}`} style={{ width: 150 }} /></i><b>{n}</b></div>)}</div>
        <ol className="rules"><li>The Wings and the BENTLEY wordmark always appear together.</li><li>Minimum width is 80 px on screen, 21 mm in print.</li><li>Clear space is at least 20% of the emblem width on every side.</li><li>Brand colour backgrounds only: White, Bentley Green, Black, Heritage White.</li><li>Use the supplied negative version on dark backgrounds. Never invert the artwork. The central B is always white.</li><li>The B alone is for the car badge and digital applications. As an app icon it sits on Bentley Green only, and it is never placed in a circle.</li></ol>
      </section>
      <section className="sec"><h2>Imagery</h2>
        <ol className="rules"><li>Candid and authentic, with people relaxed and at ease.</li><li>Natural light only, with an invisible grade.</li><li>Lenses from 28 to 75 mm, so the car looks the way the eye sees it.</li><li>No AI-generated imagery, anywhere. The crystal textures for Glass are photographed, not generated.</li><li>The design system boards use real Bentley Media press photographs. This site shows none, because none are licensed for it.</li></ol>
      </section>
      <section className="sec"><h2>Tone of voice</h2>
        <ol className="rules"><li>Plain, confident and down to earth. The explorer archetype.</li><li>Headlines in sentence case. Uppercase only for navigation, buttons and retailer names.</li><li>No superlatives the brand book bans, such as peerless or sumptuous.</li><li>Numbers to ten in words, from 11 in figures.</li></ol>
      </section>
      <section className="sec"><h2>Breaches found in my own first pass, and fixed</h2>
        <div className="scroll"><table><thead><tr><th>Breach</th><th>Rule</th><th>Fix</th></tr></thead><tbody>
          <tr><td>Wings without the wordmark as a component</td><td>Always together</td><td>Component removed, four wordmark colourways kept</td></tr>
          <tr><td>Wings at 62 px in the mobile web header</td><td>Minimum 80 px</td><td>Header logo set to 80 px</td></tr>
          <tr><td>App icon on Black, White and Heritage White</td><td>Bentley Green only</td><td>One green app icon</td></tr>
          <tr><td>Pure black #000000 on 69 layers</td><td>Brand Black is #040404</td><td>Linked to the Black variable</td></tr>
          <tr><td>Uppercase labels on documentation boards</td><td>Uppercase for navigation and buttons only</td><td>Logged against the boards, documentation only</td></tr>
        </tbody></table></div>
      </section>
    </div>
  )
}

const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const PAIRS = [['text/primary', 'surface/canvas', 4.5], ['text/primary', 'surface/raised', 4.5], ['text/secondary', 'surface/canvas', 4.5], ['text/on-action', 'action/primary', 4.5], ['text/on-accent', 'accent', 4.5], ['text/on-neon', 'accent/neon-start', 4.5], ['text/on-neon', 'accent/neon-end', 4.5], ['accent', 'surface/canvas', 3], ['focus/ring', 'surface/canvas', 3]]
export function Accessibility({ reduce, setReduce }) {
  const themes = [...tokens.modes.dark, ...tokens.modes.light]
  let fails = 0
  const rows = PAIRS.map(([f, b, min]) => ({ f, b, min, cells: themes.map(t => { const r = ratio(tokens.theme[t][f].value.slice(0, 7), tokens.theme[t][b].value.slice(0, 7)); if (r < min) fails++; return r }) }))
  return (
    <div className="page">
      <header><span className="upper">Rules</span><h1>Accessibility</h1><p>Contrast is calculated here, live, from the same token file the prototypes use. Nothing in this table is typed in by hand.</p></header>
      <section className="sec"><h2>Contrast in all ten themes</h2>
        <p style={{ fontWeight: 400 }}>{fails === 0 ? 'Every pair passes in every theme.' : `${fails} of ${rows.length * themes.length} checks fall below their target and are marked below.`}</p>
        <div className="scroll"><table><thead><tr><th>Text or graphic</th><th>On</th><th>Target</th>{themes.map(t => <th key={t}>{t}</th>)}</tr></thead>
          <tbody>{rows.map(r => <tr key={r.f + r.b}><td>{r.f}</td><td>{r.b}</td><td>{r.min}:1</td>{r.cells.map((c, i) => <td key={i} style={c < r.min ? { background: 'var(--status-error)', color: '#fff', fontWeight: 400 } : undefined}>{c.toFixed(1)} {c < r.min ? 'fail' : 'pass'}</td>)}</tr>)}</tbody></table></div>
        <p className="cap">Text targets are WCAG AA, 4.5 to 1. Graphics and focus rings are 3 to 1.</p>
      </section>
      <section className="sec"><h2>Targets, motion and focus</h2>
        <ol className="rules"><li>Touch targets are at least 44 px in the app and on the web, and at least 76 px in the car, where the hand is moving and the eyes are on the road.</li><li>Every moving effect has a still version. With reduced motion on, light stops moving and the selector snaps.</li><li>Glass never carries text directly. Text sits on a near-solid plate, so contrast does not depend on what is behind it.</li><li>With reduced transparency on, Glass becomes a solid surface with a hairline.</li><li>Focus is a 2 px ring in the focus colour of the theme, offset from the control. It works with a rotary controller as well as touch.</li><li>Nothing in the centre display straddles the crease in the screen.</li></ol>
        <div className="row"><button className="switch" role="switch" aria-checked={reduce} aria-label="Reduce transparency" onClick={() => setReduce(!reduce)} /><span>Reduce transparency across this site, {reduce ? 'on' : 'off'}</span></div>
      </section>
    </div>
  )
}
