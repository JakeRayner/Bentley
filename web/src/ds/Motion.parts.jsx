// Motion, in use: the real design system components, animated with the motion tokens.
// Each card is the live component (press it, or press Play for the whole sequence) and its timings underneath.
// The Brand | In-Car switch shows the same motion on both: one set of timings for car, web and app.
import React, { useEffect, useRef, useState } from 'react'
import { Icon } from '../icons.jsx'
import { Spinner, Stage } from './Controls.kit.jsx'
import './Controls.css'
import './Inputs.css'
import { ImageStack } from './WebImagery.jsx'

const reduced = () => typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches
const tok = (el, kind, n) => {
  const v = getComputedStyle(el).getPropertyValue(`--motion-${kind}-${n}`).trim()
  if (kind === 'ease') return v || 'linear'
  // the token may read as 320ms or, once the build has shortened it, .32s: both are 320 ms
  const num = parseFloat(v), ms = isNaN(num) ? 200 : /ms\s*$/.test(v) ? num : num * 1000
  return reduced() ? Math.min(ms, 200) : ms
}
const wait = ms => new Promise(r => setTimeout(r, ms))
// run keyframes on el with a duration and easing token
const anim = (el, frames, d, e, extra = {}) => el ? el.animate(reduced() ? frames.map(f => ({ opacity: f.opacity ?? 1 })) : frames, { duration: tok(el, 'duration', d), easing: tok(el, 'ease', e), fill: 'both', ...extra }).finished.catch(() => {}) : Promise.resolve()

// What each example uses: [part, tokens and detail]. The duration and easing tokens are listed under each card,
// and the Duration and Easing sections list the examples that use each one.
export const SPECS = {
  'Button': [['Press', 'instant, standard, scale to 97%'], ['Label to spinner', 'quick, enter'], ['Spinner to tick', 'quick, enter'], ['Back to rest', 'after 1.6 s, quick']],
  'Switch': [['Knob', 'quick, standard, 20 px'], ['Track colour', 'quick, standard'], ['Press', 'instant']],
  'Segmented Control': [['Selection', 'quick, standard, slides'], ['Label colour', 'quick, standard']],
  'Tabs': [['Line', 'quick, standard, slides to the new tab'], ['Label', 'quick, standard']],
  'Input': [['Label', 'quick, standard, rises and shrinks'], ['Line or outline', 'quick, standard'], ['Error message', 'quick, enter, fades in']],
  'Accordion': [['Open', 'base, enter, height and fade'], ['Close', 'quick, exit'], ['Plus to minus', 'quick, standard']],
  'Toast': [['Enter', 'base, enter, pops up from the foot of the screen'], ['Hold', '4 s (2 s here)'], ['Exit', 'quick, exit, drops back down']],
  'Alert': [['Scrim', 'quick, standard, fades in'], ['Enter', 'base, enter, fades in from 96%'], ['Exit', 'quick, exit'], ['In-car', 'fully on screen within 320 ms']],
  'Sheet': [['Enter', 'base, enter, slides up from the foot'], ['Exit', 'quick, exit, slides back down'], ['Large panels', 'slow, enter']],
  'Drive Mode': [['Strip, ring, light', 'slow, bentley, all together'], ['Mode name', 'slow, bentley, softens in'], ['Dial', 'slow, one detent per mode']],
  'Parallax': [['Back image', 'linear, tied to scroll, up 14 px'], ['Front image', 'linear, tied to scroll, down 8 px'], ['Rule', 'a few pixels only; none with reduced motion']],
}
const DUR = ['instant', 'quick', 'base', 'slow', 'deliberate', 'ambient'], EASE = ['standard', 'enter', 'exit', 'bentley', 'linear']
const words = t => (SPECS[t] || []).flatMap(([, v]) => v.toLowerCase().split(/[^a-z]+/))
export const usesOf = t => ({ dur: DUR.filter(d => words(t).includes(d)), ease: EASE.filter(e => words(t).includes(e)) })
export const usedBy = tok => Object.keys(SPECS).filter(t => words(t).includes(tok))
const cap = s => s[0].toUpperCase() + s.slice(1)

function Card({ title, spec, onPlay, children, car, light }) {
  const [playing, setPlaying] = useState(false)
  const on = useRef(false)
  // Play runs the sequence once, then the component is back at rest and the button reads Play again.
  // Stop ends it early: each sequence checks ok() between steps and goes straight back to rest.
  const busy = useRef(false)
  const start = async () => {
    if (on.current) { on.current = false; setPlaying(false); return }
    if (busy.current) return
    on.current = true; busy.current = true; setPlaying(true)
    try { await onPlay(() => on.current) } finally { busy.current = false; on.current = false; setPlaying(false) }
  }
  useEffect(() => () => { on.current = false }, [])
  const u = usesOf(title)
  return (
    <figure className="mc">
      <figcaption className="mc-h"><h3>{title}</h3>{onPlay && (
        <button type="button" className="ctl-btn tertiary sm mc-play" onClick={start} aria-pressed={playing} aria-label={(playing ? 'Stop ' : 'Play ') + title}>
          <Icon name={playing ? 'stop' : 'play'} size={16} /><span>{playing ? 'Stop' : 'Play'}</span>
        </button>)}
      </figcaption>
      <Stage exp={car ? 'car' : 'brand'} shellLight={car ? false : light} cls="ctl"><div className={'mc-stage inp-stage ' + (car ? 'inp-car' : 'inp-brand')}>{children}</div></Stage>
      <dl className="mc-uses">
        <div><dt>Duration</dt><dd>{u.dur.length ? u.dur.map(cap).join(', ') : 'Tied to scroll'}</dd></div>
        <div><dt>Easing</dt><dd>{u.ease.map(cap).join(', ')}</dd></div>
      </dl>
      <dl className="mc-spec">{spec.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
    </figure>
  )
}

// 1. Button: press, loading, success, back to rest
function ButtonMotion(p) {
  const [st, setSt] = useState('rest')
  const b = useRef(null), run = useRef(0)
  const play = async () => {
    const id = ++run.current
    await anim(b.current, [{ transform: 'scale(1)' }, { transform: 'scale(.97)' }, { transform: 'scale(1)' }], 'instant', 'standard')
    setSt('loading'); await wait(1400); if (id !== run.current) return
    setSt('done'); await wait(1600); if (id !== run.current) return
    setSt('rest')
  }
  useEffect(() => { const el = b.current && b.current.firstChild; anim(el, [{ opacity: 0, transform: 'translateY(4px)' }, { opacity: 1, transform: 'none' }], 'quick', 'enter') }, [st])
  return (
    <Card {...p} title="Button" onPlay={play} spec={SPECS['Button']}>
      <button ref={b} type="button" className="ctl-btn primary lg" aria-busy={st === 'loading'} onClick={play}>
        {st === 'loading' ? <span className="mc-in"><Spinner size={22} /></span> : st === 'done' ? <span className="mc-in"><Icon name="check" size={20} />Saved</span> : <span className="mc-in">{p.car ? 'Start Detox' : 'Create your own'}</span>}
      </button>
    </Card>
  )
}

// 2. Switch: the knob slides, the track takes the on colour
function SwitchMotion(p) {
  const [on, setOn] = useState(false)
  const play = async () => { setOn(true); await wait(1400); setOn(false); await wait(300) }
  return (
    <Card {...p} title="Switch" onPlay={play} spec={SPECS['Switch']}>
      <button type="button" role="switch" className="ctl-swbtn mc-sw" aria-label="Speed warning" aria-checked={on} onClick={() => setOn(!on)}><span className="ctl-sw" data-on={on} /></button>
    </Card>
  )
}

// 3. Segmented control: the selected fill slides to the new segment
const SEGS = ['Off', 'On', 'Auto']
function SegmentedMotion(p) {
  const [sel, setSel] = useState(0)
  const play = async ok => { for (const i of [1, 2, 0]) { if (!ok()) break; setSel(i); await wait(900) } setSel(0) }
  return (
    <Card {...p} title="Segmented Control" onPlay={play} spec={SPECS['Segmented Control']}>
      <div className="ctl-segs mc-segs" role="group" aria-label="Headlights" style={{ '--mc-i': sel }}>
        <i className="mc-thumb" aria-hidden="true" />
        {SEGS.map((t, i) => <button key={t} type="button" className="ctl-seg" aria-pressed={sel === i} onClick={() => setSel(i)}><span>{t}</span></button>)}
      </div>
    </Card>
  )
}

// 4. Tabs: the line slides under the new tab
const TABS = ['Driving', 'Comfort', 'Lighting']
function TabsMotion(p) {
  const [sel, setSel] = useState(0)
  const play = async ok => { for (const i of [1, 2, 0]) { if (!ok()) break; setSel(i); await wait(900) } setSel(0) }
  return (
    <Card {...p} title="Tabs" onPlay={play} spec={SPECS['Tabs']}>
      <div className="ctl-tabs mc-tabs" role="tablist" aria-label="Settings" style={{ '--mc-i': sel }}>
        {TABS.map((t, i) => <button key={t} type="button" role="tab" className="ctl-tab" aria-selected={sel === i} onClick={() => setSel(i)}><span>{t}</span></button>)}
        <i className="mc-line" aria-hidden="true" />
      </div>
    </Card>
  )
}

// 5. Input: focus lifts the label and draws the line
function InputMotion(p) {
  const r = useRef(null)
  const [v, setV] = useState('')
  // focus, type, hold, clear again, leave: the field ends as it began
  const play = async ok => { const el = r.current; el.focus(); setV(''); for (const ch of 'Crewe') { if (!ok()) break; await wait(140); setV(s => s + ch) } if (ok()) await wait(1400); for (let k = 0; k < 5; k++) { await wait(70); setV(s => s.slice(0, -1)) } setV(''); await wait(300); el.blur(); await wait(300) }
  return (
    <Card {...p} title="Input" onPlay={play} spec={SPECS['Input']}>
      <div className="inp-wrap inp-text mc-inp">
        <div className="inp-field" data-empty={v === ''}>
          <input ref={r} id="mc-inp" className="inp-ctl" value={v} onChange={e => setV(e.target.value)} autoComplete="off" />
          <label htmlFor="mc-inp" className="inp-label">Destination</label>
        </div>
      </div>
    </Card>
  )
}

// 6. Accordion: the body opens above the line, plus folds into minus
function AccordionMotion(p) {
  const [open, setOpen] = useState(false)
  // opens, stays open long enough to read, closes
  const play = async () => { setOpen(true); await wait(2400); setOpen(false); await wait(400) }
  return (
    <Card {...p} title="Accordion" onPlay={play} spec={SPECS['Accordion']}>
      <div className="mc-acc" data-open={open}>
        <button type="button" className="mc-acc-h" aria-expanded={open} onClick={() => setOpen(!open)}><span>Charging made easy</span><i aria-hidden="true" /></button>
        <div className="mc-acc-b"><div><p>Charge at home overnight, or at over 400,000 public points.</p></div></div>
      </div>
    </Card>
  )
}

// 7. Toast: rises in, holds, leaves by itself
function ToastMotion(p) {
  const t = useRef(null), busy = useRef(false)
  const play = async () => {
    if (busy.current) return; busy.current = true
    const el = t.current; el.hidden = false
    // pops up from below the foot of the screen, like toast: rises past its place by a few pixels, then settles
    await anim(el, [{ opacity: 0, transform: 'translateY(calc(100% + 24px))' }, { opacity: 1, transform: 'translateY(-6px)', offset: .72 }, { opacity: 1, transform: 'none' }], 'base', 'enter')
    await wait(2000)
    await anim(el, [{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateY(calc(100% + 24px))' }], 'quick', 'exit')
    el.hidden = true; busy.current = false
  }
  return (
    <Card {...p} title="Toast" onPlay={play} spec={SPECS['Toast']}>
      <div className="mc-screen">
        <div ref={t} className="mc-toast" role="status" hidden><Icon name="check" size={20} /><span>Cabin ready by 07:30</span></div>
      </div>
    </Card>
  )
}

// 8. Alert: the scrim fades, the alert settles from 96%
function AlertMotion(p) {
  const s = useRef(null), a = useRef(null)
  const [show, setShow] = useState(false)
  const open = async () => { setShow(true); await wait(0); anim(s.current, [{ opacity: 0 }, { opacity: 1 }], 'quick', 'standard'); await anim(a.current, [{ opacity: 0, transform: 'scale(.96)' }, { opacity: 1, transform: 'none' }], 'base', 'enter') }
  const close = async () => { anim(s.current, [{ opacity: 1 }, { opacity: 0 }], 'quick', 'exit'); await anim(a.current, [{ opacity: 1 }, { opacity: 0, transform: 'scale(.98)' }], 'quick', 'exit'); setShow(false) }
  // on screen for a good two and a half seconds before it leaves
  const play = async () => { await open(); await wait(2600); await close() }
  return (
    <Card {...p} title="Alert" onPlay={play} spec={SPECS['Alert']}>
      <div className="mc-screen">
        {show && <><div ref={s} className="mc-scrim" /><div ref={a} className="mc-alert" role="alertdialog" aria-label="Tyre pressure"><b>Tyre pressure</b><span>Front left is low. Check soon.</span><button type="button" className="ctl-btn primary sm" onClick={close}><span>OK</span></button></div></>}
      </div>
    </Card>
  )
}

// 9. Sheet: slides up from the foot, slides back down
function SheetMotion(p) {
  const r = useRef(null), busy = useRef(false)
  const play = async () => {
    if (busy.current) return; busy.current = true
    const el = r.current; el.hidden = false
    await anim(el, [{ transform: 'translateY(100%)' }, { transform: 'none' }], 'base', 'enter')
    await wait(2000)
    await anim(el, [{ transform: 'none' }, { transform: 'translateY(100%)' }], 'quick', 'exit')
    el.hidden = true; busy.current = false
  }
  return (
    <Card {...p} title="Sheet" onPlay={play} spec={SPECS['Sheet']}>
      <div className="mc-screen"><div ref={r} className="mc-sheet" hidden><i /><b>Climate</b><span>21.5°, Automatic</span></div></div>
    </Card>
  )
}

// 10. Drive mode, as in the car: the mode marks sit on a strip with the chosen one held in the centre ring.
// Turning the dial slides the strip one mark; the ring, the mark and the light take the new colour together. 560 ms, easing out.
const MODE_C = [['bentley', 'Bentley', 'b', '#F2F4F7'], ['comfort', 'Comfort', 'comfort', '#E0541E'], ['sport', 'Sport', 'sport', '#5AA5F2'], ['refresh', 'Refresh', 'refresh', '#9CC46A'], ['dirt-trail', 'Dirt & Trail', 'dirt', '#B07850'], ['snow-grass', 'Snow & Grass', 'snow', '#7EB4A5']]
function ModeMotion(p) {
  const [i, setI] = useState(0)
  const n = MODE_C.length
  const turn = d => setI(x => x + d)
  const play = async ok => { let k = 0; for (; k < n && ok(); k++) { turn(1); await wait(1100) } if (k < n) turn(n - k) }
  const at = ((i % n) + n) % n, [, name, , col] = MODE_C[at]
  const strip = [-2, -1, 0, 1, 2].map(o => o)
  return (
    <Card {...p} title="Drive Mode" onPlay={play} spec={SPECS['Drive Mode']}>
      <div className="mc-screen mc-dm" style={{ '--mc-c': col }}>
        <span className="mc-mode-l" aria-hidden="true" />
        <div className="mc-dm-strip" role="radiogroup" aria-label="Drive mode">
          <div className="mc-dm-track" style={{ transform: `translateX(calc(${-i} * 88px))` }}>
            {Array.from({ length: n * 7 }, (_, k) => k - n * 3).map(k => { const m = MODE_C[((k % n) + n) % n]; return <button key={k} type="button" role="radio" aria-checked={k === i} aria-label={m[1]} className={'mc-dm-mark' + (k === i ? ' on' : '')} style={{ left: `calc(50% - 44px + ${k} * 88px)` }} onClick={() => setI(k)}><Icon name={m[2]} size={30} /></button> })}
          </div>
          <i className="mc-dm-ring" aria-hidden="true" />
        </div>
        <b key={at} className="mc-dm-name gl-swap">{name}</b>
        <button type="button" className="mc-dial" aria-label="Turn the drive mode dial" onClick={() => turn(1)} style={{ '--r': i * 60 + 'deg' }}><i /></button>
      </div>
    </Card>
  )
}

// 11. Parallax: an image stack opens a few pixels as the page scrolls past it
function ParallaxMotion(p) {
  const box = useRef(null)
  const play = async () => { const el = box.current; if (!el) return; el.scrollTo({ top: 0 }); await wait(80); el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' }); await wait(1800); el.scrollTo({ top: 0, behavior: 'smooth' }); await wait(900) }
  return (
    <Card {...p} title="Parallax" onPlay={play} spec={SPECS['Parallax']}>
      <div ref={box} className="mc-scroll"><div className="mc-scroll-in"><div className="mc-scroll-stack"><ImageStack side="right" /></div></div></div>
    </Card>
  )
}

const ALL = [ButtonMotion, SwitchMotion, SegmentedMotion, TabsMotion, InputMotion, AccordionMotion, ToastMotion, AlertMotion, SheetMotion, ModeMotion, ParallaxMotion]
export function ComponentsInMotion({ shellLight }) {
  // Light shows the brand components, Dark and Glass the vehicle's
  const car = !shellLight
  return (
    <div className="mc-wrap">
      <div className="mc-grid">{ALL.map((C, k) => <C key={k + String(car)} car={car} light={shellLight} />)}</div>
    </div>
  )
}
