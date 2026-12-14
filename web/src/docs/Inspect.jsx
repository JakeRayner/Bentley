// Inspect: on an example page, every part is marked with what it is. Click any part and a card names the
// component and links to its page. The part still works as normal underneath.
import React, { useState } from 'react'
import { Icon } from '../icons.jsx'
import './inspect.css'

export const I = ({ n, to, children }) => <span className="ix" data-ds={n} data-to={to}>{children}</span>

export function Inspector({ children, className = '' }) {
  const [on, setOn] = useState(true)
  const [card, setCard] = useState(null)
  const click = e => {
    if (!on) return
    const el = e.target.closest('[data-ds]'); if (!el) { setCard(null); return }
    const box = e.currentTarget.getBoundingClientRect()
    setCard({ n: el.dataset.ds, to: el.dataset.to, x: e.clientX - box.left, y: e.clientY - box.top })
  }
  return (
    <div className={'ix-wrap ' + className} data-inspect={on ? 'on' : 'off'}>
      <div className="pp-seg ix-toggle" role="group" aria-label="Inspect components">
        <button type="button" aria-pressed={on} onClick={() => setOn(true)}>Inspect on</button>
        <button type="button" aria-pressed={!on} onClick={() => { setOn(false); setCard(null) }}>Off</button>
      </div>
      <div className="ix-area" onClickCapture={click}>
        {children}
        {card && (
          <div className="ix-card" style={{ left: card.x, top: card.y }} role="dialog" aria-label={card.n}>
            <span className="ix-k">Component</span>
            <b>{card.n}</b>
            {card.to && <a href={'#' + card.to} onClick={() => setCard(null)}>Open its page<Icon name="arrowRight" size={14} /></a>}
            <button type="button" className="ix-x" aria-label="Close" onClick={e => { e.stopPropagation(); setCard(null) }}><Icon name="close" size={16} /></button>
          </div>
        )}
      </div>
    </div>
  )
}
