// The design system menu: Foundations, Components (the shared set), one section per platform, Examples.
// Every component has its own page (PartPage). The old whole-board pages redirect to their first component.
import { MODS } from '../ds/index.js'
import { CATALOGUE } from './catalogue.js'
import { GROUP_OF } from '../ds/collections.map.js'

const T = {
  '/foundations/colour': 'Colour', '/foundations/surfaces': 'Surfaces', '/foundations/typography': 'Typography', '/foundations/layout': 'Layout and Frames', '/foundations/motion': 'Motion', '/foundations/icons': 'Icon Library', '/foundations/logos': 'Logos', '/foundations/imagery': 'Imagery',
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
  // A to Z, unless the entries carry o: their place in the menu
  return [sec, [[null, items.slice().sort(([, a], [, b]) => (a.o || 99) - (b.o || 99) || a.t.localeCompare(b.t, 'en-GB')).map(([p, e]) => [p, e.t])]]]
})
// Menu (15 Dec, Jake): Home, Foundations, Core Components, Vehicle, App, Web & Configurator, Examples.
// Vehicle is the car (HMI and Kombi); App is the connected car app; Web & Configurator is the brand site.
const S = n => (sections.find(x => x[0] === n) || [n, [[null, []]]])[1][0][1]
const EXPERIENCES = [
  ['Core Components', [[null, S('Components')]]],
  ['Vehicle', [[null, S('In-Car Components')]]],
  ['App', [[null, S('App Components')]]],
  ['Web & Configurator', [[null, S('Web Components')]]],
]
const NAV_ALL = [
  ['Foundations', [
    [null, [...['/foundations/colour', '/foundations/surfaces', '/foundations/typography', '/foundations/layout', '/foundations/motion', '/foundations/icons', '/foundations/logos', '/foundations/imagery'].filter(has).map(f), ['/foundations/drive-modes', 'Drive Modes / Themes']]],
  ]],
  ...EXPERIENCES,
  // 16 Dec (Jake): no Examples section in the menu
]
export const NAV = NAV_ALL.filter(([, gs]) => gs.some(g => g[1].length))
const firstOf = sec => { sec = ({ Components: 'Core Components', 'In-Car Components': 'Vehicle', 'App Components': 'App', 'Web Components': 'Web & Configurator', 'Configurator Components': 'Web & Configurator' })[sec] || sec; const s = NAV.find(n => n[0] === sec); return s ? s[1][0][1][0][0] : '/' }
const SH = firstOf('Core Components')
const SEC = { Components: 'Core Components', 'In-Car Components': 'Vehicle', 'App Components': 'App', 'Web Components': 'Web & Configurator', 'Configurator Components': 'Web & Configurator' }
const route = (sec, t) => { sec = SEC[sec] || sec; const s = NAV.find(n => n[0] === sec); const hit = s && s[1][0][1].find(x => x[1] === t); return hit ? hit[0] : firstOf(sec) }
const RAW = {
  ...GROUP_OF,
  '/brand': '/foundations/colour', '/brand/colour': '/foundations/colour', '/brand/typography': '/foundations/typography', '/brand/logo': '/foundations/logos', '/brand/icons': '/foundations/icons', '/brand/imagery': '/foundations/imagery', '/brand/tone': '/foundations/typography',
  '/tokens': '/foundations/tokens', '/accessibility': '/foundations/accessibility', '/icons': '/foundations/icons', '/logos': '/foundations/logos',
  '/hmi': '/foundations/drive-modes', '/hmi/drive-modes': '/foundations/drive-modes', '/hmi/materials': '/foundations/surfaces', '/foundations/materials': '/foundations/surfaces', '/foundations/cut-light': '/foundations/surfaces', '/hmi/layout': '/foundations/layout', '/foundations/device-frames': '/foundations/layout', '/hmi/telltales': '/foundations/icons',
  '/hmi/menu-row': '/components/in-car/menu-row', '/hmi/cell': '/components/in-car/settings-row', '/hmi/mode-selector': '/components/in-car/mode-selector', '/hmi/gauge': '/components/kombi/speed-dial', '/hmi/climate-bar': '/components/in-car/climate-strip',
  // the whole-board pages are gone: each opens its first component
  '/components': SH, '/components/controls': SH, '/components/inputs': '/components/inputs/input',
  '/components/app': firstOf('App Components'), '/components/web': firstOf('Web Components'), '/components/configurator': firstOf('Configurator Components'),
  '/components/in-car': firstOf('In-Car Components'), '/components/kombi': route('In-Car Components', 'Speed Dial'), '/components/alerts': route('In-Car Components', 'Alert'), '/components/detox': route('In-Car Components', 'Analogue Dial'),
  '/components/controls/full-width': '/components/controls/button', '/components/app/button': '/components/controls/button',
  '/components/button': '/components/controls/button', '/components/icon-button': '/components/controls/button', '/components/toggle': route('Components', 'Switch'), '/components/segmented-control': route('Components', 'Segmented Control'), '/components/radio': '/components/controls/radios',
  '/components/link': SH, '/components/chip': SH, '/components/slider': route('In-Car Components', 'Slider'), '/components/stepper': SH, '/components/checkbox': '/components/controls/radios',
  '/components/input': '/components/inputs/input', '/components/search-field': '/components/inputs/input', '/components/text-area': '/components/inputs/input', '/components/select': '/components/inputs/input',
  // every button is on Buttons, every input on Inputs: the pages they replaced open the merged page
  '/components/controls/icon-buttons': '/components/controls/button',
  '/components/inputs/standard': '/components/inputs/input', '/components/inputs/password': '/components/inputs/input', '/components/inputs/dropdown': '/components/inputs/input', '/components/inputs/long-text': '/components/inputs/input',
  '/components/inputs/date-of-birth': '/components/inputs/input', '/components/inputs/search': '/components/inputs/input', '/components/inputs/voice-search': '/components/inputs/input',
  '/components/card': route('Web Components', 'Card'), '/components/list-row': firstOf('App Components'), '/components/badge': firstOf('App Components'), '/components/banner': route('App Components', 'Banner'), '/components/progress': firstOf('App Components'), '/components/dialog': route('In-Car Components', 'Alert'), '/components/tab-bar': '/components/app/tab-bar', '/components/navigation-bar': '/components/app/tab-bar',
  // app components are no longer split by platform, the status line is part of Vehicle Name And Status, and the section gap is the page background (Colour, Surfaces)
  '/components/app/header': '/components/app/nav-bar', '/components/app/top-app-bar': '/components/app/nav-bar', '/components/app/navigation-bar': '/components/app/tab-bar',
  '/components/app/status-line': '/components/app-new/vehicle-title', '/components/app/section-gap': '/foundations/surfaces', '/components/app/frames': '/foundations/layout',
  '/components/app/template-ios-large-title': '/components/app/templates', '/components/app/template-ios-standard': '/components/app/templates', '/components/app/template-android-large-title': '/components/app/templates', '/components/app/template-android-small-bar': '/components/app/templates',
}
// widgets and dials now live on one page each
for (const p of Object.keys(ALL_PARTS)) {
  if (/^\/components\/(in-car\/widget-|detox\/widget$)/.test(p)) RAW[p] = '/components/collections/widgets'
  if (/^\/components\/(kombi\/(speed|power)-dial|detox\/(analogue-dial|chronograph-watch|breathing-ring))$/.test(p)) RAW[p] = '/components/collections/dials'
}
RAW['/components/in-car/ambient-light'] = '/components/in-car/light-background'
// 16 Dec (Jake): Centre View, IOD and the Kombi message are on Alerts and Messages
RAW['/components/kombi/centre-view'] = '/components/collections/alerts'; RAW['/components/collections/iod'] = '/components/collections/alerts'; RAW['/components/in-car/kombi-message'] = '/components/collections/alerts'
// 16 Dec (Jake): the climate screen moved on (Figma 1073:24838) and the doors control is gone: both off the DS
// 16 Dec (Jake): old app pieces removed
for (const k of ['/components/app/greeting', '/components/app/vehicle-name-and-status', '/components/app/range', '/components/app/remote-card', '/components/app-new/edit-car-home']) RAW[k] = '/components/app-new/vehicle-title'
RAW['/components/app-new/climate'] = '/components/app-new/quick-controls'; RAW['/components/app-new/doors'] = '/components/app-new/quick-controls'
// any part route that is no longer catalogued (the crystal parts) opens its section's first page
for (const p of Object.keys(ALL_PARTS)) if (!PARTROUTES[p] && !RAW[p]) RAW[p] = SH
export const REDIRECTS = Object.fromEntries(Object.keys(RAW).map(k => { let v = RAW[k], n = 0; while (RAW[v] && RAW[v] !== v && n++ < 5) v = RAW[v]; return [k, v] }))
export const FLAT = NAV.flatMap(([s, groups]) => groups.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g: s, sub: g }))))
