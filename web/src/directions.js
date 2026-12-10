// The three app directions. Every colour the skins use is declared here, and the same numbers
// feed the contrast tables, so the tables describe what is on screen.
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16))
export const over = (top, a, bottom) => { const t = rgb(top), b = rgb(bottom); return '#' + t.map((v, i) => Math.round(v * a + b[i] * (1 - a)).toString(16).padStart(2, '0')).join('') }
export const lum = h => { const c = rgb(h).map(v => v / 255).map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4)); return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2] }
// Outdoors: daylight reflected off the screen adds the same luminance to text and surface.
// 10% of screen white is about a phone in open shade. Calculated, not measured on a device.
export const GLARE = 0.1
export const ratio = (a, b, glare = 0) => { const x = lum(a) + glare, y = lum(b) + glare; return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05) }
export const composite = (hex8, bottom) => (hex8.length > 7 ? over(hex8.slice(0, 7), parseInt(hex8.slice(7, 9), 16) / 255, bottom) : hex8)

const FACET_PEAK = 0.85 // the brightest facet the cut draws
const RAW = {
  1: {
    name: 'Liquid Glass', kind: 'Platform glass',
    verdict: 'Native and cheap, but generic: nothing in it is Bentley. It is iOS only, so Android owners would get a different Bentley.',
    dark: { ink: '#ffffff', subA: 0.6, tileInk: '#ffffff', tileA: 0.14, backdrop: '#9aa56a' },
    light: { ink: '#111111', subA: 0.55, tileInk: '#ffffff', tileA: 0.5, backdrop: '#3d4428' },
  },
  2: {
    name: 'Car glass, copied', kind: 'The in-car material, unchanged',
    verdict: 'Consistent with the car, but tuned for a large screen in a dark cabin. On a phone in daylight it goes muddy and low in contrast.',
    dark: { ink: '#ffffff', subA: 0.62, base: '#141414', facetInk: '#ffffff', fop: 0.26 },
    light: { ink: '#040404', subA: 0.6, base: '#efefef', facetInk: '#040404', fop: 0.11 },
  },
  3: {
    name: 'Bentley crystal', kind: 'Tuned for the app', pick: true,
    verdict: 'The same crystal source as the car, tuned for a small screen: finer facets, less refraction, text on a solid plate. The same on iOS and Android.',
    dark: { ink: '#ffffff', subA: 0.82, base: '#0c0c0c' },
    light: { ink: '#040404', subA: 0.8, base: '#ffffff' },
  },
}
function build(o, s) {
  const r = RAW[o][s]
  // the worst surface a line of text can land on
  const behind = o === 1 ? over(r.tileInk, r.tileA, r.backdrop) : o === 2 ? over(r.facetInk, FACET_PEAK * r.fop, r.base) : r.base
  return { ...r, behind, sub: over(r.ink, r.subA, behind) }
}
export const DIRS = [1, 2, 3].map(o => ({ id: o, name: RAW[o].name, kind: RAW[o].kind, verdict: RAW[o].verdict, pick: !!RAW[o].pick, dark: build(o, 'dark'), light: build(o, 'light') }))
export const dir = o => DIRS[o - 1]
export const checks = (o, light) => {
  const s = dir(o)[light ? 'light' : 'dark']
  return [['Values', s.ink, s.behind], ['Labels and supporting text', s.sub, s.behind]].map(([what, fg, bg]) => ({ what, fg, bg, indoors: ratio(fg, bg), outdoors: ratio(fg, bg, GLARE) }))
}
export const skinVars = (o, light) => {
  if (o === 'glass') return { '--t-ink': '#ffffff', '--t-sub': '#c9c9c9', '--t-base': 'transparent' }
  if (o === 'embossed') return { '--t-ink': '#040404', '--t-sub': '#414039', '--t-base': '#eeeeea' }
  if (o === 'flat') return light ? { '--t-ink': '#040404', '--t-sub': '#414039', '--t-base': '#f1efe3' } : { '--t-ink': '#ffffff', '--t-sub': '#c2beaa', '--t-base': '#181714' }
  const s = dir(o)[light ? 'light' : 'dark']
  return { '--t-ink': s.ink, '--t-sub': s.sub, '--t-base': s.base || 'transparent', '--t-tile': o === 1 ? `rgba(255,255,255,${s.tileA})` : 'transparent', '--t-facet': s.facetInk || 'currentColor', '--t-fop': s.fop || 1 }
}
