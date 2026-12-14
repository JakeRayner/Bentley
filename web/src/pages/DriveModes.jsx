import React, { useState } from 'react'
import { Icon } from '../icons.jsx'
import './drivemodes.css'

// Drive Modes / Themes, as the Figma board "01 Colour, drive modes" (353:25829): one row per mode.
// Left, the mode tile (the crystal in the mode colour, the mode mark, name, line, swatches, Curated Experience).
// Right, the palette: the strong gradient, then Accent, Second, Background, Calm selected and Switch off.
// Values are the Figma theme variables of each mode (accent, accent/secondary, accent/deep, accent/strong,
// accent/subtle, accent/neon-start and neon-end, text/on-neon).
const MODES = [
  { id: 'bentley-light', theme: 'daylight', name: 'Bentley', title: 'Bentley, Light', light: true, icon: 'b', desc: 'A signature balance of performance and comfort',
    grad: ['#183319', '#2F5A31'], on: '#FFFFFF', accent: '#183319', second: '#466F47', deep: '#0F2210', calm: '#183319', off: '#EFF8EF', note: 'Bentley Green on white' },
  { id: 'bentley', theme: 'bentley', name: 'Bentley', title: 'Bentley, Dark', icon: 'b', desc: 'A signature balance of performance and comfort',
    grad: ['#FFFFFF', '#C9CDD3'], on: '#040404', accent: '#F2F4F7', second: '#B9BEC6', deep: '#3A3D42', calm: '#C9CDD3', off: '#2A2C30', note: 'White and silver, no tint' },
  { id: 'comfort', theme: 'comfort', name: 'Comfort', title: 'Comfort', icon: 'comfort', desc: 'A cocoon of extraordinary calm',
    grad: ['#D04A16', '#E2632A'], on: '#040404', accent: '#E0541E', second: '#991902', deep: '#7A170A', calm: '#C03C0E', off: '#3A1103', note: 'The darker, redder orange' },
  { id: 'sport', theme: 'sport', name: 'Sport', title: 'Sport', icon: 'sport', desc: 'Precision and power for an exhilarating drive',
    grad: ['#0F5FBF', '#1F74D2'], on: '#FFFFFF', accent: '#5AA5F2', second: '#2A3FC4', deep: '#0B2F66', calm: '#1F74D2', off: '#10184A', note: 'Production Torcal blue' },
  { id: 'refresh', theme: 'refresh', name: 'Refresh', title: 'Refresh', icon: 'refresh', desc: 'A natural boost for body and mind',
    grad: ['#2F7420', '#44822C'], on: '#FFFFFF', accent: '#9CC46A', second: '#2D6A22', deep: '#1C3A14', calm: '#4F8A30', off: '#15280F', note: 'Green' },
  { id: 'dirt-trail', theme: 'dirt-trail', name: 'Dirt & Trail', title: 'Dirt & Trail', icon: 'dirt', desc: 'Optimised stability and clearance for rugged terrain',
    grad: ['#F3E6E0', '#B98674'], on: '#040404', accent: '#F4EBE7', second: '#7A3E14', deep: '#40282E', calm: '#B5806C', off: '#2E1A0A', note: 'Earth, brown orange' },
  { id: 'snow-grass', theme: 'snow-grass', name: 'Snow & Grass', title: 'Snow & Grass', icon: 'snow', desc: 'Enhanced traction and control on slippery surfaces',
    grad: ['#F4F6F8', '#96A3B0'], on: '#040404', accent: '#EEF1F4', second: '#7FA79B', deep: '#272C33', calm: '#8A96A2', off: '#1E2A26', note: 'Ice grey, grey emerald' },
]
const SW = [['accent', 'Accent', 'Icons, needle'], ['second', 'Second', 'Crystal, streaks'], ['deep', 'Background', 'Mode background', true], ['calm', 'Calm selected', 'Quiet selection'], ['off', 'Switch off', 'Off track']]

// The crystal is one alpha picture, tinted in three passes: the body of the ribbon, the mid tone and the bright facets.
const U = 'url(./img/crystal-alpha.png)'
const two = { WebkitMaskImage: `${U},${U}`, maskImage: `${U},${U}` }
const three = { WebkitMaskImage: `${U},${U},${U}`, maskImage: `${U},${U},${U}` }
const vars = m => ({ '--accent': m.accent, '--accent-strong': m.calm, '--accent-deep': m.deep, '--accent-glow': m.accent, '--curated': `linear-gradient(180deg,${m.grad[0]},${m.grad[1]})`, '--dm-on': m.on })

export function ModeTile({ m }) {
  const [on, setOn] = useState(true)
  return (
    <div className="dm-t" data-theme={m.theme} style={vars(m)}>
      <div className="dm-x" aria-hidden="true">
        <span className="dm-g" />
        <span className="dm-r"><i className="dm-c dm-c0" style={two} /><i className="dm-c dm-c1" style={three} /><i className="dm-c dm-c2" style={three} /></span>
      </div>
      <span className="dm-o"><Icon name={m.icon} size={26} /></span>
      <h3>{m.name}</h3>
      <p>{m.desc}</p>
      <div className="dm-sw" aria-hidden="true">
        {[m.accent, m.off, `color-mix(in srgb,${m.accent} 24%,#040404)`, `color-mix(in srgb,${m.accent} 70%,#040404)`].map((c, i) => <i key={i} style={{ background: c }} />)}
      </div>
      <p className="dm-cap">Accent, subtle, glow 24, glow 70</p>
      <p className="dm-note">{m.note}</p>
      <div className="dm-cur"><span>Curated Experience</span><button className="switch" role="switch" aria-checked={on} aria-label={`Curated Experience, ${m.title}`} onClick={() => setOn(!on)} /></div>
    </div>
  )
}

function Palette({ m }) {
  return (
    <div className={'dm-p' + (m.light ? ' is-light' : '')}>
      <div className="dm-grad" style={{ background: `linear-gradient(180deg,${m.grad[0]},${m.grad[1]})`, color: m.on }}>
        <h3>{m.title}</h3>
        <p><span>Gradient</span><b>{m.grad[0]} → {m.grad[1]}</b></p>
      </div>
      {SW.map(([k, n, use, toBlack]) => (
        <figure key={k} className="dm-s">
          <i style={{ background: toBlack ? `linear-gradient(135deg,${m[k]},#040404)` : m[k] }} className={m[k] === '#FFFFFF' || m[k] === '#EFF8EF' ? 'edge' : ''} />
          <figcaption><b>{n}</b><span className="dm-hex">{toBlack ? m[k] + ' → black' : m[k]}</span><span className="dm-use">{use}</span></figcaption>
        </figure>
      ))}
    </div>
  )
}

export default function DriveModes() {
  return (
    <article className="bd dmp">
      <header><h1>Drive Modes / Themes</h1></header>
      <div className="dm-rows">
        {MODES.map(m => (
          <section key={m.id} className="dm-row" aria-label={m.title}>
            <ModeTile m={m} />
            <Palette m={m} />
          </section>
        ))}
      </div>
    </article>
  )
}
