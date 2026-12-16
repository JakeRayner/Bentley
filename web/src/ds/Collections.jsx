// In-car collections: every dial on one page (cluster dials, centre view, Detox clocks and watches),
// every widget on one page. Each piece is the part's own render, under a small heading, laid out in a grid.
import React from 'react'
import './board.css'
import { PARTS as ICC } from './InCarComponents.jsx'
import { PARTS as KB } from './Kombi.jsx'
import { PARTS as DX, DialSet } from './Detox.jsx'
import { PARTS as AL } from './Alerts.jsx'
import { PARTS as TP } from './Templates.jsx'
import { GROUPS } from './collections.map.js'
import { WidgetLibrary, WIDGET_CODE } from './Widgets.jsx'

const pick = (list, ids) => ids.map(id => list.find(p => p.id === id)).filter(Boolean)
const Collection = ({ items, shellLight, exp }) => (
  <div className="col-set">
    {items.map(([title, p]) => (
      <section key={p.id} className="col-set-i">
        <h2 className="ctl-gh">{title}</h2>
        <p.Render shellLight={shellLight} exp={exp} />
      </section>
    ))}
  </div>
)
// Dials (16 Dec, Jake): the speed dial from 0 to 180 (no large 65 first), then every Detox dial in one grid at one size.
// No power dial, no centre view IODs (they are on Alerts and Messages), no breathing ring, no large analogue dial.
const DIALS = () => [
  ['Speed Dial', ...pick(KB, ['speed-dial']).map(p => ({ ...p, Render: props => <p.Render {...props} board /> }))],
  ['Analogue Dials', { id: 'dial-set', Render: DialSet }],
].filter(x => x[1])
const WIDGET_IDS = ['widget-media', 'widget-navigation', 'widget-range', 'widget-car', 'widget-climate', 'widget-agenda', 'widget-weather', 'widget-calls', 'widget-charging', 'widget-drive-mode', 'widget-energy', 'widget-assistant', 'widget-driver-assistance', 'widget-seats']
const WIDGETS = () => [...pick(ICC, WIDGET_IDS).map(p => [p.title, p]), ...pick(DX, ['widget']).map(p => ['Detox', p])]

const BY = { 'in-car': ICC, kombi: KB, alerts: AL, templates: TP }
const byRoute = r => { const [, mod, id] = r.split('/').filter(Boolean); return (BY[mod] || []).find(p => p && p.id === id) }
const GROUP_PARTS = GROUPS.map(([id, title, , routes]) => ({ id, title, Render: props => <Collection items={routes.map(r => byRoute(r)).filter(Boolean).map(p => [p.title, p])} {...props} />, code: routes.map(r => '<' + r.split('/').pop().replace(/(^|-)([a-z])/g, (m, a, b) => b.toUpperCase()) + ' />').join('\n') }))
export const PARTS = [
  ...GROUP_PARTS,
  { id: 'dials', title: 'Dials', Render: props => <Collection items={DIALS()} {...props} />, code: `<SpeedDial value={0} />
<SpeedDial value={180} />
<AnalogueDial type="temp" finish="classic" />
<AnalogueDial type="compass" finish="mode" />
<AnalogueDial type="chrono" finish="heritage" />
<ChronographWatch />` },
  { id: 'widgets', title: 'Widgets', Render: props => <WidgetLibrary {...props} />, code: WIDGET_CODE },
  // the earlier in-car home screen tiles, kept for the screens that still use them
  { id: 'home-widgets', title: 'Home Screen Tiles', Render: props => <Collection items={WIDGETS()} {...props} />, code: `<MediaWidget title="Clair de Lune" artist="Debussy" />
<AgendaWidget next="Lunch in Bray" time="12:30" />` },
]
export default function Collections() { return null }
