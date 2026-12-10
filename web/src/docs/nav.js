// The design system: Foundations, Components, Examples.
// Most pages are boards from the Figma file (ids below). v picks the board for the theme and appearance.
const any = (light, dark) => ({ any: { light, dark } })
export const FIG = {
  '/foundations/colour': ['Colour', any('219:29993', '381:21045'), { 'Brand colours': ['Primary Colours', 66], 'Core palette': ['Shades', 62], 'Status and telltales': ['Status and Telltales', 62] }],
  '/foundations/typography': ['Typography', any('35:2', '381:21278')],
  '/foundations/layout': ['Layout', any('36:2', '381:21408')],
  '/foundations/icons': ['Icons and Telltales', any('37:2', '381:21614')],
  '/foundations/logos': ['Logos', any('237:72363', '381:21458')],
  '/foundations/imagery': ['Imagery', any('406:1429', '406:1468')],
  '/foundations/device-frames': ['Device Frames', any('66:128', '381:22639')],
  '/components/controls': ['Controls', { brand: { light: '38:2', dark: '350:27664' }, car: { dark: '351:27545', light: '381:27070' } }],
  '/components/inputs': ['Inputs', { brand: { light: '51:220', dark: '313:25694' }, car: { dark: '315:26321', light: '381:27540' } }],
  '/components/app': ['App Components', { brand: { light: '110:1453', dark: '408:24774' } }],
  '/components/web': ['Web Components', { brand: { light: '118:1615', dark: '408:24928' } }],
  '/components/configurator': ['Configurator Components', { brand: { light: '237:73813', dark: '408:25006' } }],
  '/components/in-car': ['In-Car Components', { car: { dark: '42:2' } }],
  '/components/kombi': ['Kombi Cluster', { car: { dark: '208:11808' } }],
  '/components/alerts': ['Alerts and Controls', { car: { dark: '260:77948' } }],
  '/components/detox': ['Detox Dials', { car: { dark: '237:51603' } }],
  '/examples/templates': ['Templates', { car: { dark: '353:25835' } }],
}
const f = p => [p, FIG[p][0]]
export const NAV = [
  ['Foundations', [
    [null, [f('/foundations/colour'), f('/foundations/typography'), f('/foundations/layout'), f('/foundations/icons'), f('/foundations/logos'), f('/foundations/imagery'), f('/foundations/device-frames'), ['/foundations/drive-modes', 'Drive Modes'], ['/foundations/materials', 'Materials'], ['/foundations/tokens', 'Tokens'], ['/foundations/accessibility', 'Accessibility']]],
  ]],
  ['Components', [
    [null, [f('/components/controls'), f('/components/inputs')]],
    ['App and Web', [f('/components/app'), f('/components/web'), f('/components/configurator')]],
    ['In-Car', [f('/components/in-car'), f('/components/kombi'), f('/components/alerts'), f('/components/detox')]],
  ]],
  ['Examples', [
    [null, [['/examples', 'Screens'], f('/examples/templates'), ['/prototype/in-car', 'In-Car Home'], ['/prototype/app', 'App'], ['/prototype/web', 'Website']]],
  ]],
]
const C = '/components/controls', I = '/components/inputs'
export const REDIRECTS = {
  '/brand': '/foundations/colour', '/brand/colour': '/foundations/colour', '/brand/typography': '/foundations/typography', '/brand/logo': '/foundations/logos', '/brand/icons': '/foundations/icons', '/brand/imagery': '/foundations/imagery', '/brand/tone': '/foundations/typography',
  '/tokens': '/foundations/tokens', '/accessibility': '/foundations/accessibility', '/icons': '/foundations/icons', '/logos': '/foundations/logos',
  '/hmi': '/foundations/drive-modes', '/hmi/drive-modes': '/foundations/drive-modes', '/hmi/materials': '/foundations/materials', '/hmi/layout': '/foundations/device-frames', '/hmi/telltales': '/foundations/icons',
  '/hmi/menu-row': '/components/in-car', '/hmi/cell': '/components/in-car', '/hmi/mode-selector': '/components/in-car', '/hmi/gauge': '/components/kombi', '/hmi/climate-bar': '/components/in-car',
  '/components': C, '/components/button': C, '/components/icon-button': C, '/components/link': C, '/components/chip': C, '/components/toggle': C, '/components/segmented-control': C, '/components/slider': C, '/components/stepper': C, '/components/checkbox': C, '/components/radio': C,
  '/components/input': I, '/components/search-field': I, '/components/text-area': I, '/components/select': I,
  '/components/card': '/components/app', '/components/list-row': '/components/app', '/components/badge': '/components/app', '/components/banner': '/components/app', '/components/progress': '/components/app', '/components/dialog': '/components/app', '/components/tab-bar': '/components/app', '/components/navigation-bar': '/components/app',
}
export const FLAT = NAV.flatMap(([s, groups]) => groups.flatMap(([g, items]) => items.map(([p, l]) => ({ p, l, g: s, sub: g }))))
