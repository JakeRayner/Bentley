// One file per design system page: live components laid out as the matching Figma board.
// Only finished pages are listed here. A page may also export PARTS: its components one by one.
import * as Colour from './Colour.jsx'
import * as Surfaces from './Surfaces.jsx'
import * as Typography from './Typography.jsx'
import * as Layout from './Layout.jsx'
import * as Motion from './Motion.jsx'
import * as Icons from './Icons.jsx'
import * as Logos from './Logos.jsx'
import * as Imagery from './Imagery.jsx'
import * as Controls from './Controls.jsx'
import * as Inputs from './Inputs.jsx'
import * as AppComponents from './AppComponents.jsx'
import * as WebComponents from './WebComponents.jsx'
import * as Configurator from './Configurator.jsx'
import * as InCarComponents from './InCarComponents.jsx'
import * as Kombi from './Kombi.jsx'
import * as Alerts from './Alerts.jsx'
import * as Detox from './Detox.jsx'
import * as Templates from './Templates.jsx'
import * as Collections from './Collections.jsx'
import * as Assistant from './Assistant.jsx'
import * as WebSlices from './WebSlices.jsx'
export const MODS = {
  '/foundations/colour': Colour,
  '/foundations/surfaces': Surfaces,
  '/foundations/typography': Typography,
  '/foundations/layout': Layout,
  '/foundations/motion': Motion,
  '/foundations/icons': Icons,
  '/foundations/logos': Logos,
  '/foundations/imagery': Imagery,
  '/components/controls': Controls,
  '/components/inputs': Inputs,
  '/components/app': AppComponents,
  '/components/web': WebComponents,
  '/components/configurator': Configurator,
  '/components/in-car': InCarComponents,
  '/components/kombi': Kombi,
  '/components/alerts': Alerts,
  '/components/detox': Detox,
  '/examples/templates': Templates,
  '/components/collections': Collections,
  '/components/assistant': Assistant,
  '/components/web-slices': WebSlices,
}
export const DS = Object.fromEntries(Object.entries(MODS).map(([p, m]) => [p, m.default]))
