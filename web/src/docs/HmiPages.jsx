import React, { useState } from 'react'
import tokens from '../../../tokens/tokens.json'
import { MODES, themeFor } from '../data.js'
import { Icon, Telltale, TELLTALES, telltaleLabel } from '../icons.jsx'
import { ClimateBar, Gauge } from '../pages/parts.jsx'
import { Doc, Sec, Rules, ComponentPage, ThemeBar } from './DocKit.jsx'
import { SITU } from './situ.js'

const G = 'Foundations'
function Stage({ children, style }) {
  const [mode, setMode] = useState('bentley'), [light, setLight] = useState(false)
  const theme = themeFor(mode, light)
  return (<div className="cfg"><ThemeBar kind="hmi" mode={mode} setMode={setMode} light={light} setLight={setLight} />
    <div className="cfg-stage hmi-stage" data-theme={theme} style={style}>{theme.startsWith('daylight') ? <div className="paperhint" /> : <div className="streaks" />}<div className="cfg-inner">{children(theme, mode)}</div></div></div>)
}
export function DriveModes() {
  return (
    <Doc group={G} title="Drive modes" lead="Six drive modes, one colour each. A mode changes colour and light. It never changes layout.">
      <Sec title="The six modes">
        <div className="grid wide">{MODES.map(m => <div key={m.id} data-theme={m.id} className="hmi-stage modecard"><div className="streaks" /><div className="mc"><Icon name={m.icon} size={36} /><h3>{m.name}</h3><p>{m.desc}</p><span className="cap">Accent {tokens.theme[m.id].accent.value.toUpperCase()}</span></div></div>)}</div>
      </Sec>
      <Sec title="Light themes">
        <p>Four modes have a light theme. Figma allows ten theme modes, so Dirt and Trail and Snow and Grass have none yet.</p>
        <div className="grid wide">{MODES.filter(m => m.light).map(m => <div key={m.id} data-theme={m.light} className="hmi-stage modecard"><div className="paperhint" /><div className="mc"><Icon name={m.icon} size={36} /><h3>{m.name}</h3><p>{m.desc}</p><span className="cap">Accent {tokens.theme[m.light].accent.value.toUpperCase()}</span></div></div>)}</div>
      </Sec>
      <Sec title="Rules"><Rules items={['Bentley mode is white on black. It is the default and carries no colour.', 'Curated Experience is an on and off setting, not a seventh colour.', 'Telltales keep their regulated colours in every mode.', 'Text stays white on dark and black on light in every mode.']} /></Sec>
    </Doc>
  )
}
export function Materials() {
  return (
    <Doc group={G} title="Materials" lead="Dark is glass on black with soft light. Light is white paper with soft shadows.">
      <Stage style={{ minHeight: 320 }}>{theme => { const L = theme.startsWith('daylight'); return (
        <div style={{ display: 'grid', gap: 20, gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', width: '100%' }}>
          {[['nav', 'Navigation'], ['play', 'Media'], ['phone', 'Phone']].map(([i, l]) => <div key={l} className="cell" style={{ display: 'grid', placeItems: 'center', alignContent: 'center', gap: 10, minHeight: 180 }}><Icon name={i} size={36} /><span>{l}</span></div>)}
          <p style={{ gridColumn: '1 / -1' }}>{L ? 'Paper. No streaks and no vignette, only a hint of the mode colour at the top.' : 'Glass on black. Very soft, diffused light streaks in the mode colour, with the same blur everywhere.'}</p>
        </div>) }}</Stage>
      <Sec title="Rules"><Rules items={['Streaks are blurred to the same value on every screen.', 'A selected surface glows softly from below. It does not gain an outline.', 'Car renders carry no added glow and no floor shadow.', 'Light themes use shadow for depth and never use streaks.']} /></Sec>
    </Doc>
  )
}
export function Layout() {
  return (
    <Doc group={G} title="Layout and the crease" lead="The centre display is 1668 by 1592 px, with a crease where the glass curves towards the driver.">
      <Sec>
        <div className="layoutfig" data-theme="bentley" role="img" aria-label="Diagram of the centre display. Status bar at the top, live content above the crease, touch targets below it, climate status along the bottom.">
          <div className="z z1"><span className="upper">Status bar</span></div>
          <div className="z z2"><span className="upper">Above the crease</span><span>Content to glance at: range, cabin, route, media</span></div>
          <div className="creaseline"><span className="cap">Crease</span></div>
          <div className="z z3"><span className="upper">Below the crease</span><span>Touch targets: shortcuts and toggles</span></div>
          <div className="z z4"><ClimateBar /></div>
        </div>
      </Sec>
      <Sec title="Rules"><Rules items={['Nothing straddles the crease. Every zone sits wholly above it or wholly below it.', 'Content to glance at sits above the crease. Touch targets sit below it, nearer the hand.', 'The climate bar shows status only. The climate controls are physical and sit beside the screen.', 'Touch targets are at least 76 px.', 'Apps shared with the Volkswagen Group sit inside the same frame and take the same tokens.']} /></Sec>
      <p><a className="btn secondary" href="#/prototype/in-car">Open the in-car prototype</a></p>
    </Doc>
  )
}
export function Telltales() {
  return (
    <Doc group={G} title="Telltales" lead="Regulated warnings. They follow their own rules and are never restyled.">
      <Sec><div data-theme="bentley" className="grid tt">{TELLTALES.map(n => <div key={n}><Telltale name={n} size={40} /><span className="cap">{telltaleLabel(n)}</span></div>)}</div></Sec>
      <Sec title="Rules"><Rules items={['Telltales use a 2 pt line so they read at a glance in the cluster.', 'Colours are fixed by regulation: red for danger, yellow for caution, green for active, blue for main beam.', 'A drive mode never recolours a telltale.', 'They keep the same colour in light and dark themes.']} /></Sec>
    </Doc>
  )
}
const MENU = [['mode', 'General'], ['music', 'Sound'], ['bell', 'Notifications']]
const C = 'Components'
const PAGES = {
  'menu-row': {
    title: 'Menu row', lead: 'One line in a split view menu.',
    cfg: { kind: 'hmi', defaults: { selected: 'General' }, controls: [{ k: 'selected', label: 'Selected', type: 'select', options: MENU.map(m => m[1]) }],
      render: (v, { set }) => <div style={{ width: 'min(420px,100%)' }}>{MENU.map(([i, l]) => <button key={l} className="menurow" aria-current={v.selected === l} onClick={() => set('selected', l)}><Icon name={i} /><span>{l}</span></button>)}</div>,
      code: v => `<MenuRow icon="settings" selected>${v.selected}</MenuRow>`, tokens: ['accent', 'accent/glow', 'text/primary'] },
    dos: ['Let the selected row glow softly from below.', 'Keep the icon the same colour as the label.'], donts: ['Do not outline the selected row.', 'Do not colour the label with the mode colour.'],
    a11y: ['Row height is 64 px here and 76 px on the display.', 'The selected row is marked for assistive technology and for the rotary controller.', 'Label contrast does not depend on the glow.'],
  },
  cell: {
    title: 'Cell', lead: 'A glass tile that opens an app or shows one live value.',
    cfg: { kind: 'hmi', defaults: { label: 'Navigation', value: false }, controls: [{ k: 'label', label: 'Label', type: 'text' }, { k: 'value', label: 'Live value', type: 'bool' }],
      render: v => <div className="cell" style={{ width: 220, minHeight: 200, display: 'grid', placeItems: 'center', alignContent: 'center', gap: 10, padding: 20 }}>{v.value ? <span style={{ fontSize: 44 }}>312 mi</span> : <Icon name="nav" size={40} />}<span>{v.label}</span></div>,
      code: v => `<Cell ${v.value ? 'value="312 mi"' : 'icon="navigate"'} label="${v.label}" />`, tokens: ['glass/tint-top', 'glass/tint-bottom', 'glass/shadow'] },
    dos: ['Use one icon or one value, with one label.', 'Keep cells on the grid so none crosses the crease.'], donts: ['Do not put body text on a cell.', 'Do not add a coloured background.'],
    a11y: ['Text sits on a near solid tint, so contrast holds over any light.', 'Each cell is one target, at least 76 px.'],
  },
  'mode-selector': {
    title: 'Mode selector', lead: 'Chooses the drive mode. The selected mode sits in the centre and the others rotate round it.',
    cfg: { kind: 'hmi', defaults: {}, controls: [],
      render: (v, { mode, setMode }) => { const i = MODES.findIndex(m => m.id === mode), n = MODES.length; const order = [-2, -1, 0, 1, 2].map(o => MODES[(i + o + n) % n]); const m = MODES[i]; return (
        <div style={{ display: 'grid', justifyItems: 'center', gap: 18 }}>
          <div className="row" style={{ gap: 26, justifyContent: 'center', flexWrap: 'nowrap' }}>{order.map(x => <button key={x.id} className={'modebtn' + (x.id === mode ? ' sel' : '') + (x.id === 'bentley' ? ' nob' : '')} aria-label={x.name} aria-pressed={x.id === mode} onClick={() => setMode(x.id)}><Icon name={x.icon} size={x.id === mode ? 34 : 26} /></button>)}</div>
          <h3 className="upper" style={{ fontSize: 18, letterSpacing: '.16em' }}>{m.name}</h3><p>{m.desc}</p>
        </div>) },
      code: () => `<ModeSelector value={mode} onChange={setMode} />`, tokens: ['accent/glow', 'text/primary'] },
    dos: ['Keep the selected mode in the centre.', 'Show the mode name in uppercase with one line of description.'], donts: ['Do not put the Bentley B in a circle, selected or not.', 'Do not show more than five modes at once.'],
    a11y: ['Left and right arrow keys, or the rotary controller, change the mode.', 'Each mode has a spoken name.', 'With reduced motion on, the selector snaps and does not rotate.'],
  },
  gauge: {
    title: 'Gauge', lead: 'Shows one value on an arc, such as speed or power.',
    cfg: { kind: 'hmi', defaults: { value: 65, unit: 'mph' }, controls: [{ k: 'value', label: 'Value', type: 'range', min: 0, max: 160 }, { k: 'unit', label: 'Unit', type: 'select', options: ['mph', 'km/h', 'kW'] }],
      render: v => <Gauge value={v.value} unit={v.unit} size={240} />, code: v => `<Gauge value={${v.value}} max={160} unit="${v.unit}" />`, tokens: ['gauge/track', 'accent/neon-start', 'accent/neon-end'] },
    dos: ['Put the figure in the centre, large and light.', 'Let the arc take the mode colour.'], donts: ['Do not use the arc colour for warnings. Use a telltale.', 'Do not show more than two gauges in the cluster.'],
    a11y: ['The value is exposed as text, not only as an arc.', 'The figure is black on white in light themes and white on black in dark.'],
  },
  'climate-bar': {
    title: 'Climate bar', lead: 'Shows the climate status along the bottom of the centre display.',
    cfg: { kind: 'hmi', defaults: {}, controls: [], stageStyle: { minHeight: 180 },
      render: () => <div style={{ width: '100%', fontSize: 'clamp(11px,1.6vw,20px)' }}><ClimateBar /></div>, code: () => `<ClimateBar left={22.5} right={22.5} mode="Auto" sync />`, tokens: ['text/primary', 'stroke/hairline'] },
    dos: ['Show status only: temperature, Auto, Smart and Sync.', 'Keep it in the same place on every screen.'], donts: ['Do not add touch controls. The climate controls are physical.', 'Do not hide it behind an overlay.'],
    a11y: ['Read as one status line.', 'Figures are the largest text on the bar so they can be read at a glance.'],
  },
}
export function HmiComponent({ name }) { const p = PAGES[name]; return <ComponentPage key={name} group={C} {...p} situ={SITU[name]} /> }
export const HMI_COMPONENT_KEYS = Object.keys(PAGES)
