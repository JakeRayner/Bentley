// Typography: the Figma board "02 Typography" (light 35:2, dark 381:21278) set in live type.
import React, { useEffect, useState } from 'react'
import './board.css'
import './Typography.css'

const SPECIMENS = [['Bentley Light', 300], ['Bentley Regular', 400]]

// [token, size / line height, weight name, sample, extra style]
const L = 300, R = 400
const tight = '-0.015em'
const s = (size, line, weight, more) => ({ fontSize: size, lineHeight: line + 'px', fontWeight: weight, ...more })
// One scale per platform: [style, size, line height, weight name, tracking, sample, style]
const row = (name, size, line, weight, sample, more) => [name, size, line, weight === L ? 'Light' : 'Regular', more && more.letterSpacing ? more.letterSpacing : '0', sample, s(size, line, weight, more)]
const caps = px => ({ letterSpacing: px, textTransform: 'uppercase' })
const SCALES = {
  Web: [
    row('Display', 104, 104, L, 'Extraordinary', { letterSpacing: tight }),
    row('H1', 64, 68, L, 'Introducing the Torcal', { letterSpacing: tight }),
    row('H2', 40, 46, L, 'Performance', { letterSpacing: tight }),
    row('H3', 24, 32, L, 'Range and charging', { letterSpacing: tight }),
    row('Body', 18, 28, L, 'Body copy at a clearly legible size.'),
    row('Label', 14, 20, R, 'Configure', caps('1.4px')),
    row('Caption', 14, 20, R, 'Images for illustration only'),
  ],
  App: [
    row('Display', 44, 48, L, '231 miles', { letterSpacing: tight }),
    row('H1', 32, 38, L, 'Good afternoon', { letterSpacing: tight }),
    row('H2', 20, 26, L, 'Your Torcal', { letterSpacing: tight }),
    row('Body', 17, 24, L, 'Vehicle locked'),
    row('Label', 13, 16, R, 'Lock', caps('1.04px')),
    row('Caption', 13, 18, R, 'Last updated 2 min ago'),
  ],
  'In-Car': [
    row('Display', 112, 120, L, '0 mph', { letterSpacing: tight }),
    row('H1', 64, 72, L, '22.5°', { letterSpacing: tight }),
    row('H2', 44, 52, R, 'Good evening, Jake'),
    row('Body', 32, 44, R, 'Next: The Ivy, Manchester'),
    row('Label', 28, 36, R, 'Auto', caps('1.68px')),
    row('Caption', 24, 32, R, 'Updated just now'),
  ],
}
const PLATFORMS = Object.keys(SCALES)

export default function Typography({ exp }) {
  const [plat, setPlat] = useState(exp === 'car' ? 'In-Car' : 'Web')
  useEffect(() => { setPlat(p => (exp === 'car' ? 'In-Car' : p === 'In-Car' ? 'Web' : p)) }, [exp])
  return (
    <article className="bd typ">
      <header><h1>Typography</h1></header>

      <section className="bd-sec" aria-label="Typeface">
        <div className="typ-spec">
          {SPECIMENS.map(([name, weight]) => (
            <div key={name} className="bd-box typ-card" style={{ fontWeight: weight }}>
              <p className="typ-glyph" aria-hidden="true">Aa</p>
              <h2 className="typ-name">{name}</h2>
              <p className="typ-chars">
                <span>ABCDEFGHIJKLMNOPQRSTUVWXYZ</span>
                <span>abcdefghijklmnopqrstuvwxyz</span>
                <span>0123456789 ° %</span>
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="bd-sec">
        <h2>Type Scale</h2>
        <div className="pp-tabs" role="tablist" aria-label="Platform">
          {PLATFORMS.map(p => <button key={p} role="tab" aria-selected={plat === p} onClick={() => setPlat(p)}>{p}</button>)}
        </div>
        <div className="bd-scroll" tabIndex={0} role="tabpanel" aria-label={plat + ' type scale, scrolls sideways on small screens'}>
          <table className="typ-table">
            <thead><tr><th scope="col">Style</th><th scope="col">Sample</th><th scope="col">Size</th><th scope="col">Line Height</th><th scope="col">Weight</th><th scope="col">Tracking</th></tr></thead>
            <tbody>
              {SCALES[plat].map(([name, size, line, weight, tracking, sample, style]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td className="typ-sample" style={style}>{sample}</td>
                  <td>{size}px</td><td>{line}px</td><td>{weight}</td><td>{tracking}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </article>
  )
}
