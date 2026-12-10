// One file per design system page: live components laid out as the matching Figma board.
// Only finished pages are listed here. A page may also export PARTS: its components one by one.
import * as Colour from './Colour.jsx'
import * as Typography from './Typography.jsx'
import * as Layout from './Layout.jsx'
import * as Icons from './Icons.jsx'
import * as Logos from './Logos.jsx'
import * as Imagery from './Imagery.jsx'
import * as DeviceFrames from './DeviceFrames.jsx'
import * as AppComponents from './AppComponents.jsx'
export const MODS = {
  '/foundations/colour': Colour,
  '/foundations/typography': Typography,
  '/foundations/layout': Layout,
  '/foundations/icons': Icons,
  '/foundations/logos': Logos,
  '/foundations/imagery': Imagery,
  '/foundations/device-frames': DeviceFrames,
  '/components/app': AppComponents,
}
export const DS = Object.fromEntries(Object.entries(MODS).map(([p, m]) => [p, m.default]))
