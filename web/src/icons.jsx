import React from 'react'
// Every icon is one path on a 24 x 24 grid, 1 px line at any size, and takes the colour of its label.
const P = {
  home: 'M4 11 12 4l8 7v9h-5v-6H9v6H4z',
  nav: 'M12 3 19 20 12 16 5 20z',
  play: 'M8 5v14l11-7z',
  phone: 'M6 4h3l2 5-2 1a11 11 0 0 0 5 5l1-2 5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 4 6a2 2 0 0 1 2-2z',
  car: 'M3 16v-3l2-5a2 2 0 0 1 2-1h10a2 2 0 0 1 2 1l2 5v3zM3 13h18M6 16v2M18 16v2',
  climate: 'M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5',
  seat: 'M8 4v9a2 2 0 0 0 2 2h7v4M8 13H6M17 15v-2a2 2 0 0 0-2-2h-3',
  charge: 'M13 3 6 13h5l-1 8 8-11h-5z',
  apps: 'M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z',
  lock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 7 0v3',
  unlock: 'M6 11h12v9H6zM8.5 11V8a3.5 3.5 0 0 1 6.7-1.4',
  search: 'M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM15.2 15.2 20 20',
  user: 'M12 4a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM4.5 20a7.5 7.5 0 0 1 15 0',
  bell: 'M6 17V11a6 6 0 0 1 12 0v6l2 2H4zM10 21h4',
  chevron: 'M9 5l7 7-7 7',
  back: 'M15 5l-7 7 7 7',
  close: 'M5 5l14 14M19 5 5 19',
  thermo: 'M10 4a2 2 0 0 1 4 0v9.5a4 4 0 1 1-4 0z',
  clock: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 7v5l3.5 2',
  range: 'M3 8h15v8H3zM18 10.5h3v3h-3M6 11v2',
  pin: 'M12 21s7-6.2 7-11a7 7 0 0 0-14 0c0 4.800 7 11 7 11zM12 7.500a2.500 2.500 0 1 0 0 5 2.500 2.500 0 0 0 0-5z',
  music: 'M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM20 16a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
  prev: 'M6 5v14M19 5 9 12l10 7z',
  next: 'M18 5v14M5 5l10 7-10 7z',
  pause: 'M8 5v14M16 5v14',
  mode: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 3v4M12 17v4M3 12h4M17 12h4',
  comfort: 'M4 20C6 10 12 5 20 4c-1 8-6 14-16 16zM4 20 14 10',
  sport: 'M5 21V4M5 4h14l-3 4 3 4H5',
  refresh: 'M12 21V11M12 11c0-4 3-7 8-7 0 5-3 8-8 7zM12 14c0-3-2.500-5-7-5 0 4 3 6 7 5z',
  dirt: 'M2 20 9 7l4 7 2-3 7 9z',
  snow: 'M12 2v20M3.300 7l17.400 10M20.700 7 3.300 17M9 4l3 3 3-3M9 20l3-3 3 3',
  plus: 'M12 5v14M5 12h14',
  minus: 'M5 12h14',
  check: 'M4 12.500 9.500 18 20 6',
  mic: 'M12 3a3 3 0 0 0-3 3v5a3 3 0 0 0 6 0V6a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  swap: 'M4 8h16M16 4l4 4-4 4M20 16H4M8 12l-4 4 4 4',
}
export const ICON_NAMES = Object.keys(P)
export function Icon({ name, size = 24, title }) {
  if (name === 'b') return <span className="b-mark" style={{ fontSize: size * 0.92, width: size, height: size }} aria-hidden={!title}>B</span>
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1"
      strokeLinecap="round" strokeLinejoin="round" role={title ? 'img' : undefined} aria-hidden={title ? undefined : true} aria-label={title}>
      <path d={P[name]} vectorEffect="non-scaling-stroke" />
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
