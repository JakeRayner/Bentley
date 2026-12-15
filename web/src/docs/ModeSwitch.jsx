import React from 'react'
import './modeswitch.css'
import { Icon } from '../icons.jsx'

// Two modes, Light and Dark (Dark is the glass). Inside Dark, the Reduce transparency switch flattens every
// component on the page: black canvas, #121212 solid surfaces, no blur, no transparency. Keys: L and T.
export function ModeSwitch({ light, setLight, reduce, setReduce, inline }) {
  return (
    <div className={'ms' + (inline ? ' ms-inline' : '')}>
      <div className="pp-seg ms-tabs" role="tablist" aria-label="Mode">
        <button type="button" role="tab" aria-selected={light} aria-pressed={light} aria-label="Light" title="Light: Bentley Green and Heritage White on white (L)" onClick={() => setLight(true)}><Icon name="sun" size={18} /></button>
        <button type="button" role="tab" aria-selected={!light} aria-pressed={!light} aria-label="Dark" title="Dark: glass on black (L)" onClick={() => setLight(false)}><Icon name="moon" size={18} /></button>
      </div>
      {!light && (
        <button type="button" className="ms-rt" role="switch" aria-checked={reduce} aria-label="Reduce transparency" title="Flattens every component: black canvas, #121212 surfaces, no blur (T)" onClick={() => setReduce(!reduce)}>
          <span className="ms-sw" aria-hidden="true"><i /></span><span>Reduce transparency</span>
        </button>
      )}
    </div>
  )
}
