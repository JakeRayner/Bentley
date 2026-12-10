// Controls: the Figma boards "07 Controls" (Brand light 38:2, Brand dark 350:27664, HMI dark 351:27545,
// HMI light 381:27070) built from live controls at Figma's pixel sizes.
// PARTS is one entry per page. Buttons holds every button (hierarchy, size, state, icon only, icon button, app button)
// and Radio and Checkbox holds both; kinds of one component sit under small sub-headings (Group) in the part's one stage.
// Every part has a Brand and an In-Car version (themes: true) and draws only the one asked for by exp.
import React, { useId, useRef, useState } from 'react'
import './board.css'
import './Controls.css'
import { Icon } from '../icons.jsx'
import { XIcon, Spinner, Stage, Vars, Var, Spec, Groups, Group } from './Controls.kit.jsx'
import * as App from './AppComponents.jsx'

const isCar = exp => exp === 'car'
// In-Car is dark only, whatever the light and dark switch says.
const St = ({ exp, shellLight, ...rest }) => <Stage cls="ctl" exp={exp} shellLight={isCar(exp) ? false : shellLight} {...rest} />

/* Icon buttons: Default, Selected. A group on the Buttons page. */
function IconButtons({ car }) {
  const [on, setOn] = useState([false, true])
  return (
    <Vars>
      {on.map((v, i) => (
        <Var key={i} name={['Default', 'Selected'][i]}>
          <button type="button" className="ctl-ibtn" aria-label="Up" aria-pressed={v} onClick={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))}>
            <XIcon name="chevronUp" size={car ? 36 : 24} />
          </button>
        </Var>
      ))}
    </Vars>
  )
}

/* Switches: Off, On */
function Switches({ exp, shellLight, raw }) {
  const [on, setOn] = useState([false, true])
  return (
    <St exp={exp} shellLight={shellLight}>
      <Vars>
        {on.map((v, i) => (
          <Var key={i} name={['Off', 'On'][i]}>
            <button type="button" role="switch" className="ctl-swbtn" aria-label={raw ? 'Label' : 'Speed warning'} aria-checked={v} onClick={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))}>
              <span className="ctl-sw" data-on={v} />
            </button>
          </Var>
        ))}
      </Vars>
    </St>
  )
}

/* Radios: Default, Selected. One group, so choosing one clears the other. */
function Radios({ raw }) {
  const name = useId()
  const [sel, setSel] = useState(1)
  return (
    <Vars role="radiogroup" aria-label={raw ? 'Label' : 'Climate'}>
      {[0, 1].map(i => (
        <Var key={i} name={['Default', 'Selected'][i]}>
          <label className="ctl-radio">
            <input type="radio" name={name} checked={sel === i} onChange={() => setSel(i)} />
            <i aria-hidden="true" />
            <span>{raw ? 'Label' : ['Manual', 'Automatic'][i]}</span>
          </label>
        </Var>
      ))}
    </Vars>
  )
}

/* Checkbox: the radio's sizes and type with a squared box. Default, Selected, Disabled. Not in Figma yet. */
const CHECKS_EX = ['Charging points', 'Parking', 'Retailers']
function Check({ label, checked, disabled, onChange, car }) {
  return (
    <label className="ctl-check">
      <input type="checkbox" checked={checked} disabled={disabled} onChange={onChange} />
      <i aria-hidden="true"><Icon name="check" size={car ? 28 : 20} /></i>
      <span>{label}</span>
    </label>
  )
}
function Checks({ car, raw }) {
  const [on, setOn] = useState([false, true, false])
  return (
    <Vars role="group" aria-label={raw ? 'Label' : 'Show on map'}>
      {['Default', 'Selected', 'Disabled'].map((n, i) => (
        <Var key={n} name={n}>
          <Check car={car} label={raw ? 'Label' : CHECKS_EX[i]} checked={on[i]} disabled={i === 2} onChange={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))} />
        </Var>
      ))}
    </Vars>
  )
}
function RadioCheckbox({ exp, shellLight, raw }) {
  return (
    <St exp={exp} shellLight={shellLight}>
      <Groups>
        <Group title="Radio"><Radios raw={raw} /></Group>
        <Group title="Checkbox"><Checks car={isCar(exp)} raw={raw} /></Group>
      </Groups>
    </St>
  )
}

/* Tabs: the three bars on the board, with tab 1, 2 and 3 selected */
const TABS_EX = ['Driving', 'Comfort', 'Lighting'], TABS_RAW = ['Tab 1', 'Tab 2', 'Tab 3']
function TabBar({ start, raw, onSel }) {
  const TABS = raw ? TABS_RAW : TABS_EX
  const [sel, setSelRaw] = useState(start)
  const setSel = n => { setSelRaw(n); if (onSel) onSel(n) }
  const refs = useRef([])
  const key = e => {
    const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = (sel + d + TABS.length) % TABS.length
    setSel(n)
    if (refs.current[n]) refs.current[n].focus()
  }
  return (
    <div className="ctl-tabs" role="tablist" aria-label="Settings" onKeyDown={key}>
      {TABS.map((t, i) => (
        <button key={t} ref={el => { refs.current[i] = el }} type="button" role="tab" className="ctl-tab" aria-selected={sel === i} tabIndex={sel === i ? 0 : -1} onClick={() => setSel(i)}>
          <span>{t}</span>
        </button>
      ))}
    </div>
  )
}
function Tabs({ exp, shellLight, raw }) {
  return (
    <St exp={exp} shellLight={shellLight}>
      <Vars col>
        {[0, 1, 2].map(i => <TabBar key={i} start={i} raw={raw} />)}
      </Vars>
    </St>
  )
}

/* Segmented control: the single segment (Default, Selected), then the three segment control */
const SEGS_EX = ['Off', 'On', 'Automatic'], SEGS_RAW = ['Option 1', 'Option 2', 'Option 3']
function Segmented({ exp, shellLight, raw }) {
  const SEGS = raw ? SEGS_RAW : SEGS_EX
  const [one, setOne] = useState([false, true])
  const [sel, setSel] = useState(1)
  const singles = one.map((v, i) => (
    <Var key={i} name={['Segment, Default', 'Segment, Selected'][i]}>
      <button type="button" className="ctl-seg" aria-pressed={v} onClick={() => setOne(s => s.map((x, k) => (k === i ? !x : x)))}><span>{raw ? 'Option' : 'On'}</span></button>
    </Var>
  ))
  const control = (
    <Var name="Segmented Control">
      <div className="ctl-segs" role="group" aria-label={raw ? 'Label' : 'Headlights'}>
        {SEGS.map((t, i) => <button key={t} type="button" className="ctl-seg" aria-pressed={sel === i} onClick={() => setSel(i)}><span>{t}</span></button>)}
      </div>
    </Var>
  )
  // In-car the control is 948 wide, so it takes its own line under the two single segments.
  return (
    <St exp={exp} shellLight={shellLight}>
      {isCar(exp) ? <Vars col><Vars>{singles}</Vars>{control}</Vars> : <Vars>{singles}{control}</Vars>}
    </St>
  )
}

/* Cells: Default, Selected */
function Cells({ exp, shellLight, raw }) {
  const [sel, setSel] = useState(1)
  return (
    <St exp={exp} shellLight={shellLight}>
      <Vars col>
        {[0, 1].map(i => (
          <Var key={i} name={['Default', 'Selected'][i]}>
            <button type="button" className="ctl-cell" aria-current={sel === i ? 'true' : undefined} onClick={() => setSel(i)}>
              <b>{raw ? 'Title' : 'Ambient lighting'}</b>
              <span>{raw ? 'Value' : 'Bentley'}</span>
              <Icon name="chevron" size={isCar(exp) ? 28 : 20} />
            </button>
          </Var>
        ))}
      </Vars>
    </St>
  )
}

/* Toggle cards (in-car: quick setting): Off, On, Disabled. The centred layout only; the stacked one is kept in the CSS, off the page. */
const CARDS = [[false, false], [true, false], [false, true]]
function ToggleCards({ exp, shellLight, raw }) {
  const car = isCar(exp)
  const [on, setOn] = useState(() => CARDS.map(c => c[0]))
  return (
    <St exp={exp} shellLight={shellLight}>
      <Vars w={car ? 300 : 220}>
        {CARDS.map(([was, off], i) => (
          <Var key={i} name={off ? 'Disabled' : was ? 'On' : 'Off'}>
            <button type="button" role="switch" className="ctl-card centred" aria-checked={on[i]} disabled={off} onClick={() => setOn(s => s.map((x, n) => (n === i ? !x : x)))}>
              <span className="ctl-card-i"><Icon name="gauge" size={car ? 44 : 32} /></span>
              <span className="ctl-sw" data-on={on[i]} />
              <span className="ctl-card-l">{raw ? 'Label' : 'Speed warning'}</span>
            </button>
          </Var>
        ))}
      </Vars>
    </St>
  )
}

/* Buttons: one group per hierarchy. States run down the side; sizes (or, for icon only, hierarchies) across the top. */
const B_STATES = ['Default', 'Pressed', 'Disabled', 'Loading', 'Success']
const B_KINDS = [['Primary', 'primary'], ['Secondary', 'secondary'], ['Tertiary', 'tertiary']]
function Btn({ kind, size, state, car, raw }) {
  const label = raw ? 'Action' : car ? 'Detox' : 'Create your own'
  const cls = `ctl-btn ${kind} ${size}` + (state === 'Pressed' ? ' is-pressed' : '')
  // icon only: the same button, square, the label kept for screen readers
  if (size === 'icon') {
    const is = car ? 36 : 24
    if (state === 'Loading') return <button type="button" className={cls} aria-busy="true" aria-label={label + ', loading'}><Spinner size={car ? 28 : 22} /></button>
    return <button type="button" className={cls} aria-label={state === 'Success' ? 'Saved' : label} disabled={state === 'Disabled'}><Icon name={state === 'Success' ? 'check' : 'arrowRight'} size={is} /></button>
  }
  if (state === 'Loading') return <button type="button" className={cls} aria-busy="true" aria-label={label + ', loading'}><Spinner size={car ? 28 : 22} /></button>
  if (state === 'Success') return <button type="button" className={cls}><Icon name="check" size={car ? (size === 'sm' ? 22 : 28) : 20} /><span>{raw ? 'Done' : 'Saved'}</span></button>
  return <button type="button" className={cls} disabled={state === 'Disabled'}><span>{label}</span></button>
}
// cols: [name, kind, size]. One column needs no head. Each button sits in a .bd-var so the HTML view can pick it up.
function States({ label, cols, car, raw }) {
  const heads = cols.length > 1
  return (
    <div className="ctl-grid" role="table" aria-label={label} style={{ '--ctl-n': cols.length }}>
      {heads && (
        <div className="ctl-grid-r ctl-grid-h" role="row">
          <span role="columnheader"><span className="bd-sr">State</span></span>
          {cols.map(([n]) => <span key={n} className="bd-cap" role="columnheader">{n}</span>)}
        </div>
      )}
      {B_STATES.map(st => (
        <div key={st} className="ctl-grid-r" role="row">
          <span className="bd-cap ctl-grid-l" role="rowheader">{st}</span>
          {cols.map(([n, kind, size]) => <div key={n} className="bd-var" role="cell" data-col={heads ? n : undefined}><Btn kind={kind} size={size} state={st} car={car} raw={raw} /></div>)}
        </div>
      ))}
    </div>
  )
}
function Buttons({ exp, shellLight, raw }) {
  const car = isCar(exp)
  const p = { car, raw }
  return (
    <St exp={exp} shellLight={shellLight}>
      <Groups>
        {B_KINDS.map(([t, k]) => (
          <Group key={k} title={t}><States {...p} label={t + ' button, by size and state'} cols={[['Large', k, 'lg'], ['Small', k, 'sm']]} /></Group>
        ))}
        <Group title="Text"><States {...p} label="Text button, by state" cols={[['Text', 'text', 'lg']]} /></Group>
        <Group title="Icon Only"><States {...p} label="Icon only button, by hierarchy and state" cols={B_KINDS.map(([t, k]) => [t, k, 'icon'])} /></Group>
        <Group title="Icon Button"><IconButtons car={car} /></Group>
        {/* the app's own action button: Brand only, drawn by the app components */}
        {!car && App.AppButton && (
          <Group title="App Button">
            <Vars className="app-x">
              {['primary', 'secondary'].map(v => <Var key={v} name={v[0].toUpperCase() + v.slice(1)}><App.AppButton variant={v} /></Var>)}
            </Vars>
          </Group>
        )}
      </Groups>
    </St>
  )
}

/* ---------- Examples: each control in a use case. The Component view is the raw control with placeholder words. ---------- */
function Playback({ car }) {
  const [playing, setPlaying] = useState(false)
  const s = car ? 36 : 24
  return (
    <div className="ctl-ex">
      <p className="ctl-ex-k">Now playing</p>
      <div className="ctl-ex-inline" role="group" aria-label="Playback">
        <button type="button" className="ctl-ibtn" aria-label="Previous track"><Icon name="prev" size={s} /></button>
        <button type="button" className="ctl-ibtn" aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} size={s} /></button>
        <button type="button" className="ctl-ibtn" aria-label="Next track"><Icon name="next" size={s} /></button>
      </div>
    </div>
  )
}
function ExSwitches({ exp, shellLight }) {
  const [on, setOn] = useState([true, false])
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex-list">
        {['Speed warning', 'Lane assist'].map((l, i) => (
          <div key={l} className="ctl-ex-row">
            <span>{l}</span>
            <button type="button" role="switch" className="ctl-swbtn" aria-label={l} aria-checked={on[i]} onClick={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))}><span className="ctl-sw" data-on={on[i]} /></button>
          </div>
        ))}
      </div>
    </St>
  )
}
function ExRadioCheckbox({ exp, shellLight }) {
  const name = useId()
  const car = isCar(exp)
  const [sel, setSel] = useState(0)
  const [on, setOn] = useState([true, false, true])
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex-set">
        <div className="ctl-ex" role="radiogroup" aria-label="Climate">
          <p className="ctl-ex-k">Climate</p>
          {['Automatic', 'Manual', 'Off'].map((t, i) => (
            <label key={t} className="ctl-radio"><input type="radio" name={name} checked={sel === i} onChange={() => setSel(i)} /><i aria-hidden="true" /><span>{t}</span></label>
          ))}
        </div>
        <div className="ctl-ex" role="group" aria-label="Show on map">
          <p className="ctl-ex-k">Show on map</p>
          {CHECKS_EX.map((t, i) => <Check key={t} car={car} label={t} checked={on[i]} onChange={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))} />)}
        </div>
      </div>
    </St>
  )
}
const TAB_ROWS = [[['Drive mode', 'Bentley'], ['Speed warning', 'On']], [['Seat heating', 'Level 2'], ['Massage', 'Off']], [['Ambient lighting', 'Bentley'], ['Headlights', 'Automatic']]]
function ExTabs({ exp, shellLight }) {
  const [t, setT] = useState(0)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex">
        <TabBar start={0} onSel={setT} />
        <div className="ctl-ex-list" role="tabpanel" aria-label={TABS_EX[t]}>
          {TAB_ROWS[t].map(([a, b]) => <button key={a} type="button" className="ctl-cell"><b>{a}</b><span>{b}</span><Icon name="chevron" size={isCar(exp) ? 28 : 20} /></button>)}
        </div>
      </div>
    </St>
  )
}
function ExSegmented({ exp, shellLight }) {
  const [sel, setSel] = useState(2)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex">
        <p className="ctl-ex-k">Headlights</p>
        <div className="ctl-segs" role="group" aria-label="Headlights">
          {SEGS_EX.map((t, i) => <button key={t} type="button" className="ctl-seg" aria-pressed={sel === i} onClick={() => setSel(i)}><span>{t}</span></button>)}
        </div>
      </div>
    </St>
  )
}
function ExCells({ exp, shellLight }) {
  const [sel, setSel] = useState(0)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex-list">
        {[['Ambient lighting', 'Bentley'], ['Display brightness', 'Automatic'], ['Units', 'Miles']].map(([a, b], i) => (
          <button key={a} type="button" className="ctl-cell" aria-current={sel === i ? 'true' : undefined} onClick={() => setSel(i)}><b>{a}</b><span>{b}</span><Icon name="chevron" size={isCar(exp) ? 28 : 20} /></button>
        ))}
      </div>
    </St>
  )
}
const EX_CARDS = [['gauge', 'Speed warning', true], ['wifi', 'Wi-Fi hotspot', false], ['seatHeat', 'Seat heating', false]]
function ExToggleCards({ exp, shellLight }) {
  const car = isCar(exp)
  const [on, setOn] = useState(EX_CARDS.map(c => c[2]))
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex-inline">
        {EX_CARDS.map(([icon, label], i) => (
          <button key={label} type="button" role="switch" className="ctl-card centred" aria-checked={on[i]} onClick={() => setOn(s => s.map((x, n) => (n === i ? !x : x)))}>
            <span className="ctl-card-i"><Icon name={icon} size={car ? 44 : 32} /></span>
            <span className="ctl-sw" data-on={on[i]} />
            <span className="ctl-card-l">{label}</span>
          </button>
        ))}
      </div>
    </St>
  )
}
function ExButtons({ exp, shellLight }) {
  const car = isCar(exp)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex-set">
        <div className="ctl-ex ctl-ex-card">
          <h3 className="ctl-ex-h">{car ? 'Detox' : 'Torcal'}</h3>
          <p className="ctl-ex-p">{car ? 'Dim the screens and quiet the cabin.' : 'Design yours, from the paint to the stitching.'}</p>
          <button type="button" className="ctl-btn primary lg full"><span>{car ? 'Start Detox' : 'Create your own'}</span></button>
          <button type="button" className={'ctl-btn lg full ' + (car ? 'tertiary' : 'secondary')}><span>{car ? 'Not now' : 'Book a test drive'}</span></button>
        </div>
        <Playback car={car} />
      </div>
    </St>
  )
}

// Brand and In-Car are different components, so each starts from the states drawn on its own board.
const perExp = C => function Part(props) { return <C key={(isCar(props.exp) ? 'car' : 'brand') + (props.raw ? 'r' : 'e')} {...props} /> }

export const PARTS = [
  {
    id: 'button', title: 'Buttons', sec: 'button', themes: true, raw: true, Example: perExp(ExButtons), Render: perExp(Buttons),
    code: `<Button hierarchy="primary" onClick={action}>Action</Button>
<Button hierarchy="secondary" size="small">Action</Button>
<Button hierarchy="tertiary" loading>Action</Button>
<Button hierarchy="text" disabled>Action</Button>
<Button hierarchy="primary" fullWidth>Action</Button>
<Button hierarchy="primary" icon="arrow-right" label="Action" />
<IconButton icon="chevron-up" label="Label" />
<IconButton icon="chevron-up" label="Label" selected />
<AppButton icon="lock" label="Lock" onPress={lock} />
<AppButton icon="lock" label="Lock" variant="secondary" onPress={lock} />`,
    exCode: `<Button hierarchy="primary" fullWidth onClick={create}>Create your own</Button>
<Button hierarchy="secondary" fullWidth onClick={book}>Book a test drive</Button>

<IconButton icon="previous" label="Previous track" onClick={previous} />
<IconButton icon="play" label="Play" selected={playing} onClick={toggle} />
<IconButton icon="next" label="Next track" onClick={next} />`,
  },
  {
    id: 'radios', title: 'Radio and Checkbox', sec: 'overview', themes: true, raw: true, Example: perExp(ExRadioCheckbox), Render: perExp(RadioCheckbox),
    code: `<RadioGroup label="Label" value={value} onChange={setValue}>
  <Radio value="1">Label</Radio>
  <Radio value="2">Label</Radio>
</RadioGroup>

<Checkbox checked={on} onChange={setOn}>Label</Checkbox>
<Checkbox disabled>Label</Checkbox>`,
    exCode: `<RadioGroup label="Climate" value={mode} onChange={setMode}>
  <Radio value="automatic">Automatic</Radio>
  <Radio value="manual">Manual</Radio>
  <Radio value="off">Off</Radio>
</RadioGroup>

<CheckboxGroup label="Show on map" value={layers} onChange={setLayers}>
  <Checkbox value="charging">Charging points</Checkbox>
  <Checkbox value="parking">Parking</Checkbox>
  <Checkbox value="retailers">Retailers</Checkbox>
</CheckboxGroup>`,
  },
  {
    id: 'switches', title: 'Switches', sec: 'overview', themes: true, raw: true, Example: perExp(ExSwitches), Render: perExp(Switches),
    code: `<Switch
  label="Label"
  checked={on}
  onChange={setOn}
/>`,
    exCode: `<Switch label="Speed warning" checked={speedWarning} onChange={setSpeedWarning} />
<Switch label="Lane assist" checked={laneAssist} onChange={setLaneAssist} />`,
  },
  {
    id: 'tabs', title: 'Tabs', sec: 'overview', themes: true, raw: true, Example: perExp(ExTabs), Render: perExp(Tabs),
    code: `<Tabs label="Label" value={tab} onChange={setTab}>
  <Tab value="1">Tab 1</Tab>
  <Tab value="2">Tab 2</Tab>
  <Tab value="3">Tab 3</Tab>
</Tabs>`,
    exCode: `<Tabs label="Settings" value={tab} onChange={setTab}>
  <Tab value="driving">Driving</Tab>
  <Tab value="comfort">Comfort</Tab>
  <Tab value="lighting">Lighting</Tab>
</Tabs>`,
  },
  {
    id: 'segmented-control', title: 'Segmented Control', sec: 'overview', themes: true, raw: true, Example: perExp(ExSegmented), Render: perExp(Segmented),
    code: `<SegmentedControl label="Label" value={value} onChange={setValue}>
  <Segment value="1">Option 1</Segment>
  <Segment value="2">Option 2</Segment>
  <Segment value="3">Option 3</Segment>
</SegmentedControl>`,
    exCode: `<SegmentedControl label="Headlights" value={mode} onChange={setMode}>
  <Segment value="off">Off</Segment>
  <Segment value="on">On</Segment>
  <Segment value="automatic">Automatic</Segment>
</SegmentedControl>`,
  },
  {
    id: 'cells', title: 'Cells', sec: 'overview', themes: true, raw: true, Example: perExp(ExCells), Render: perExp(Cells),
    code: `<Cell label="Title" value="Value" onClick={open} />
<Cell label="Title" value="Value" selected />`,
    exCode: `<Cell label="Ambient lighting" value="Bentley" onClick={openLighting} selected />
<Cell label="Display brightness" value="Automatic" onClick={openBrightness} />
<Cell label="Units" value="Miles" onClick={openUnits} />`,
  },
  {
    id: 'toggle-cards', title: 'Toggle Cards', sec: 'overview', themes: true, raw: true, Example: perExp(ExToggleCards), Render: perExp(ToggleCards),
    code: `<ToggleCard icon="gauge" label="Label" checked={on} onChange={setOn} />
<ToggleCard icon="gauge" label="Label" disabled />`,
    exCode: `<ToggleCard icon="gauge" label="Speed warning" checked={speedWarning} onChange={setSpeedWarning} />
<ToggleCard icon="wifi" label="Wi-Fi hotspot" checked={hotspot} onChange={setHotspot} />
<ToggleCard icon="seat-heat" label="Seat heating" checked={seatHeat} onChange={setSeatHeat} />`,
  },
]

// The whole set on one page, in the version the shell asks for: Brand or In-Car, never both.
export default function Controls({ exp, shellLight }) {
  return (
    <article className="bd ctl-page">
      <header><h1>Controls</h1></header>
      <section className="bd-sec" aria-label={isCar(exp) ? 'In-Car' : 'Brand'}>
        <div className="bd-specs">
          {PARTS.map(p => (
            <Spec key={p.id} title={p.title} wide={p.sec === 'button'}>
              <p.Render exp={exp} shellLight={shellLight} />
            </Spec>
          ))}
        </div>
      </section>
    </article>
  )
}
