import React, { useState } from 'react'
import { MODES } from '../data.js'
import { Icon } from '../icons.jsx'
import FigmaPage from '../docs/FigmaPage.jsx'

const mask = { WebkitMaskImage: 'url(./img/crystal-alpha.png)', maskImage: 'url(./img/crystal-alpha.png)' }
export function ModeTile({ m }) {
  const [on, setOn] = useState(true)
  return (
    <div className="dm-t" data-theme={m.id}>
      <div className="dm-x" aria-hidden="true"><span className="dm-g" /><span className="dm-c" style={mask} /></div>
      <span className={'dm-o' + (m.id === 'bentley' ? ' nob' : '')}><Icon name={m.icon} size={28} /></span>
      <h3>{m.name}</h3>
      <p>{m.desc}</p>
      <div className="dm-sw">{['--accent', '--accent-strong', '--accent-deep', '--accent-neon-end'].map(v => <i key={v} style={{ background: `var(${v})` }} />)}</div>
      <div className="dm-cur"><span>Curated Experiences</span><button className="switch" role="switch" aria-checked={on} aria-label={`Curated Experiences, ${m.name}`} onClick={() => setOn(!on)} /></div>
    </div>
  )
}
export default function DriveModes(props) {
  return (
    <>
      <article className="doc wide" style={{ paddingBottom: 24 }}>
        <header className="doc-head"><h1>Drive Modes</h1></header>
        <div className="dm">{MODES.map(m => <ModeTile key={m.id} m={m} />)}</div>
      </article>
      <FigmaPage title="" v={{ car: { dark: '353:25829' } }} only={['Materials']} {...props} exp="car" />
    </>
  )
}
