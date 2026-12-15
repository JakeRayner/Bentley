// Shared pieces for component pages: the stage a component sits on, its variants and captions, the matrix,
// the icons the Controls and Inputs boards use that icons.jsx does not carry yet, and the loading spinner.
// Layout classes are in board.css (.bd-spec, .bd-stage, .bd-vars, .bd-var, .bd-cap, .bd-mx).
import React, { useLayoutEffect, useRef, useState } from 'react'
import { Icon } from '../icons.jsx'
// the in-car selected tokens (--sel-*) live in Controls.css; every page that stages in-car parts through this kit needs them
import './Controls.css'

// Path data read from the Figma icon library (Brand design system page), 24 x 24 box: [path, x, y].
// Eye is the open pair of Eye Off (same outline and pupil); the library only holds Eye Off today.
const X = {
  chevronUp: [['M0 6L6 0L12 6', 6, 8.5]],
  chevronDown: [['M0 0L6 6L12 0', 6, 9.5]],
  eyeOff: [['M1.5 0L4.1 2.6M4.1 2.6L17.5 16M4.1 2.6C1.5 4.3 0 8 0 8C0 8 3.5 14.5 9.5 14.5C11.04 14.51 12.55 14.14 13.9 13.4M7.5 1.7C8.16 1.56 8.83 1.5 9.5 1.5C15.5 1.5 19 8 19 8C18.28 9.24 17.41 10.38 16.4 11.4M7.4 5.9C6.97 6.48 6.76 7.19 6.81 7.91C6.86 8.63 7.17 9.31 7.68 9.82C8.19 10.33 8.87 10.64 9.59 10.69C10.31 10.74 11.02 10.53 11.6 10.1', 2.5, 4]],
  eye: [['M0 8C0 8 3.5 1.5 9.5 1.5C15.5 1.5 19 8 19 8C19 8 15.5 14.5 9.5 14.5C3.5 14.5 0 8 0 8ZM12.5 8A3 3 0 1 1 6.5 8A3 3 0 1 1 12.5 8Z', 2.5, 4]],
}

// 1 px line at any size, the colour of its label. Falls back to the shared library icon by name.
export function XIcon({ name, size = 24 }) {
  const parts = X[name]
  if (!parts) return <Icon name={name} size={size} />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      {parts.map(([d, x, y], i) => <path key={i} d={d} transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

// Figma "Spinner": a ring, three quarters drawn (from 3 o'clock round to 12), inner radius 0.84.
export function Spinner({ size = 22 }) {
  const r = (size / 2) * 0.92, t = (size / 2) * 0.16, c = 2 * Math.PI * r
  return (
    <svg className="ctl-spin" width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      <circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth={t} strokeDasharray={`${c * 0.75} ${c * 0.25}`} />
    </svg>
  )
}

// Where a component sits: the soft shadow box. It names its own theme, so a part works alone on any page:
// Brand on the page surface, In-Car inside the in-car stage. back: the grey backing, for parts with their own white fill.
export function Stage({ exp, shellLight, cls, back, children }) {
  const car = exp === 'car'
  return (
    <div className={'bd-stage ' + (back ? 'back ' : '') + cls + '-stage ' + (car ? cls + '-car hmi-stage' : cls + '-brand')} data-theme={shellLight ? 'daylight' : 'bentley'}>
      {children}
    </div>
  )
}

// The room a stage has for its content: the width of the page column it sits in, less the stage's own padding.
// Kept up to date, so layouts that count columns follow the window. on: false skips the measuring.
export function useRoom(on = true) {
  const ref = useRef(null)
  const [room, setRoom] = useState(0)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !on) return undefined
    const host = el.closest('.bd-specs,.pp-ex') || el.closest('.bd') || el.parentNode
    const stage = el.closest('.bd-stage')
    const px = (node, a, b) => { const cs = getComputedStyle(node); return parseFloat(cs[a]) + parseFloat(cs[b]) }
    const read = () => setRoom(Math.floor(host.clientWidth - px(host, 'paddingLeft', 'paddingRight') - (stage ? px(stage, 'paddingLeft', 'paddingRight') : 0)))
    read()
    if (typeof ResizeObserver === 'undefined') return undefined
    const ro = new ResizeObserver(read)
    ro.observe(host)
    return () => ro.disconnect()
  }, [on])
  return [ref, room]
}
// How many columns of width w fit in the room, with the gap between them and lead px taken first.
const fit = (room, w, gap, max, lead = 0) => Math.max(1, Math.min(max, Math.floor(((room || 1e5) - lead + gap) / (w + gap))))
const GAP = 24

// Variants inside a stage. Small pieces sit in a row and wrap; col stacks bars that share a width.
// w: every variant is this wide, so they sit on a grid, as many to a row as the page holds, and the stage hugs them.
export function Vars({ col, w, className, children, ...rest }) {
  const [ref, room] = useRoom(!!w)
  const n = w ? fit(room, w, GAP, React.Children.count(children)) : 0
  return (
    <div ref={ref} className={'bd-vars' + (col ? ' col' : '') + (w ? ' grid' : '') + (className ? ' ' + className : '')}
      style={w ? { gridTemplateColumns: `repeat(${n},${w}px)` } : undefined} {...rest}>{children}</div>
  )
}
// One variant at its real size, with its name underneath when it has one. top: the name sits above it
// (fields that grow a message underneath); the component stays first in the markup.
export const Var = ({ name, top, children }) => (
  <div className={'bd-var' + (top ? ' top' : '')}>{children}{name && <p className="bd-cap">{name}</p>}</div>
)
// A page that holds several kinds of one component (Buttons, Inputs): each kind is a Group, a small
// sub-heading over its variants, and the Groups stack inside the part's one stage. Styles: Controls.css.
export const Groups = ({ className, children }) => <div className={'bd-vars ctl-groups' + (className ? ' ' + className : '')}>{children}</div>
export const Group = ({ title, children }) => (
  <section className="bd-spec ctl-group"><h2 className="ctl-gh">{title}</h2>{children}</section>
)
// One component on a board page: its title, then its stage. wide: takes a full row.
export const Spec = ({ title, wide, children, ...rest }) => (
  <div className={'bd-spec' + (wide ? ' wide' : '')} {...rest}><h3>{title}</h3>{children}</div>
)

// A matrix in a stage: cols across the top (states), rows down the side (types), cell(row, col) in each square.
// Components keep their real size, so the matrix is cut into as many columns as the page holds and the rest
// follow underneath, each cut with its own heads. Row names sit on the left when that costs no column, otherwise above the row.
// cols, rows: [key, name]. colW: the widest component. top: rows align to the top, labelTop px down to meet the component.
export function Matrix({ exp, shellLight, cls, label, cols, rows, colW, labelW = 144, top, labelTop = 0, cell, children }) {
  const [ref, room] = useRoom()
  const named = rows.length > 1
  const fitAbove = fit(room, colW, GAP, cols.length)
  const fitLeft = fit(room, colW, GAP, cols.length, labelW + GAP)
  // row names go on the left only when a whole component still fits beside them; on a phone they sit above
  const left = named && fitLeft >= fitAbove && labelW + GAP + colW <= (room || 1e5)
  const n = left ? fitLeft : fitAbove
  const cuts = []
  for (let i = 0; i < cols.length; i += n) cuts.push(cols.slice(i, i + n))
  return (
    <Stage exp={exp} shellLight={shellLight} cls={cls}>
      <div className="bd-mxs" ref={ref}>
        {cuts.map((cut, k) => (
          <div key={n + '-' + k} className={'bd-mx' + (top ? ' top' : '') + (left ? '' : ' above')} role="table" aria-label={label}
            style={{ gridTemplateColumns: (left ? labelW + 'px ' : '') + `repeat(${cut.length},${colW}px)` }}>
            <div className="bd-mx-r" role="row">
              {left && <span role="columnheader"><span className="bd-sr">Type</span></span>}
              {cut.map(([ck, cn]) => <span key={ck} className="bd-cap" role="columnheader">{cn}</span>)}
            </div>
            {rows.map(([rk, rn]) => (
              <div key={rk} className="bd-mx-r" role="row">
                {named && <span className="bd-cap bd-mx-l" role="rowheader" style={left && top ? { paddingTop: labelTop } : undefined}>{rn}</span>}
                {cut.map(([ck]) => <div key={ck} className="bd-mx-c" role="cell">{cell(rk, ck)}</div>)}
              </div>
            ))}
          </div>
        ))}
        {children}
      </div>
    </Stage>
  )
}

// A type grid, laid out as the Figma button and input boards: one row per type (the name on the left, in caps),
// one column per state (the names along the top). Columns share the width of the page, so a row never wraps:
// every type stays on one line, and the grid scrolls sideways only when the page is narrower than its columns.
// cols, rows: [key, name]. cell(row, col) draws one component. min: the narrowest a column may get.
export function TypeGrid({ label, cols, rows, cell, min = 160, labelW = 150, className }) {
  return (
    <div className={'tg-scroll' + (className ? ' ' + className : '')}>
      <div className="tg" role="table" aria-label={label} style={{ gridTemplateColumns: `${labelW}px repeat(${cols.length},minmax(${min}px,1fr))` }}>
        <div className="tg-r" role="row">
          <span role="columnheader"><span className="bd-sr">Type</span></span>
          {cols.map(([k, n]) => <span key={k} className="tg-h" role="columnheader">{n}</span>)}
        </div>
        {rows.map(([rk, rn]) => (
          <div key={rk} className="tg-r" role="row">
            <span className="tg-l" role="rowheader">{rn}</span>
            {cols.map(([ck]) => <div key={ck} className="bd-var tg-c" role="cell">{cell(rk, ck)}</div>)}
          </div>
        ))}
      </div>
    </div>
  )
}

// Tabs: one line under the row that slides to the selected tab (quick, standard). The tabs themselves carry no line,
// so nothing switches on in place while the line is still travelling.
export function useTabLine(sel) {
  const ref = React.useRef(null)
  React.useLayoutEffect(() => {
    const el = ref.current; if (!el) return undefined
    const place = () => { const t = el.querySelectorAll('[role=tab]')[sel]; if (t) { el.style.setProperty('--tl-x', t.offsetLeft + 'px'); el.style.setProperty('--tl-w', t.offsetWidth + 'px') } }
    place(); const ro = new ResizeObserver(place); ro.observe(el); return () => ro.disconnect()
  }, [sel])
  return ref
}
export const TabLine = () => <i className="ctl-tabline" aria-hidden="true" />
