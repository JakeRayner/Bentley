import React from 'react'
import tokens from '../../../tokens/tokens.json'

const lum = h => { const c = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(v => v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
const ratio = (a, b) => { const x = lum(a), y = lum(b); return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
const PAIRS = [['text/primary', 'surface/canvas', 4.5], ['text/primary', 'surface/raised', 4.5], ['text/secondary', 'surface/canvas', 4.5], ['text/on-action', 'action/primary', 4.5], ['text/on-accent', 'accent', 4.5], ['text/on-neon', 'accent/neon-start', 4.5], ['text/on-neon', 'accent/neon-end', 4.5], ['accent', 'surface/canvas', 3], ['focus/ring', 'surface/canvas', 3]]
export function Accessibility({ reduce, setReduce }) {
  const themes = [...tokens.modes.dark, ...tokens.modes.light]
  let fails = 0
  const rows = PAIRS.map(([f, b, min]) => ({ f, b, min, cells: themes.map(t => { const r = ratio(tokens.theme[t][f].value.slice(0, 7), tokens.theme[t][b].value.slice(0, 7)); if (r < min) fails++; return r }) }))
  return (
    <article className="doc">
      <header className="doc-head"><span className="upper">Shared foundation</span><h1>Accessibility</h1><p className="lead">Contrast is calculated here, live, from the same token file the prototypes use. Nothing in this table is typed in by hand.</p></header>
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
    </article>
  )
}
