import React, { useState } from 'react'
import { Icon } from '../icons.jsx'
import { Board, Stage, Vars, Var, WBtn, Wings } from './WebComponents.kit.jsx'
import './board.css'
import './Configurator.css'

// Configurator components, built live after the Figma board "11 Configurator components" (light 237:73813, dark 408:25006).
// Brand only. Light and dark come from the tokens with the same markup.
// Each part is a stage with its variants named as in Figma. Parts keep their real size: the nav, step bar and
// commission bar are fluid and fill the stage, up to their 1440 design width.
const STEPS = ['Model', 'Feel', 'Suggests', 'Paint', 'Wheels', 'Interior', 'Mulliner', 'Powertrain', 'Summary']
const DARK = 'bentley'

// ---- Config / Nav: Theme (Light, Dark) ----
function Nav({ theme = 'light', shellLight }) {
  const dark = theme === 'dark'
  return (
    <div className="cfc-nav" data-theme={dark ? DARK : undefined}>
      <div className="cfc-brand">
        <Wings tone={dark || shellLight === false ? 'negative' : 'positive'} width={80} />
        <i aria-hidden="true" />
        <span className="cfc-up">Configurator</span>
      </div>
      <span className="cfc-model cfc-t24">Torcal First Edition</span>
      <div className="cfc-nav-act"><WBtn kind="link">Save</WBtn><WBtn kind="primary">Enquire</WBtn></div>
    </div>
  )
}
const NavPart = ({ shellLight }) => (
  <Stage fill shellLight={shellLight}>
    <Nav theme={shellLight ? 'light' : 'dark'} shellLight={shellLight} />
  </Stage>
)

// ---- Config / Step: State (Default, Active, Done) ----
function Step({ state = 'default', children, onClick }) {
  return (
    <button type="button" className={'cfc-step' + (state === 'done' ? ' done' : '')} aria-current={state === 'active' ? 'step' : undefined} onClick={onClick}>
      {state === 'done' && <Icon name="check" size={16} title="Done" />}
      <span className="cfc-up">{children}</span>
    </button>
  )
}
const StepPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <Vars>
      <Var name="Default"><Step>Paint</Step></Var>
      <Var name="Active"><Step state="active">Paint</Step></Var>
      <Var name="Done"><Step state="done">Paint</Step></Var>
    </Vars>
  </Stage>
)

// ---- Config / Step bar and Config / Mobile steps: the same steps, pick one to make it the current step ----
function StepBar({ mobile }) {
  const [current, setCurrent] = useState('')
  return (
    <nav className={'cfc-steps' + (mobile ? ' mobile' : '')} aria-label={mobile ? 'Configurator steps, mobile' : 'Configurator steps'}>
      {STEPS.map(s => <Step key={s} state={current === s ? 'active' : 'default'} onClick={() => setCurrent(s)}>{s}</Step>)}
    </nav>
  )
}
const StepBarPart = ({ shellLight }) => <Stage fill shellLight={shellLight}><Vars col><Var name="Desktop"><StepBar /></Var><Var name="Mobile"><StepBar mobile /></Var></Vars></Stage>
const MobileStepsPart = ({ shellLight }) => <Stage shellLight={shellLight}><StepBar mobile /></Stage>

// A pair of the same option, not selected and selected, as on the board. Picking one selects it.
function Pair({ label, children }) {
  const [sel, setSel] = useState(1)
  return (
    <Vars role="group" aria-label={label}>
      {[0, 1].map(i => <Var key={i} name={['Default', 'Selected'][i]}>{children(sel === i, () => setSel(i))}</Var>)}
    </Vars>
  )
}

// ---- Config / Mode tab: Selected (No, Yes) ----
const ModeTabPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <Pair label="Drive mode">
      {(on, pick) => <button type="button" className="cfc-mode" aria-pressed={on} onClick={pick}><span className="cfc-up">Comfort</span></button>}
    </Pair>
  </Stage>
)

// ---- Config / Swatch: Selected (No, Yes) ----
const SwatchPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <Pair label="Paint">
      {(on, pick) => (
        <button type="button" aria-pressed={on} className="cfc-swatch" onClick={pick}>
          <span className="cfc-ring"><span className="cfc-paint" style={{ background: '#b5b86b' }} /></span>
          <span className="cfc-swatch-n">Electrum Satin</span>
        </button>
      )}
    </Pair>
  </Stage>
)

// ---- Config / Option card: Selected (No, Yes) ----
const OptionCardPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <Pair label="Paint option">
      {(on, pick) => (
        <button type="button" aria-pressed={on} className="cfc-opt" onClick={pick}>
          <img src="./ds/configurator/option-electrum-satin.webp" alt="Torcal in Electrum Satin, seen from the side" width="960" height="540" loading="lazy" />
          <span className="cfc-opt-body">
            <span className="cfc-opt-tag">Included with First Edition</span>
            <span className="cfc-opt-t cfc-t24">Electrum Satin by Mulliner</span>
            <span className="cfc-opt-c">A satin finish that holds the light along every line.</span>
          </span>
        </button>
      )}
    </Pair>
  </Stage>
)

// ---- Config / Material tile: Selected (No, Yes) ----
const MaterialTilePart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <Pair label="Hide">
      {(on, pick) => (
        <button type="button" aria-pressed={on} className="cfc-mat" onClick={pick}>
          <span className="cfc-ring"><img src="./ds/configurator/material-beluga-hide.webp" alt="" width="654" height="327" loading="lazy" /></span>
          <span className="cfc-mat-txt"><span className="cfc-t24">Beluga hide</span><span className="cfc-mat-o">Hide</span></span>
        </button>
      )}
    </Pair>
  </Stage>
)

// ---- Config / Mood card: Selected (No, Yes), on a dark stage ----
const MoodCardPart = ({ shellLight }) => (
  <Stage dark shellLight={shellLight}>
    <Pair label="Drive mode mood">
      {(on, pick) => (
        <button type="button" aria-pressed={on} className="cfc-mood" onClick={pick}>
          <span className="cfc-mood-top"><Icon name="b" size={32} /><span className="cfc-up">Current mode</span></span>
          <span className="cfc-mood-bot">
            <span className="cfc-mood-m">Bentley</span>
            <span className="cfc-mood-l">A signature balance of performance and comfort.</span>
            <span className="cfc-mood-bar" />
          </span>
        </button>
      )}
    </Pair>
  </Stage>
)

// ---- Config / Hotspot, on a dark stage. The point shows and hides its label. ----
function HotspotPart({ shellLight }) {
  const [open, setOpen] = useState(true)
  return (
    <Stage dark shellLight={shellLight}>
      <div className="cfc-hot">
        <button type="button" className="cfc-hot-pt" aria-expanded={open} aria-label="Naim for Bentley" onClick={() => setOpen(!open)} />
        <span className="cfc-hot-lab cfc-up" hidden={!open}>Naim for Bentley</span>
      </div>
    </Stage>
  )
}

// ---- Config / Spec stat ----
const SpecStatPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <div className="cfc-stat">
      <span className="cfc-stat-fig"><span className="cfc-stat-v">375</span><span className="cfc-t24">miles</span></span>
      <span className="cfc-stat-l cfc-up">Range, WLTP</span>
    </div>
  </Stage>
)

// ---- Config / Summary row: Size (Desktop, Mobile) ----
function SummaryRow({ size = 'desktop' }) {
  const k = <span className="cfc-sum-k cfc-up">Paint</span>, v = <span className="cfc-sum-v">Electrum Satin by Mulliner</span>
  return (
    <div className={'cfc-sum ' + size}>
      {size === 'mobile' ? <span className="cfc-sum-txt">{k}{v}</span> : <>{k}{v}</>}
      <button type="button" className="cfc-sum-a cfc-up" aria-label="Change paint">Change</button>
    </div>
  )
}
const SummaryRowPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <Vars col>
      <Var name="Desktop"><SummaryRow size="desktop" /></Var>
      <Var name="Mobile"><SummaryRow size="mobile" /></Var>
    </Vars>
  </Stage>
)

// ---- Config / Commission bar: Theme (Light, Dark). Its three groups need 1280 to sit apart. ----
function CommissionBar({ theme = 'light' }) {
  return (
    <div className="cfc-bar" data-theme={theme === 'dark' ? DARK : undefined}>
      <div className="cfc-bar-com"><span className="cfc-t24">Torcal First Edition</span><span className="cfc-code">Commissioning code EXWW8XMW</span></div>
      <ul className="cfc-facts">{['375 miles WLTP', '0 to 60 mph in 3.3 s', '10 to 80% in under 20 min'].map(f => <li key={f} className="cfc-up">{f}</li>)}</ul>
      <div className="cfc-bar-act"><WBtn kind="secondary">Save</WBtn><WBtn kind="primary">Continue</WBtn></div>
    </div>
  )
}
const CommissionBarPart = ({ shellLight }) => (
  <Stage fill min={1280} shellLight={shellLight}>
    <Vars col>
      <Var name="Desktop"><CommissionBar theme={shellLight ? 'light' : 'dark'} /></Var>
      <Var name="Mobile"><div className="cfc-mcta"><div className="cfc-mcta-row"><span className="cfc-mcta-t">Torcal First Edition</span><span className="cfc-mcta-code">EXWW8XMW</span></div><WBtn kind="primary" block>Continue</WBtn></div></Var>
    </Vars>
  </Stage>
)

// ---- Config / Mobile bar ----
const MobileBarPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <div className="cfc-mbar">
      <button type="button" aria-label="Back"><Icon name="back" /></button>
      <span className="cfc-mbar-t">Paint</span>
      <button type="button" aria-label="Save"><Icon name="heart" /></button>
    </div>
  </Stage>
)

// ---- Config / Mobile CTA ----
const MobileCtaPart = ({ shellLight }) => (
  <Stage shellLight={shellLight}>
    <div className="cfc-mcta">
      <div className="cfc-mcta-row"><span className="cfc-mcta-t">Torcal First Edition</span><span className="cfc-mcta-code">EXWW8XMW</span></div>
      <WBtn kind="primary" block>Continue</WBtn>
    </div>
  </Stage>
)

// One entry per component on the board, in board order. label is the name as written on the Figma board.
export const PARTS = [
  {
    id: 'nav', wide: true, title: 'Config / Nav', label: 'Config / Nav', group: 'Navigation and Steps', Render: NavPart,
    code: `<ConfigNav theme="light" model="Torcal First Edition"
  onSave={save} onEnquire={enquire} />`,
  },
  {
    id: 'step-bar', wide: true, title: 'Config / Step Bar', label: 'Config / Step bar', group: 'Navigation and Steps', Render: StepBarPart,
    code: `<StepBar
  steps={['Model', 'Feel', 'Suggests', 'Paint', 'Wheels', 'Interior', 'Mulliner', 'Powertrain', 'Summary']}
  current="Paint"
  onChange={goToStep}
/>`,
  },
  {
    id: 'step', title: 'Config / Step', label: 'Config / Step', group: 'Navigation and Steps', Render: StepPart,
    code: `<Step state="default">Paint</Step>
<Step state="active">Paint</Step>
<Step state="done">Paint</Step>`,
  },
  {
    id: 'mode-tab', title: 'Config / Mode Tab', label: 'Config / Mode tab', group: 'Navigation and Steps', Render: ModeTabPart,
    code: `<ModeTab selected={mode === 'comfort'} onClick={() => setMode('comfort')}>
  Comfort
</ModeTab>`,
  },
  {
    id: 'swatch', title: 'Config / Swatch', label: 'Config / Swatch', group: 'Choosing Options', Render: SwatchPart,
    code: `<Swatch colour="#b5b86b" name="Electrum Satin"
  selected={paint === 'electrum-satin'} onSelect={setPaint} />`,
  },
  {
    id: 'option-card', title: 'Config / Option Card', label: 'Config / Option card', group: 'Choosing Options', Render: OptionCardPart,
    code: `<OptionCard
  image="./ds/configurator/option-electrum-satin.webp"
  tag="Included with First Edition"
  title="Electrum Satin by Mulliner"
  selected
/>`,
  },
  {
    id: 'material-tile', title: 'Config / Material Tile', label: 'Config / Material tile', group: 'Choosing Options', Render: MaterialTilePart,
    code: `<MaterialTile
  image="./ds/configurator/material-beluga-hide.webp"
  name="Beluga hide"
  origin="Hide"
  selected
/>`,
  },
  {
    id: 'mood-card', title: 'Config / Mood Card', label: 'Config / Mood card', group: 'Choosing Options', Render: MoodCardPart,
    code: `<MoodCard mode="Bentley" selected>
  A signature balance of performance and comfort.
</MoodCard>`,
  },
  {
    id: 'hotspot', title: 'Config / Hotspot', label: 'Config / Hotspot', group: 'Choosing Options', Render: HotspotPart,
    code: `<Hotspot label="Naim for Bentley" x={0.62} y={0.48} />`,
  },
  {
    id: 'spec-stat', title: 'Config / Spec Stat', label: 'Config / Spec stat', group: 'Specification and Summary', Render: SpecStatPart,
    code: `<SpecStat value="375" unit="miles" label="Range, WLTP" />`,
  },
  {
    id: 'summary-row', title: 'Config / Summary Row', label: 'Config / Summary row', group: 'Specification and Summary', Render: SummaryRowPart,
    code: `<SummaryRow label="Paint" value="Electrum Satin by Mulliner"
  onChange={() => goToStep('Paint')} />`,
  },
  {
    id: 'commission-bar', wide: true, title: 'Config / Commission Bar', label: 'Config / Commission bar', group: 'Specification and Summary', Render: CommissionBarPart,
    code: `<CommissionBar theme="light" model="Torcal First Edition" code="EXWW8XMW"
  facts={['375 miles WLTP', '0 to 60 mph in 3.3 s', '10 to 80% in under 20 min']}
  onSave={save} onContinue={next} />`,
  },
  {
    id: 'mobile-bar', title: 'Config / Mobile Bar', label: 'Config / Mobile bar', group: 'Mobile', Render: MobileBarPart,
    code: `<MobileBar title="Paint" onBack={back} onSave={save} />`,
  },
  {
    id: 'mobile-steps', title: 'Config / Mobile Steps', label: 'Config / Mobile steps', group: 'Mobile', Render: MobileStepsPart,
    code: `<MobileSteps
  steps={['Model', 'Feel', 'Suggests', 'Paint', 'Wheels']}
  current="Paint"
  onChange={goToStep}
/>`,
  },
  {
    id: 'mobile-cta', title: 'Config / Mobile CTA', label: 'Config / Mobile CTA', group: 'Mobile', Render: MobileCtaPart,
    code: `<MobileCta model="Torcal First Edition" code="EXWW8XMW" onContinue={next} />`,
  },
]

export default function Configurator({ exp, shellLight }) {
  return <Board title="Configurator Components" parts={PARTS} exp={exp} shellLight={shellLight} />
}
