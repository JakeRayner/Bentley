// Controls: the Figma boards "07 Controls" (Brand light 38:2, Brand dark 350:27664, HMI dark 351:27545,
// HMI light 381:27070) built from live controls at Figma's pixel sizes.
// PARTS is every component on the board, one by one. The page is the title plus PARTS in board order,
// each a specimen: its title and its stage, with the variants named as in Figma.
import React, { useId, useRef, useState } from 'react'
import './board.css'
import './Controls.css'
import { Icon } from '../icons.jsx'
import { XIcon, Spinner, Stage, Vars, Var, Spec, Matrix } from './Controls.kit.jsx'

const isCar = exp => exp === 'car'
const St = props => <Stage cls="ctl" {...props} />

/* Icon buttons: Default, Selected */
function IconButtons({ exp, shellLight }) {
  const [on, setOn] = useState([false, true])
  return (
    <St exp={exp} shellLight={shellLight}>
      <Vars>
        {on.map((v, i) => (
          <Var key={i} name={['Default', 'Selected'][i]}>
            <button type="button" className="ctl-ibtn" aria-label="Up" aria-pressed={v} onClick={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))}>
              <XIcon name="chevronUp" size={isCar(exp) ? 36 : 24} />
            </button>
          </Var>
        ))}
      </Vars>
    </St>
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
function Radios({ exp, shellLight, raw }) {
  const name = useId()
  const [sel, setSel] = useState(1)
  return (
    <St exp={exp} shellLight={shellLight}>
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

/* Toggle cards. Brand: Off, On, Disabled. In-car (quick setting): stacked and centred, each Off, On, Disabled. */
const CARDS = {
  brand: [['centred', false, false], ['centred', true, false], ['centred', false, true]],
  car: [['stacked', false, false], ['centred', false, false], ['stacked', true, false], ['stacked', false, true], ['centred', true, false], ['centred', false, true]],
}
function ToggleCards({ exp, shellLight, raw }) {
  const car = isCar(exp)
  const list = CARDS[car ? 'car' : 'brand']
  const [on, setOn] = useState(() => ({ brand: CARDS.brand.map(c => c[1]), car: CARDS.car.map(c => c[1]) }))
  const k = car ? 'car' : 'brand'
  return (
    <St exp={exp} shellLight={shellLight}>
      <Vars w={car ? 300 : 220}>
        {list.map(([layout, was, off], i) => (
          <Var key={k + i} name={(car ? (layout === 'stacked' ? 'Stacked, ' : 'Centred, ') : '') + (off ? 'Disabled' : was ? 'On' : 'Off')}>
            <button type="button" role="switch" className={'ctl-card ' + layout} aria-checked={on[k][i]} disabled={off} onClick={() => setOn(s => ({ ...s, [k]: s[k].map((x, n) => (n === i ? !x : x)) }))}>
              <span className="ctl-card-i"><Icon name="gauge" size={car ? 44 : 32} /></span>
              <span className="ctl-sw" data-on={on[k][i]} />
              <span className="ctl-card-l">{raw ? 'Label' : 'Speed warning'}</span>
            </button>
          </Var>
        ))}
      </Vars>
    </St>
  )
}

/* Button: hierarchy and size down the side, state across the top */
const B_ROWS = [['Primary', 'primary', 'lg'], ['Primary small', 'primary', 'sm'], ['Secondary', 'secondary', 'lg'], ['Secondary small', 'secondary', 'sm'], ['Tertiary', 'tertiary', 'lg'], ['Tertiary small', 'tertiary', 'sm'], ['Text', 'text', 'lg'], ['Icon only', 'primary', 'icon'], ['Icon only secondary', 'secondary', 'icon'], ['Icon only tertiary', 'tertiary', 'icon']]
const B_COLS = ['Default', 'Pressed', 'Disabled', 'Loading', 'Success']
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
const B_KIND = Object.fromEntries(B_ROWS.map(([name, kind, size]) => [name, [kind, size]]))
function ButtonMatrix({ exp, shellLight, raw }) {
  const car = isCar(exp)
  return (
    <Matrix exp={exp} shellLight={shellLight} cls="ctl" label="Button, by hierarchy, size and state"
      cols={B_COLS.map(c => [c, c])} rows={B_ROWS.map(([name]) => [name, name])} colW={car ? 520 : 320}
      cell={(r, c) => <Btn kind={B_KIND[r][0]} size={B_KIND[r][1]} state={c} car={car} raw={raw} />} />
  )
}

/* Full width: the button fills its container, as at the foot of a mobile screen or a sheet */
function FullWidth({ exp, shellLight, raw }) {
  const car = isCar(exp)
  const label = raw ? 'Action' : car ? 'Detox' : 'Create your own'
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-full">
        {['primary', 'secondary', 'tertiary'].map(k => (
          <Var key={k} name={k[0].toUpperCase() + k.slice(1) + ', full width'}>
            <button type="button" className={'ctl-btn full ' + k}><span>{label}</span></button>
          </Var>
        ))}
      </div>
    </St>
  )
}

/* ---------- Examples: each control in a use case. The Component view is the raw control with placeholder words. ---------- */
function ExIconButtons({ exp, shellLight }) {
  const [playing, setPlaying] = useState(false)
  const s = isCar(exp) ? 36 : 24
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex">
        <p className="ctl-ex-k">Now playing</p>
        <div className="ctl-ex-inline" role="group" aria-label="Playback">
          <button type="button" className="ctl-ibtn" aria-label="Previous track"><Icon name="prev" size={s} /></button>
          <button type="button" className="ctl-ibtn" aria-label={playing ? 'Pause' : 'Play'} aria-pressed={playing} onClick={() => setPlaying(!playing)}><Icon name={playing ? 'pause' : 'play'} size={s} /></button>
          <button type="button" className="ctl-ibtn" aria-label="Next track"><Icon name="next" size={s} /></button>
        </div>
      </div>
    </St>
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
function ExRadios({ exp, shellLight }) {
  const name = useId()
  const [sel, setSel] = useState(0)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-ex" role="radiogroup" aria-label="Climate">
        <p className="ctl-ex-k">Climate</p>
        {['Automatic', 'Manual', 'Off'].map((t, i) => (
          <label key={t} className="ctl-radio"><input type="radio" name={name} checked={sel === i} onChange={() => setSel(i)} /><i aria-hidden="true" /><span>{t}</span></label>
        ))}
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
          <button key={label} type="button" role="switch" className={'ctl-card ' + (car ? 'stacked' : 'centred')} aria-checked={on[i]} onClick={() => setOn(s => s.map((x, n) => (n === i ? !x : x)))}>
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
      <div className="ctl-ex ctl-ex-card">
        <h3 className="ctl-ex-h">{car ? 'Detox' : 'Torcal'}</h3>
        <p className="ctl-ex-p">{car ? 'Dim the screens and quiet the cabin.' : 'Design yours, from the paint to the stitching.'}</p>
        <button type="button" className="ctl-btn primary lg"><span>{car ? 'Start Detox' : 'Create your own'}</span></button>
        <button type="button" className={'ctl-btn lg ' + (car ? 'tertiary' : 'secondary')}><span>{car ? 'Not now' : 'Book a test drive'}</span></button>
      </div>
    </St>
  )
}

// Brand and In-Car are different components, so each starts from the states drawn on its own board.
const perExp = C => function Part(props) { return <C key={(isCar(props.exp) ? 'car' : 'brand') + (props.raw ? 'r' : 'e')} {...props} /> }

export const PARTS = [
  {
    id: 'icon-buttons', title: 'Icon Buttons', sec: 'overview', raw: true, Example: perExp(ExIconButtons), Render: perExp(IconButtons),
    code: `<IconButton icon="chevron-up" label="Label" />
<IconButton icon="chevron-up" label="Label" selected />`,
    exCode: `<IconButton icon="previous" label="Previous track" onClick={previous} />
<IconButton icon="play" label="Play" selected={playing} onClick={toggle} />
<IconButton icon="next" label="Next track" onClick={next} />`,
  },
  {
    id: 'switches', title: 'Switches', sec: 'overview', raw: true, Example: perExp(ExSwitches), Render: perExp(Switches),
    code: `<Switch
  label="Label"
  checked={on}
  onChange={setOn}
/>`,
    exCode: `<Switch label="Speed warning" checked={speedWarning} onChange={setSpeedWarning} />
<Switch label="Lane assist" checked={laneAssist} onChange={setLaneAssist} />`,
  },
  {
    id: 'radios', title: 'Radios', sec: 'overview', raw: true, Example: perExp(ExRadios), Render: perExp(Radios),
    code: `<RadioGroup label="Label" value={value} onChange={setValue}>
  <Radio value="1">Label</Radio>
  <Radio value="2">Label</Radio>
</RadioGroup>`,
    exCode: `<RadioGroup label="Climate" value={mode} onChange={setMode}>
  <Radio value="automatic">Automatic</Radio>
  <Radio value="manual">Manual</Radio>
  <Radio value="off">Off</Radio>
</RadioGroup>`,
  },
  {
    id: 'tabs', title: 'Tabs', sec: 'overview', raw: true, Example: perExp(ExTabs), Render: perExp(Tabs),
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
    id: 'segmented-control', title: 'Segmented Control', sec: 'overview', raw: true, Example: perExp(ExSegmented), Render: perExp(Segmented),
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
    id: 'cells', title: 'Cells', sec: 'overview', raw: true, Example: perExp(ExCells), Render: perExp(Cells),
    code: `<Cell label="Title" value="Value" onClick={open} />
<Cell label="Title" value="Value" selected />`,
    exCode: `<Cell label="Ambient lighting" value="Bentley" onClick={openLighting} selected />
<Cell label="Display brightness" value="Automatic" onClick={openBrightness} />
<Cell label="Units" value="Miles" onClick={openUnits} />`,
  },
  {
    id: 'toggle-cards', title: 'Toggle Cards', sec: 'overview', raw: true, Example: perExp(ExToggleCards), Render: perExp(ToggleCards),
    code: `<ToggleCard icon="gauge" label="Label" checked={on} onChange={setOn} />
<ToggleCard icon="gauge" label="Label" disabled />`,
    exCode: `<ToggleCard icon="gauge" label="Speed warning" checked={speedWarning} onChange={setSpeedWarning} />
<ToggleCard icon="wifi" label="Wi-Fi hotspot" checked={hotspot} onChange={setHotspot} />
<ToggleCard icon="seat-heat" label="Seat heating" checked={seatHeat} onChange={setSeatHeat} />`,
  },
  {
    id: 'button', title: 'Button', sec: 'button', raw: true, Example: perExp(ExButtons), Render: perExp(props => <><ButtonMatrix {...props} /><FullWidth {...props} /></>),
    code: `<Button hierarchy="primary" onClick={action}>Action</Button>
<Button hierarchy="secondary" size="small">Action</Button>
<Button hierarchy="tertiary" loading>Action</Button>
<Button hierarchy="text" disabled>Action</Button>
<Button hierarchy="primary" icon="arrow-right" label="Action" />
<Button hierarchy="primary" fullWidth>Action</Button>`,
    exCode: `<Button hierarchy="primary" fullWidth onClick={create}>Create your own</Button>
<Button hierarchy="secondary" fullWidth onClick={book}>Book a test drive</Button>`,
  },
]

// Both sets on one page, Brand then HMI; light and dark come from the shell.
export default function Controls({ shellLight }) {
  return (
    <article className="bd ctl-page">
      <header><h1>Controls</h1></header>
      {['brand', 'car'].map(exp => (
        <section className="bd-sec" key={exp}>
          <h2 className="bd-h">{isCar(exp) ? 'HMI' : 'Brand'}</h2>
          <div className="bd-specs">
            {PARTS.map(p => (
              <Spec key={p.id} title={p.title} wide={p.sec === 'button'}>
                <p.Render exp={exp} shellLight={shellLight} />
              </Spec>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
