// The design system: Foundations, Components, Examples.
// Component boards that export PARTS get a long list in the menu: one page per component.
import { MODS } from '../ds/index.js'

const T = {
  '/foundations/colour': 'Colour', '/foundations/typography': 'Typography', '/foundations/layout': 'Layout and Frames', '/foundations/icons': 'Icon Library', '/foundations/logos': 'Logos', '/foundations/imagery': 'Imagery', '/foundations/device-frames': 'Device Frames',
  '/components/controls': 'Controls', '/components/inputs': 'Inputs', '/components/app': 'App Components', '/components/web': 'Web Components', '/components/configurator': 'Configurator Components',
  '/components/in-car': 'In-Car Components', '/components/kombi': 'Kombi Cluster', '/components/alerts': 'Alerts and Controls', '/components/detox': 'Detox Dials', '/examples/templates': 'Templates',
}
const has = p => !!MODS[p]
const f = p => [p, T[p]]
const BOARDS = ['/components/controls', '/components/inputs', '/components/app', '/components/web', '/components/configurator', '/components/in-car', '/components/kombi', '/components/alerts', '/components/detox']
const parts = p => (MODS[p] && Array.isArray(MODS[p].PARTS) ? MODS[p].PARTS.filter(x => x && x.id && x.title && x.Render) : [])
export const PARTROUTES = {}
const compGroups = []
const plain = BOARDS.filter(has).filter(p => parts(p).length === 0).map(f)
if (plain.length) compGroups.push([null, plain])
for (const p of BOARDS.filter(has)) {
  const ps = parts(p)
  if (!ps.length) continue
  ps.forEach(x => { PARTROUTES[p + '/' + x.id] = { part: x, board: T[p], boardPath: p } })
  compGroups.push([T[p], [[p, 'All ' + T[p]], ...ps.map(x => [p + '/' + x.id, x.title])]])
}
const NAV_ALL = [
  ['Foundations', [
    [null, [...['/foundations/colour', '/foundations/typography', '/foundations/layout', '/foundations/icons', '/foundations/logos', '/foundations/imagery', '/foundations/device-frames'].filter(has).map(f), ['/foundations/drive-modes', 'Drive Modes'], ['/foundations/materials', 'Materials'], ['/foundations/tokens', 'Tokens'], ['/foundations/accessibility', 'Accessibility']]],
  ]],
  ['Components', compGroups],
  ['Examples', [
    [null, [...['/examples/templates'].filter(has).map(f), ['/prototype/in-car', 'In-Car Home'], ['/prototype/app', 'App'], ['/prototype/web', 'Website']]],
  ]],
]
export const NAV = NAV_ALL.filter(([, gs]) => gs.some(g => g[1].length))
const C = '/components/controls', I = '/components/inputs'
export const REDIRECTS = {
  '/brand': '/foundations/colour', '/brand/colour': '/foundations/colour', '/brand/typography': '/foundations/typography', '/brand/logo': '/foundations/logos', '/brand/icons': '/foundations/icons', '/brand/imagery': '/foundations/imagery', '/brand/tone': '/foundations/typography',
  '/tokens': '/foundations/tokens', '/accessibility': '/foundations/accessibility', '/icons': '/foundations/icons', '/logos': '/foundations/logos',
  '/hmi': '/foundations/drive-modes', '/hmi/drive-modes': '/foundations/drive-modes', '/hmi/materials': '/foundations/materials', '/hmi/layout': '/foundations/layout', '/foundations/device-frames': '/foundations/layout', '/hmi/telltales': '/foundations/icons',
  '/hmi/menu-row': '/components/in-car', '/hmi/cell': '/components/in-car', '/hmi/mode-selector': '/components/in-car', '/hmi/gauge': '/components/kombi', '/hmi/climate-bar': '/components/in-car',
  '/components': C, '/components/button': C, '/components/icon-button': C, '/components/link': C, '/components/chip': C, '/components/toggle': C, '/components/segmented-control': C, '/components/slider': C, '/components/stepper': C, '/components/checkbox': C, '/components/radio': C,
  '/components/input': I, '/components/search-field': I, '/components/text-area': I, '/components/select': I,
  '/components/card': '/components/app', '/components/list-row': '/components/app', '/components/badge': '/components/app', '/components/banner': '/components/app', '/components/progress': '/components/app', '/components/dialog': '/components/app', '/components/tab-bar': '/components/app', '/components/navigation-bar': '/components/app',
}
export const FLAT = NAV.flatMap(([s, groups]) => groups.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g: s, sub: g }))))
