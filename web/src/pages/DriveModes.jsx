import React, { useState } from 'react'
import { MODES } from '../data.js'
import { Icon } from '../icons.jsx'

// The crystal is one alpha picture, tinted by the mode tokens in three passes:
// the body of the ribbon, the mid tone and the bright facets.
const U = 'url(./img/crystal-alpha.png)'
const two = { WebkitMaskImage: `${U},${U}`, maskImage: `${U},${U}` }
const three = { WebkitMaskImage: `${U},${U},${U}`, maskImage: `${U},${U},${U}` }
export function ModeTile({ m }) {
  const [on, setOn] = useState(true)
  return (
    <div className="dm-t" data-theme={m.id}>
      <div className="dm-x" aria-hidden="true">
        <span className="dm-g" />
        <span className="dm-r"><i className="dm-c dm-c0" style={two} /><i className="dm-c dm-c1" style={three} /><i className="dm-c dm-c2" style={three} /></span>
      </div>
      <span className="dm-o"><Icon name={m.icon} size={26} /></span>
      <h3>{m.name}</h3>
      <p>{m.desc}</p>
      <div className="dm-sw">{['--accent', '--accent-strong', '--accent-deep', '--accent-glow'].map(v => <i key={v} style={{ background: `var(${v})` }} />)}</div>
      <div className="dm-cur"><span>Curated Experience</span><button className="switch" role="switch" aria-checked={on} aria-label={`Curated Experience, ${m.name}`} onClick={() => setOn(!on)} /></div>
    </div>
  )
}
export default function DriveModes() {
  return (
    <article className="doc wide">
      <header className="doc-head"><h1>Drive Modes / Themes</h1></header>
      <div className="dm">{MODES.map(m => <ModeTile key={m.id} m={m} />)}</div>
    </article>
  )
}
