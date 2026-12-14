import React from 'react'
import { LIB, ALIAS } from './icon-paths.js'
// Every icon comes from the Figma icon library (icon-paths.js): a 24 x 24 box, 1 px line at any size,
// always the colour of its label. The Bentley B is the real mark, filled.
// Drawn by hand only where the library has no icon yet.
const DRAWN = { swap: 'M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4' }
export const ICON_NAMES = [...Object.keys(ALIAS), ...Object.keys(DRAWN)]
export const ICON_SOURCE = n => ALIAS[n] || 'drawn, not in the library'
export function Icon({ name, size = 24, title }) {
  const parts = LIB[ALIAS[name]] || LIB[name]
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title} data-icon={parts ? (ALIAS[name] || name) : undefined} style={{ flex: 'none', display: 'block' }}>
      {parts
        ? parts.map(([d, x, y, k], i) => k === 'f'
          ? <path key={i} d={d} transform={`translate(${x} ${y})`} fill="currentColor" fillRule="evenodd" />
          : <path key={i} d={d} transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)
        : <path d={DRAWN[name] || ''} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />}
    </svg>
  )
}
// Telltales: 2 px line, regulated colours that never change with the theme.
const T = {
  beam: { d: 'M4 6h6M4 12h6M4 18h6M13 5c5 0 7 3 7 7s-2 7-7 7z', c: 'var(--telltale-blue)', label: 'Main beam' },
  dipped: { d: 'M4 8l6-2M4 13l6-2M4 18l6-2M13 5c5 0 7 3 7 7s-2 7-7 7z', c: 'var(--telltale-green)', label: 'Dipped beam' },
  warn: { d: 'M12 4 21 20H3zM12 10v5M12 17.500v.500', c: 'var(--telltale-yellow)', label: 'General warning' },
  brake: { d: 'M12 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14zM12 8.500v4.500M12 15.500v.500M4 7a9 9 0 0 0 0 10M20 7a9 9 0 0 1 0 10', c: 'var(--telltale-red)', label: 'Brake system' },
  belt: { d: 'M12 3a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5zM7 21v-8a5 5 0 0 1 10 0v8M8 11l9 8', c: 'var(--telltale-red)', label: 'Seat belt' },
  ready: { d: 'M3 16v-3l2-5h14l2 5v3zM6 16v2M18 16v2M9 12h6', c: 'var(--telltale-green)', label: 'Ready to drive' },
}
export const TELLTALES = Object.keys(T)
export function Telltale({ name, size = 28 }) {
  const t = T[name]
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={t.c} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label={t.label}>
      <path d={t.d} vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
export const telltaleLabel = n => T[n].label
// Plus that folds into a minus: the library plus split into its two strokes. open: the vertical stroke turns
// 90 degrees onto the horizontal one, which is exactly the library minus. 1 px line, the colour of its label.
export function PlusMinus({ open, size = 24 }) {
  const [d, x, y] = LIB[ALIAS.plus][0]
  const [v, h] = d.split(/(?=M)/)
  const line = { stroke: 'currentColor', strokeWidth: 1, strokeLinecap: 'round', vectorEffect: 'non-scaling-stroke', fill: 'none' }
  return (
    <svg className="pm" width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      <g transform={`translate(${x} ${y})`}>
        <path d={h} {...line} />
        <path d={v} {...line} style={{ transformBox: 'fill-box', transformOrigin: 'center', transform: open ? 'rotate(90deg)' : 'rotate(0deg)', transition: 'transform .35s cubic-bezier(.3,.7,.2,1)' }} />
      </g>
    </svg>
  )
}
