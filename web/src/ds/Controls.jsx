// Controls: the Figma boards "07 Controls" (Brand light 38:2, Brand dark 350:27664, HMI dark 351:27545,
// HMI light 381:27070) built from live controls at Figma's pixel sizes.
// PARTS is every component on the board, one by one. The page is the title plus PARTS in board order.
import React, { useId, useRef, useState } from 'react'
import './board.css'
import './Controls.css'
import { Icon } from '../icons.jsx'
import { XIcon, Spinner, Stage } from './Controls.kit.jsx'

const isCar = exp => exp === 'car'
const St = props => <Stage cls="ctl" {...props} />

/* Icon buttons: Default, Selected */
function IconButtons({ exp, shellLight }) {
  const [on, setOn] = useState([false, true])
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-set">
        {on.map((v, i) => (
          <button key={i} type="button" className="ctl-ibtn" aria-label="Up" aria-pressed={v} onClick={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))}>
            <XIcon name="chevronUp" size={isCar(exp) ? 36 : 24} />
          </button>
        ))}
      </div>
    </St>
  )
}

/* Switches: Off, On */
function Switches({ exp, shellLight }) {
  const [on, setOn] = useState([false, true])
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-set">
        {on.map((v, i) => (
          <button key={i} type="button" role="switch" className="ctl-swbtn" aria-label="Speed warning" aria-checked={v} onClick={() => setOn(s => s.map((x, k) => (k === i ? !x : x)))}>
            <span className="ctl-sw" data-on={v} />
          </button>
        ))}
      </div>
    </St>
  )
}

/* Radios: Default, Selected. One group, so choosing one clears the other. */
function Radios({ exp, shellLight }) {
  const name = useId()
  const [sel, setSel] = useState(1)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-set ctl-g32" role="radiogroup" aria-label="Climate">
        {[0, 1].map(i => (
          <label key={i} className="ctl-radio">
            <input type="radio" name={name} checked={sel === i} onChange={() => setSel(i)} />
            <i aria-hidden="true" />
            <span>Automatic</span>
          </label>
        ))}
      </div>
    </St>
  )
}

/* Tabs: the three bars on the board, with tab 1, 2 and 3 selected */
const TABS = ['Driving', 'Comfort', 'Lighting']
function TabBar({ start }) {
  const [sel, setSel] = useState(start)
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
function Tabs({ exp, shellLight }) {
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-set ctl-col ctl-g32">
        {[0, 1, 2].map(i => <TabBar key={i} start={i} />)}
      </div>
    </St>
  )
}

/* Segmented control: the single segment (Default, Selected), then the three segment control */
const SEGS = ['Off', 'On', 'Automatic']
function Segmented({ exp, shellLight }) {
  const [one, setOne] = useState([false, true])
  const [sel, setSel] = useState(1)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-set">
        {one.map((v, i) => (
          <button key={i} type="button" className="ctl-seg" aria-pressed={v} onClick={() => setOne(s => s.map((x, k) => (k === i ? !x : x)))}><span>On</span></button>
        ))}
        <div className="ctl-segs" role="group" aria-label="Headlights">
          {SEGS.map((t, i) => <button key={t} type="button" className="ctl-seg" aria-pressed={sel === i} onClick={() => setSel(i)}><span>{t}</span></button>)}
        </div>
      </div>
    </St>
  )
}

/* Cells: Default, Selected */
function Cells({ exp, shellLight }) {
  const [sel, setSel] = useState(1)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-set ctl-col ctl-g32">
        {[0, 1].map(i => (
          <button key={i} type="button" className="ctl-cell" aria-current={sel === i ? 'true' : undefined} onClick={() => setSel(i)}>
            <b>Ambient lighting</b>
            <span>Bentley</span>
            <Icon name="chevron" size={isCar(exp) ? 28 : 20} />
          </button>
        ))}
      </div>
    </St>
  )
}

/* Toggle cards. Brand: Off, On, Disabled. In-car (quick setting): stacked and centred, each Off, On, Disabled. */
const CARDS = {
  brand: [['centred', false, false], ['centred', true, false], ['centred', false, true]],
  car: [['stacked', false, false], ['centred', false, false], ['stacked', true, false], ['stacked', false, true], ['centred', true, false], ['centred', false, true]],
}
function ToggleCards({ exp, shellLight }) {
  const car = isCar(exp)
  const list = CARDS[car ? 'car' : 'brand']
  const [on, setOn] = useState(() => ({ brand: CARDS.brand.map(c => c[1]), car: CARDS.car.map(c => c[1]) }))
  const k = car ? 'car' : 'brand'
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-set">
        {list.map(([layout, , off], i) => (
          <button key={k + i} type="button" role="switch" className={'ctl-card ' + layout} aria-checked={on[k][i]} disabled={off} onClick={() => setOn(s => ({ ...s, [k]: s[k].map((x, n) => (n === i ? !x : x)) }))}>
            <span className="ctl-card-i"><Icon name="gauge" size={car ? 44 : 32} /></span>
            <span className="ctl-sw" data-on={on[k][i]} />
            <span className="ctl-card-l">Speed warning</span>
          </button>
        ))}
      </div>
    </St>
  )
}

/* Button: hierarchy and size down the side, state across the top */
const B_ROWS = [['Primary', 'primary', 'lg'], ['Primary small', 'primary', 'sm'], ['Secondary', 'secondary', 'lg'], ['Secondary small', 'secondary', 'sm'], ['Tertiary', 'tertiary', 'lg'], ['Tertiary small', 'tertiary', 'sm'], ['Text', 'text', 'lg']]
const B_COLS = ['Default', 'Pressed', 'Disabled', 'Loading', 'Success']
function Btn({ kind, size, state, car }) {
  const label = car ? 'Detox' : 'Create your own'
  const cls = `ctl-btn ${kind} ${size}` + (state === 'Pressed' ? ' is-pressed' : '')
  if (state === 'Loading') return <button type="button" className={cls} aria-busy="true" aria-label={label + ', loading'}><Spinner size={car ? 28 : 22} /></button>
  if (state === 'Success') return <button type="button" className={cls}><Icon name="check" size={car ? (size === 'sm' ? 22 : 28) : 20} /><span>Saved</span></button>
  return <button type="button" className={cls} disabled={state === 'Disabled'}><span>{label}</span></button>
}
function ButtonMatrix({ exp, shellLight }) {
  const car = isCar(exp)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="ctl-mx" role="table" aria-label="Button, by hierarchy, size and state">
        <div className="ctl-mx-r" role="row">
          <span className="ctl-mx-rh" role="columnheader"><span className="ctl-sr">Hierarchy and size</span></span>
          {B_COLS.map(c => <span key={c} className="ctl-mx-ch" role="columnheader">{c}</span>)}
        </div>
        {B_ROWS.map(([name, kind, size]) => (
          <div key={name} className="ctl-mx-r" role="row">
            <span className="ctl-mx-rh" role="rowheader">{name}</span>
            {B_COLS.map(c => <span key={c} className="ctl-mx-c" role="cell"><Btn kind={kind} size={size} state={c} car={car} /></span>)}
          </div>
        ))}
      </div>
    </St>
  )
}

// Brand and In-Car are different components, so each starts from the states drawn on its own board.
const perExp = C => function Part(props) { return <C key={isCar(props.exp) ? 'car' : 'brand'} {...props} /> }

export const PARTS = [
  {
    id: 'icon-buttons', title: 'Icon Buttons', sec: 'overview', Render: perExp(IconButtons),
    code: `<IconButton icon="chevron-up" label="Up" />
<IconButton icon="chevron-up" label="Up" selected />`,
  },
  {
    id: 'switches', title: 'Switches', sec: 'overview', Render: perExp(Switches),
    code: `<Switch
  label="Speed warning"
  checked={on}
  onChange={setOn}
/>`,
  },
  {
    id: 'radios', title: 'Radios', sec: 'overview', Render: perExp(Radios),
    code: `<RadioGroup label="Climate" value={mode} onChange={setMode}>
  <Radio value="automatic">Automatic</Radio>
  <Radio value="manual">Manual</Radio>
</RadioGroup>`,
  },
  {
    id: 'tabs', title: 'Tabs', sec: 'overview', Render: perExp(Tabs),
    code: `<Tabs label="Settings" value={tab} onChange={setTab}>
  <Tab value="driving">Driving</Tab>
  <Tab value="comfort">Comfort</Tab>
  <Tab value="lighting">Lighting</Tab>
</Tabs>`,
  },
  {
    id: 'segmented-control', title: 'Segmented Control', sec: 'overview', Render: perExp(Segmented),
    code: `<SegmentedControl label="Headlights" value={mode} onChange={setMode}>
  <Segment value="off">Off</Segment>
  <Segment value="on">On</Segment>
  <Segment value="automatic">Automatic</Segment>
</SegmentedControl>`,
  },
  {
    id: 'cells', title: 'Cells', sec: 'overview', Render: perExp(Cells),
    code: `<Cell label="Ambient lighting" value="Bentley" onClick={openLighting} />
<Cell label="Ambient lighting" value="Bentley" selected />`,
  },
  {
    id: 'toggle-cards', title: 'Toggle Cards', sec: 'overview', Render: perExp(ToggleCards),
    code: `<ToggleCard icon="gauge" label="Speed warning" checked={on} onChange={setOn} />
<ToggleCard icon="gauge" label="Speed warning" disabled />`,
  },
  {
    id: 'button', title: 'Button', sec: 'button', Render: perExp(ButtonMatrix),
    code: `<Button hierarchy="primary" onClick={start}>Create your own</Button>
<Button hierarchy="secondary" size="small">Create your own</Button>
<Button hierarchy="tertiary" loading>Create your own</Button>
<Button hierarchy="text" disabled>Create your own</Button>`,
  },
]

export default function Controls({ exp, shellLight }) {
  const head = (isCar(exp) ? 'HMI' : 'Brand') + ', on ' + (shellLight ? 'white' : 'black')
  const of = sec => PARTS.filter(p => p.sec === sec)
  return (
    <article className="bd ctl-page">
      <header><h1>Controls</h1></header>
      <section className="bd-sec ctl-over" aria-label="Overview">
        <h2 className="ctl-head">{head}</h2>
        {of('overview').map(p => (
          <div key={p.id} className="ctl-row">
            <h3 className="ctl-lab">{p.title}</h3>
            <p.Render exp={exp} shellLight={shellLight} />
          </div>
        ))}
      </section>
      <section className="bd-sec ctl-btnsec" aria-label="Button">
        {of('button').map(p => <p.Render key={p.id} exp={exp} shellLight={shellLight} />)}
      </section>
    </article>
  )
}
