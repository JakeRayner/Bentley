// Motion: one set of durations, easings and patterns for the car, the website and the app.
// Tokens live in materials.css (--motion-duration-*, --motion-ease-*); Figma holds the same durations in the Motion collection.
import React, { useRef, useState } from 'react'
import './board.css'
import './Motion.css'
import './Controls.css'
import { Icon } from '../icons.jsx'
import { ComponentsInMotion, usedBy } from './Motion.parts.jsx'

// [name, ms, use]
export const DURATIONS = [
  ['instant', 100, 'Press and focus feedback'],
  ['quick', 200, 'Switch, selection, hover, exits'],
  ['base', 320, 'Toast, alert, sheet and page enter'],
  ['slow', 560, 'Drive mode, mode selector, large panels'],
  ['deliberate', 800, 'Kombi start-up steps, hero reveal'],
  ['ambient', 1200, 'Ambient light and start-up light'],
]
// [name, cubic-bezier points or null for linear, use]
export const EASINGS = [
  ['standard', [0.4, 0, 0.2, 1], 'State changes on screen'],
  ['enter', [0.3, 0.7, 0.2, 1], 'Things arriving'],
  ['exit', [0.4, 0, 1, 1], 'Things leaving'],
  ['bentley', [0.6, 0, 0.1, 1], 'Drive mode, start-up, big moments'],
  ['linear', null, 'Live data only: gauges, progress'],
]
const bez = p => p ? `cubic-bezier(${p.join(', ')})` : 'linear'

const reduced = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const cssVar = (el, name) => getComputedStyle(el).getPropertyValue(name).trim()

// A square crosses its track with one token. Reduced motion: the square fades to the end instead of travelling.
function Track({ dur = 'slow', ease = 'standard', label }) {
  const sq = useRef(null), anim = useRef(null)
  const [state, setState] = useState('idle')
  const play = () => {
    const el = sq.current
    if (!el) return
    if (state === 'running' && anim.current) { anim.current.cancel(); setState('idle'); return }
    if (anim.current) anim.current.cancel()
    const raw = cssVar(el, '--motion-duration-' + dur)
    const ms = parseFloat(raw) * (/\d\s*s$/.test(raw) && !/ms$/.test(raw) ? 1000 : 1)
    const easing = cssVar(el, '--motion-ease-' + ease) || 'linear'
    const dist = el.parentNode.clientWidth - el.offsetWidth
    const frames = reduced()
      ? [{ transform: `translateX(${dist}px)`, opacity: 0 }, { transform: `translateX(${dist}px)`, opacity: 1 }]
      : [{ transform: 'translateX(0)' }, { transform: `translateX(${dist}px)` }]
    setState('running')
    anim.current = el.animate(frames, { duration: reduced() ? 200 : ms, easing, fill: 'forwards' })
    anim.current.finished.then(() => setState('done')).catch(() => {})
  }
  return (
    <div className="mo-run">
      <button type="button" className="ctl-btn tertiary sm mc-play" onClick={play} aria-label={(state === 'running' ? 'Stop ' : 'Play ') + label}><Icon name={state === 'running' ? 'stop' : 'play'} size={16} /><span>{state === 'running' ? 'Stop' : 'Play'}</span></button>
      <div className="mo-track" data-state={state}><span ref={sq} className="mo-sq" aria-hidden="true" /></div>
    </div>
  )
}

function Curve({ p }) {
  const s = 120, pt = (x, y) => `${x * s} ${s - y * s}`
  const d = p ? `M0 ${s} C${pt(p[0], p[1])} ${pt(p[2], p[3])} ${s} 0` : `M0 ${s} L${s} 0`
  return (
    <svg className="mo-curve" width={s} height={s} viewBox={`-1 -1 ${s + 2} ${s + 2}`} aria-hidden="true">
      <rect x="0" y="0" width={s} height={s} className="mo-curve-box" />
      {p && <path d={`M0 ${s} L${pt(p[0], p[1])} M${s} 0 L${pt(p[2], p[3])}`} className="mo-curve-hand" />}
      <path d={d} className="mo-curve-line" />
    </svg>
  )
}

const Tok = ({ children }) => <p className="mo-tok">{children}</p>

function SwitchDemo() {
  const [on, setOn] = useState(false)
  return (
    <div className="mo-demo">
      <div className="mo-sw-row">
        <button type="button" role="switch" aria-checked={on} aria-label="Demo switch" className="mo-sw" onClick={() => setOn(v => !v)} />
        <div className="mo-seg" role="radiogroup" aria-label="Demo selection">
          {['Day', 'Week', 'Month'].map((t, i) => <button key={t} type="button" role="radio" aria-checked={(on ? 2 : 0) === i} onClick={() => setOn(i === 2)}>{t}</button>)}
        </div>
      </div>
      <Tok>quick, standard</Tok>
    </div>
  )
}

function SheetDemo() {
  const [open, setOpen] = useState(false)
  return (
    <div className="mo-demo">
      <div className={'mo-frame' + (open ? ' open' : '')}>
        <button type="button" className="mo-act" onClick={() => setOpen(true)}>Open Sheet</button>
        <div className="mo-scrim" onClick={() => setOpen(false)} aria-hidden="true" />
        <div className="mo-sheet" aria-hidden={!open} inert={open ? undefined : ''}>
          <p className="mo-sheet-t">Climate</p>
          <button type="button" className="mo-act" onClick={() => setOpen(false)}>Close</button>
        </div>
      </div>
      <Tok>Enter: base, enter</Tok>
      <Tok>Exit: quick, exit</Tok>
    </div>
  )
}

function ToastDemo() {
  const [show, setShow] = useState(false)
  const t = useRef(0)
  const fire = () => { setShow(true); clearTimeout(t.current); t.current = setTimeout(() => setShow(false), 2400) }
  return (
    <div className="mo-demo">
      <div className={'mo-frame' + (show ? ' toast' : '')}>
        <div className="mo-toast" role="status">{show ? 'Seat heating on' : ''}</div>
        <button type="button" className="mo-act" onClick={fire}>Show Toast</button>
      </div>
      <Tok>Enter: base, enter</Tok>
      <Tok>Exit: quick, exit</Tok>
    </div>
  )
}

function PageDemo() {
  const [n, setN] = useState(0)
  const [kind, setKind] = useState('push')
  const go = k => { setKind(k); setN(v => v + 1) }
  return (
    <div className="mo-demo">
      <div className="mo-frame">
        <div key={n} className={'mo-page ' + (n ? kind : '')}>
          <p className="mo-page-t">{n % 2 ? 'Vehicle' : 'Home'}</p>
          <div className="mo-acts">
            <button type="button" className="mo-act" onClick={() => go('push')}>Push</button>
            <button type="button" className="mo-act" onClick={() => go('fade')}>Fade</button>
          </div>
        </div>
      </div>
      <Tok>Push: base, enter</Tok>
      <Tok>Fade: base, standard</Tok>
    </div>
  )
}

function ModeDemo() {
  const [mode, setMode] = useState('bentley')
  return (
    <div className="mo-demo">
      <div className="mo-mode hmi-stage" data-theme={mode}>
        <span className="mo-mode-ring" aria-hidden="true" />
        <span className="mo-mode-name">{mode === 'bentley' ? 'Bentley' : 'Sport'}</span>
        <div className="mo-acts">
          {[['bentley', 'Bentley'], ['sport', 'Sport']].map(([k, t]) => (
            <button key={k} type="button" className="mo-act" aria-pressed={mode === k} onClick={() => setMode(k)}>{t}</button>
          ))}
        </div>
      </div>
      <Tok>ambient, bentley</Tok>
    </div>
  )
}

const REDUCED = [
  ['State Change', 'Instant'],
  ['Enter and Exit', 'Fade only, quick'],
  ['Navigation', 'Fade only, quick'],
  ['Drive Mode', 'Colour cross-fade, base'],
  ['Start-Up', 'Final state, fade in'],
]
const CAR = [
  ['Glanceable Zone', 'Nothing moves while driving except live data'],
  ['Alerts', 'Fully on screen within 320 ms, never queued behind another animation'],
  ['Drive Mode', 'Colour and light only, no movement'],
  ['Depth', 'No parallax'],
]

export default function Motion({ shellLight }) {
  return (
    <article className="bd mo">
      <header><h1>Motion</h1></header>

      <section className="bd-sec">
        <h2 className="bd-h">In Use</h2>
        <ComponentsInMotion shellLight={shellLight} />
      </section>


      <section className="bd-sec">
        <h2 className="bd-h">Duration</h2>
        <div className="mo-rows">
          {DURATIONS.map(([n, ms, use]) => (
            <div className="mo-row" key={n}>
              <div className="mo-name"><h3>{n[0].toUpperCase() + n.slice(1)}</h3><p>{use}</p></div>
              <div className="mo-val"><code>--motion-duration-{n}</code><span>{ms} ms</span></div>
              <Track dur={n} ease="standard" label={n + ' duration'} />
              <p className="mo-used"><b>Used in</b>{usedBy(n).join(', ') || { deliberate: 'Kombi start-up, hero reveal', ambient: 'Ambient light, start-up light' }[n]}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bd-sec">
        <h2 className="bd-h">Easing</h2>
        <div className="mo-eases">
          {EASINGS.map(([n, p, use]) => (
            <div className="mo-ease mo-box" key={n}>
              <Curve p={p} />
              <div className="mo-name"><h3>{n[0].toUpperCase() + n.slice(1)}</h3><p>{use}</p></div>
              <div className="mo-val"><code>--motion-ease-{n}</code><span>{bez(p)}</span></div>
              <Track dur="slow" ease={n} label={n + ' easing'} />
              <p className="mo-used"><b>Used in</b>{usedBy(n).join(', ') || 'Gauges, progress'}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="mo-two">
        <section className="bd-sec">
          <h2 className="bd-h">Reduced Motion</h2>
          <dl className="mo-list mo-box">
            {REDUCED.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>
        <section className="bd-sec">
          <h2 className="bd-h">In-Car</h2>
          <dl className="mo-list mo-box">
            {CAR.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
          </dl>
        </section>
      </div>
    </article>
  )
}
