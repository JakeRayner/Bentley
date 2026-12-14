// Example: the in-car Home, built from design system parts only, as the Figma screen "In-car / Home".
// The drive mode switch relights it; the mode light, the tiles and the Detox button are the in-car components.
import React, { useState } from 'react'
import '../ds/board.css'
import { InCarHome } from '../ds/Templates.jsx'

const MODES = [['bentley', 'Bentley'], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']]
export default function InCar() {
  const [mode, setMode] = useState('bentley')
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>In-Car Home</h1><p className="pp-desc">The head unit Home, built from the in-car components only, as the Figma design.</p></header>
      <div className="pp-bar"><div className="pp-seg" role="group" aria-label="Drive mode">{MODES.map(([id, l]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{l}</button>)}</div></div>
      <div className="pp-ex pp-car hmi-stage" data-theme={mode}><InCarHome /></div>
    </article>
  )
}
