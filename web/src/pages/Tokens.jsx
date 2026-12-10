import React, { useEffect, useState } from 'react'
import tokens from '../../../tokens/tokens.json'
import { ratio } from '../directions.js'

export const THEMES = [...tokens.modes.dark, ...tokens.modes.light]
// Read the tokens the page is really using, theme by theme, so the tables can never drift from the CSS.
const toHex = c => { const m = c.match(/\d+(\.\d+)?/g); if (!m) return c; return '#' + m.slice(0, 3).map(v => Math.round(+v).toString(16).padStart(2, '0')).join('') }
export function useThemeVars(names) {
  const [out, setOut] = useState(null)
  useEffect(() => {
    const res = {}
    for (const t of THEMES) {
      const el = document.createElement('div'); el.setAttribute('data-theme', t); el.style.display = 'none'; document.body.appendChild(el)
      const probe = document.createElement('i'); el.appendChild(probe); res[t] = {}
      for (const n of names) { probe.style.color = `var(--${n})`; el.style.display = 'block'; res[t][n] = toHex(getComputedStyle(probe).color); el.style.display = 'none' }
      el.remove()
    }
    setOut(res)
  }, [])
  return out
}
const COLS = [['surface-canvas', 'Canvas'], ['surface-raised', 'Raised'], ['text-primary', 'Text'], ['text-secondary', 'Text, Secondary'], ['accent', 'Accent'], ['accent-strong', 'Accent, Strong'], ['action-primary', 'Action'], ['text-on-action', 'On Action']]
export function Tokens() {
  const v = useThemeVars(COLS.map(c => c[0]))
  return (
    <article className="doc wide">
      <header className="doc-head"><h1>Tokens</h1></header>
      <section className="sec"><h2>Themes</h2>
        <div className="scroll"><table><thead><tr><th>Theme</th>{COLS.map(c => <th key={c[0]}>{c[1]}</th>)}</tr></thead>
          <tbody>{v && THEMES.map(t => <tr key={t}><td>{t}</td>{COLS.map(([k]) => <td key={k}><i className="dot" style={{ background: v[t][k] }} />{v[t][k].toUpperCase()}</td>)}</tr>)}</tbody></table></div>
      </section>
    </article>
  )
}
const PAIRS = [['text-primary', 'surface-canvas', 4.5], ['text-primary', 'surface-raised', 4.5], ['text-secondary', 'surface-canvas', 4.5], ['text-on-action', 'action-primary', 4.5], ['accent', 'surface-canvas', 3], ['focus-ring', 'surface-canvas', 3]]
export function Accessibility() {
  const v = useThemeVars([...new Set(PAIRS.flatMap(p => [p[0], p[1]]))])
  return (
    <article className="doc wide">
      <header className="doc-head"><h1>Accessibility</h1></header>
      <section className="sec"><h2>Contrast</h2>
        <div className="scroll"><table><thead><tr><th>Text or Graphic</th><th>On</th><th>Target</th>{THEMES.map(t => <th key={t}>{t}</th>)}</tr></thead>
          <tbody>{v && PAIRS.map(([f, b, min]) => <tr key={f + b}><td>{f}</td><td>{b}</td><td>{min}:1</td>{THEMES.map(t => { const r = ratio(v[t][f], v[t][b]); return <td key={t} style={r < min ? { background: 'var(--status-error)', color: '#fff', fontWeight: 400 } : undefined}>{r.toFixed(1)} {r < min ? 'fail' : 'pass'}</td> })}</tr>)}</tbody></table></div>
      </section>
    </article>
  )
}
