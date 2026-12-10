// The design system menu: Foundations, Components (the shared set), one section per platform, Examples.
// Every component has its own page (PartPage). The old whole-board pages redirect to their first component.
import { MODS } from '../ds/index.js'
import { CATALOGUE } from './catalogue.js'

const T = {
  '/foundations/colour': 'Colour', '/foundations/typography': 'Typography', '/foundations/layout': 'Layout and Frames', '/foundations/icons': 'Icon Library', '/foundations/logos': 'Logos', '/foundations/imagery': 'Imagery',
  '/examples/templates': 'Templates',
}
const has = p => !!MODS[p]
const f = p => [p, T[p]]

// every part on every board, by route
const ALL_PARTS = {}
for (const [board, m] of Object.entries(MODS)) {
  if (!Array.isArray(m.PARTS)) continue
  for (const x of m.PARTS) if (x && x.id && x.title && x.Render) ALL_PARTS[board + '/' + x.id] = x
}
// only the catalogued parts get a page and a menu line
export const PARTROUTES = {}
const sections = CATALOGUE.map(([sec, entries]) => {
  const items = Object.entries(entries).filter(([p]) => ALL_PARTS[p])
  items.forEach(([p, e]) => { PARTROUTES[p] = { part: ALL_PARTS[p], entry: e } })
  return [sec, [[null, items.map(([p, e]) => [p, e.t]).sort((a, b) => a[1].localeCompare(b[1], 'en-GB'))]]]
})
const NAV_ALL = [
  ['Foundations', [
    [null, [...['/foundations/colour', '/foundations/typography', '/foundations/layout', '/foundations/icons', '/foundations/logos', '/foundations/imagery'].filter(has).map(f), ['/foundations/drive-modes', 'Drive Modes / Themes'], ['/foundations/materials', 'Materials']]],
  ]],
  ...sections,
  ['Examples', [
    [null, [...['/examples/templates'].filter(has).map(f), ['/prototype/in-car', 'In-Car Home'], ['/prototype/app', 'App'], ['/prototype/web', 'Website']]],
  ]],
]
export const NAV = NAV_ALL.filter(([, gs]) => gs.some(g => g[1].length))
const firstOf = sec => { const s = NAV.find(n => n[0] === sec); return s ? s[1][0][1][0][0] : '/' }
const SH = firstOf('Components')
const route = (sec, t) => { const s = NAV.find(n => n[0] === sec); const hit = s && s[1][0][1].find(x => x[1] === t); return hit ? hit[0] : firstOf(sec) }
const RAW = {
  '/brand': '/foundations/colour', '/brand/colour': '/foundations/colour', '/brand/typography': '/foundations/typography', '/brand/logo': '/foundations/logos', '/brand/icons': '/foundations/icons', '/brand/imagery': '/foundations/imagery', '/brand/tone': '/foundations/typography',
  '/tokens': '/foundations/tokens', '/accessibility': '/foundations/accessibility', '/icons': '/foundations/icons', '/logos': '/foundations/logos',
  '/hmi': '/foundations/drive-modes', '/hmi/drive-modes': '/foundations/drive-modes', '/hmi/materials': '/foundations/materials', '/hmi/layout': '/foundations/layout', '/foundations/device-frames': '/foundations/layout', '/hmi/telltales': '/foundations/icons',
  '/hmi/menu-row': '/components/in-car/menu-row', '/hmi/cell': '/components/in-car/settings-row', '/hmi/mode-selector': '/components/in-car/mode-selector', '/hmi/gauge': '/components/kombi/speed-dial', '/hmi/climate-bar': '/components/in-car/climate-strip',
  // the whole-board pages are gone: each opens its first component
  '/components': SH, '/components/controls': SH, '/components/inputs': route('Components', 'Input Text'),
  '/components/app': firstOf('App Components'), '/components/web': firstOf('Web Components'), '/components/configurator': firstOf('Configurator Components'),
  '/components/in-car': firstOf('In-Car Components'), '/components/kombi': route('In-Car Components', 'Speed Dial'), '/components/alerts': route('In-Car Components', 'Alert'), '/components/detox': route('In-Car Components', 'Analogue Dial'),
  '/components/controls/full-width': '/components/controls/button', '/components/app/button': '/components/controls/button', '/components/inputs/input': route('Components', 'Input Text'),
  '/components/button': route('Components', 'Button'), '/components/icon-button': route('Components', 'Icon Button'), '/components/toggle': route('Components', 'Switch'), '/components/segmented-control': route('Components', 'Segmented Control'), '/components/radio': route('Components', 'Radio'),
  '/components/link': SH, '/components/chip': SH, '/components/slider': route('In-Car Components', 'Slider'), '/components/stepper': SH, '/components/checkbox': SH,
  '/components/input': route('Components', 'Input Text'), '/components/search-field': route('Components', 'Input Search'), '/components/text-area': route('Components', 'Text Area'), '/components/select': route('Components', 'Select'),
  '/components/card': route('Web Components', 'Card'), '/components/list-row': firstOf('App Components'), '/components/badge': firstOf('App Components'), '/components/banner': route('App Components', 'Banner'), '/components/progress': firstOf('App Components'), '/components/dialog': route('In-Car Components', 'Alert'), '/components/tab-bar': route('App Components', 'iOS Tab Bar'), '/components/navigation-bar': route('App Components', 'Android Navigation Bar'),
}
// any part route that is no longer catalogued (the crystal parts) opens its section's first page
for (const p of Object.keys(ALL_PARTS)) if (!PARTROUTES[p] && !RAW[p]) RAW[p] = SH
export const REDIRECTS = Object.fromEntries(Object.keys(RAW).map(k => { let v = RAW[k], n = 0; while (RAW[v] && RAW[v] !== v && n++ < 5) v = RAW[v]; return [k, v] }))
export const FLAT = NAV.flatMap(([s, groups]) => groups.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g: s, sub: g }))))
