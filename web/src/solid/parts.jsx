// Bentley Solid Light: every component, one style. Each renders once per tone (light, dark) inside its own stage.
// The class names are the component's code: sl-b is the lit block; quiet, lit, focal set how much light it holds.
import React, { useId, useState } from 'react'
import { Icon } from '../icons.jsx'
import { XIcon } from '../ds/Controls.kit.jsx'

const B = ({ as: T = 'div', level, raised, className = '', children, ...rest }) =>
  <T className={['sl-b', level, raised && 'raised', className].filter(Boolean).join(' ')} {...rest}>{children}</T>
const V = ({ name, children }) => <div className="sl-v">{children}{name && <p className="sl-cap">{name}</p>}</div>
const Spinner = ({ size = 20 }) => {
  const r = size / 2 - 1.5, c = 2 * Math.PI * r
  return <svg className="sl-spin" width={size} height={size} viewBox={`0 0 ${size} ${size}`} fill="none" aria-hidden="true"><circle cx={size / 2} cy={size / 2} r={r} stroke="currentColor" strokeWidth="1.5" strokeDasharray={`${c * .75} ${c * .25}`} /></svg>
}

/* ---------- Buttons ---------- */
const STATES = ['Default', 'Pressed', 'Disabled', 'Loading', 'Success']
const ROWS = [['primary', '', 'Primary'], ['primary', 'sm', 'Primary Small'], ['secondary', '', 'Secondary'], ['secondary', 'sm', 'Secondary Small'], ['tertiary', '', 'Tertiary'], ['tertiary', 'sm', 'Tertiary Small'], ['text', '', 'Text']]
export function Button({ kind = 'primary', size, state = 'Default', label = 'Action', icon, onClick, full }) {
  const cls = ['sl-btn', kind, size, full && 'full', state === 'Pressed' && 'is-pressed', icon && 'icon', kind !== 'text' && 'sl-b'].filter(Boolean).join(' ')
  if (state === 'Loading') return <button type="button" className={cls} aria-busy="true" aria-label={label + ', loading'}><Spinner /></button>
  if (state === 'Success') return <button type="button" className={cls}><Icon name="check" size={18} />{!icon && <span>Done</span>}</button>
  return <button type="button" className={cls} disabled={state === 'Disabled'} aria-label={icon ? label : undefined} onClick={onClick}>{icon ? <Icon name={icon} size={22} /> : <span>{label}</span>}</button>
}
function Buttons() {
  return (
    <div className="sl-grid" role="table" aria-label="Buttons, by type and state">
      <div className="sl-grid-r" role="row"><span role="columnheader" />{STATES.map(s => <span key={s} className="sl-cap" role="columnheader">{s}</span>)}</div>
      {ROWS.map(([k, sz, n]) => (
        <div key={n} className="sl-grid-r" role="row">
          <span className="sl-cap" role="rowheader">{n}</span>
          {STATES.map(s => <div key={s} role="cell"><Button kind={k} size={sz} state={s} /></div>)}
        </div>
      ))}
      <div className="sl-grid-r" role="row">
        <span className="sl-cap" role="rowheader">Icon Only</span>
        {STATES.map(s => <div key={s} role="cell"><Button kind="primary" state={s} icon="arrowRight" label="Next" /></div>)}
      </div>
    </div>
  )
}

/* ---------- Inputs ---------- */
const FSTATES = [['default', 'Default'], ['active', 'Active'], ['filled', 'Filled'], ['error', 'Error'], ['inactive', 'Inactive']]
export function Field({ kind = 'text', label = 'Label', value: v0 = '', state = 'default', error = 'Error message' }) {
  const id = useId()
  const [v, setV] = useState(state === 'default' || state === 'error' ? '' : v0)
  const [show, setShow] = useState(false)
  const trail = { select: 'chevron', search: 'search', date: 'calendar' }[kind]
  const cls = ['sl-field', (trail || kind === 'password') && 'trail', state === 'active' && 'is-active', state === 'error' && 'is-error', state === 'inactive' && 'is-off'].filter(Boolean).join(' ')
  const common = { id, value: v, onChange: e => setV(e.target.value), disabled: state === 'inactive', 'aria-invalid': state === 'error' || undefined, autoComplete: 'off' }
  return (
    <div className={cls} data-empty={v === ''}>
      <div className={'sl-b sl-field-box' + (kind === 'area' ? ' area' : '')}>
        {kind === 'select' ? <select {...common}><option value="" hidden />{['Option', 'Option 2', 'Option 3'].map(o => <option key={o}>{o}</option>)}</select>
          : kind === 'area' ? <textarea {...common} maxLength={400} />
          : <input {...common} type={kind === 'password' && !show ? 'password' : kind === 'search' ? 'search' : 'text'} />}
        <label htmlFor={id}>{label}</label>
        {kind === 'password' ? <button type="button" className="sl-eye" aria-label={show ? 'Hide password' : 'Show password'} onClick={() => setShow(!show)}><XIcon name={show ? 'eye' : 'eyeOff'} size={20} /></button>
          : trail && <span className="sl-trail" style={kind === 'select' ? { transform: 'rotate(90deg)' } : undefined}><Icon name={trail} size={20} /></span>}
      </div>
      {state === 'error' && <p className="sl-msg">{error}</p>}
      {kind === 'area' && state !== 'error' && <p className="sl-help">{400 - v.length} characters left</p>}
    </div>
  )
}
const KINDS = [['text', 'Text', 'Text'], ['password', 'Password', '0123456789'], ['select', 'Select', 'Option'], ['search', 'Search', 'Crewe'], ['date', 'Date', '01/12/1990'], ['area', 'Text Area', 'Text']]
function Inputs() {
  return (
    <div className="sl-grid inputs" role="table" aria-label="Inputs, by type and state">
      <div className="sl-grid-r" role="row"><span role="columnheader" />{FSTATES.map(([, n]) => <span key={n} className="sl-cap" role="columnheader">{n}</span>)}</div>
      {KINDS.map(([k, n, val]) => (
        <div key={k} className="sl-grid-r" role="row">
          <span className="sl-cap" role="rowheader">{n}</span>
          {FSTATES.map(([s]) => <div key={s} role="cell"><Field kind={k} state={s} value={val} /></div>)}
        </div>
      ))}
    </div>
  )
}

/* ---------- Switch, Radio and Checkbox ---------- */
export const Switch = ({ on, setOn, label = 'Label', disabled }) => <button type="button" role="switch" aria-checked={on} aria-label={label} disabled={disabled} className="sl-b sl-switch" onClick={() => setOn && setOn(!on)} />
function Switches() {
  const [a, setA] = useState(false), [b, setB] = useState(true)
  return <><V name="Off"><Switch on={a} setOn={setA} /></V><V name="On"><Switch on={b} setOn={setB} /></V><V name="Disabled"><Switch on={false} disabled /></V></>
}
function Choices() {
  const name = useId()
  const [sel, setSel] = useState(1), [c, setC] = useState([false, true])
  return (
    <>
      <div className="sl-v" role="radiogroup" aria-label="Climate">
        {['Manual', 'Automatic'].map((t, i) => <label key={t} className="sl-choice"><input type="radio" name={name} checked={sel === i} onChange={() => setSel(i)} /><i className="sl-b" />{t}</label>)}
        <p className="sl-cap">Radio</p>
      </div>
      <div className="sl-v" role="group" aria-label="Show on map">
        {['Charging points', 'Retailers'].map((t, i) => <label key={t} className="sl-choice box"><input type="checkbox" checked={c[i]} onChange={() => setC(s => s.map((x, k) => k === i ? !x : x))} /><i className="sl-b"><Icon name="check" size={18} /></i>{t}</label>)}
        <label className="sl-choice box"><input type="checkbox" disabled /><i className="sl-b"><Icon name="check" size={18} /></i>Disabled</label>
        <p className="sl-cap">Checkbox</p>
      </div>
    </>
  )
}

/* ---------- Segmented, Tabs, Slider ---------- */
function Segmented() {
  const [i, setI] = useState(1)
  return (
    <div className="sl-b sl-segs" role="group" aria-label="Headlights" style={{ '--i': i }}>
      <i className="sl-b focal sl-seg-thumb" aria-hidden="true" />
      {['Off', 'On', 'Auto'].map((t, k) => <button key={t} type="button" className="sl-seg" aria-pressed={i === k} onClick={() => setI(k)}>{t}</button>)}
    </div>
  )
}
function Tabs() {
  const [i, setI] = useState(0)
  return (
    <div className="sl-tabs" role="tablist" aria-label="Settings" style={{ '--i': i }}>
      {['Driving', 'Comfort', 'Lighting'].map((t, k) => <button key={t} type="button" role="tab" className="sl-tab" aria-selected={i === k} onClick={() => setI(k)}>{t}</button>)}
      <i className="sl-tab-line" aria-hidden="true" />
    </div>
  )
}
function Slider() {
  const [v, setV] = useState(60)
  return (
    <div className="sl-slider">
      <Icon name="volume" size={22} />
      <div className="sl-range">
        <i className="sl-b sl-range-track" aria-hidden="true" /><i className="sl-b sl-range-fill" style={{ width: v + '%' }} aria-hidden="true" />
        <input type="range" min="0" max="100" value={v} onChange={e => setV(+e.target.value)} aria-label="Volume" />
      </div>
      <span className="sl-s">{v}</span>
    </div>
  )
}

/* ---------- Cell, Toggle Card, Card ---------- */
function Cells() {
  const [i, setI] = useState(0)
  return (
    <div className="sl-cells">
      {[['Ambient lighting', 'Bentley'], ['Display brightness', 'Automatic'], ['Units', 'Miles']].map(([a, b], k) => (
        <B as="button" key={a} type="button" className="sl-cell" aria-current={i === k ? 'true' : undefined} onClick={() => setI(k)}><b>{a}</b><span>{b}</span><Icon name="chevronRight" size={20} /></B>
      ))}
    </div>
  )
}
function ToggleCards() {
  const [on, setOn] = useState([true, false])
  return [['seatHeat', 'Seat heating', 'Level 2'], ['wifi', 'Wi-Fi hotspot', 'Off']].map(([ic, l, s], k) => (
    <V key={l} name={on[k] ? 'On' : 'Off'}>
      <B as="button" type="button" role="switch" aria-checked={on[k]} className="sl-tcard" onClick={() => setOn(x => x.map((v, n) => n === k ? !v : v))}>
        <span className="sl-tcard-top"><Icon name={ic} size={28} /><span className={'sl-b sl-switch'} aria-checked={on[k]} role="presentation" /></span>
        <span><b>{l}</b><small>{on[k] ? s.replace('Off', 'On') : 'Off'}</small></span>
      </B>
    </V>
  ))
}
function Cards({ mode }) {
  return (
    <>
      <V name="Focal"><B level="focal" raised className="sl-card"><span className="sl-k">Charging</span><span key={mode} className="sl-swap"><span className="sl-big">82%</span><span className="sl-s">Ready by 07:30</span></span></B></V>
      <V name="Quiet"><B className="sl-card quiet"><span className="sl-k">Range</span><span className="sl-val">412 mi</span></B></V>
    </>
  )
}

/* ---------- Accordion ---------- */
function Accordion() {
  const [o, setO] = useState(0)
  return <div className="sl-v" style={{ width: 420, maxWidth: '100%' }}>{[['Charging made easy', 'Charge at home overnight, or at over 400,000 public points.'], ['Connected at all times', 'Check the car, set the climate and lock it from the app.']].map(([q, a], k) => (
    <div key={q} className="sl-acc" data-open={o === k}>
      <button type="button" className="sl-acc-h" aria-expanded={o === k} onClick={() => setO(o === k ? -1 : k)}><span>{q}</span><i aria-hidden="true" /></button>
      <div className="sl-acc-b"><div><p>{a}</p></div></div>
    </div>
  ))}</div>
}

/* ---------- Toast, Alert, Sheet ---------- */
const Toast = () => <B level="lit" raised className="sl-toast" role="status"><Icon name="check" size={22} /><span>Cabin ready by 07:30</span><button type="button" className="sl-x" aria-label="Close"><Icon name="close" size={16} /></button></B>
const Alert = () => (
  <B raised level="lit" className="sl-alert" role="alertdialog" aria-label="Tyre pressure">
    <h4>Tyre pressure</h4><p>Front left is low. Check it at the next stop.</p>
    <div className="sl-alert-a"><Button kind="text" label="Later" /><Button kind="primary" size="sm" label="Navigate" /></div>
  </B>
)
const Sheet = () => (
  <div className="sl-phone"><div className="sl-scrim" />
    <B raised className="sl-sheet" role="dialog" aria-label="Climate">
      <i className="sl-sheet-grip" aria-hidden="true" /><h4>Climate</h4>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}><span className="sl-val">21.5°</span><Segmented /></div>
      <Button kind="primary" full label="Done" />
    </B>
  </div>
)

/* ---------- Nav Bar, Tab Bar ---------- */
const NavBar = () => (
  <B className="sl-nav"><button type="button" className="sl-ib" aria-label="Back"><Icon name="back" size={22} /></button><h3>Settings</h3><button type="button" className="sl-ib" aria-label="Search"><Icon name="search" size={22} /></button></B>
)
function TabBar() {
  const [i, setI] = useState(0)
  return <B raised className="sl-tabbar" role="tablist" aria-label="App">{[['b', 'Home'], ['car', 'Car'], ['nav', 'Map'], ['bell', 'Inbox'], ['user', 'Profile']].map(([ic, l], k) => <B as="button" key={l} type="button" aria-label={l} aria-current={i === k ? 'page' : undefined} onClick={() => setI(k)} style={i === k ? undefined : { background: 'none', boxShadow: 'none', backdropFilter: 'none', WebkitBackdropFilter: 'none' }}><Icon name={ic} size={24} /></B>)}</B>
}

/* ---------- Header, Footer ---------- */
const Header = ({ dark }) => (
  <B className="sl-header"><img src={dark ? './assets/wings-negative.svg' : './assets/wings-positive.svg'} alt="Bentley" /><nav aria-label="Main"><a href="#/">Models</a><a href="#/">Configure</a><a href="#/">Ownership</a></nav><button type="button" className="sl-ib" aria-label="Search"><Icon name="search" size={22} /></button><Button kind="primary" size="sm" label="Book a test drive" /></B>
)
const Footer = () => (
  <B className="sl-footer">
    {[['Models', ['Torcal', 'Bentayga', 'Continental GT']], ['Ownership', ['Service', 'Warranty', 'Accessories']], ['Bentley', ['Careers', 'Media', 'Contact']]].map(([h, l]) => <div key={h}><h5>{h}</h5><ul>{l.map(x => <li key={x}><a href="#/">{x}</a></li>)}</ul></div>)}
    <div><h5>Stay in touch</h5><Field label="Email address" /></div>
    <div className="legal"><span>Bentley Motors, Crewe. Concept, not an official product.</span><span>Privacy, Cookies, Terms</span></div>
  </B>
)

/* ---------- Drive Mode Selector, Media ---------- */
function Modes({ mode, setMode }) {
  return <B className="sl-modes" role="group" aria-label="Drive mode">{[['bentley', 'b', 'Bentley'], ['comfort', 'comfort', 'Comfort'], ['sport', 'sport', 'Sport'], ['refresh', 'refresh', 'Refresh']].map(([id, ic, l]) => <B as="button" key={id} type="button" className="sl-mode" aria-pressed={mode === id} onClick={() => setMode(id)} style={mode === id ? undefined : { background: 'none', boxShadow: 'none', backdropFilter: 'none', WebkitBackdropFilter: 'none' }}><Icon name={ic} size={26} />{l}</B>)}</B>
}
function Media() {
  const [p, setP] = useState(true)
  return (
    <B className="sl-media">
      <i className="sl-b sl-media-art" aria-hidden="true" />
      <span className="sl-k">Now Playing</span><span><span className="sl-val" style={{ fontSize: 22, lineHeight: '28px' }}>Clair de Lune</span><span className="sl-s">Debussy</span></span>
      <i className="sl-media-bar" aria-hidden="true" />
      <div className="sl-media-c"><button type="button" className="sl-ib" aria-label="Previous"><Icon name="prev" size={22} /></button><Button kind="primary" icon={p ? 'pause' : 'play'} label={p ? 'Pause' : 'Play'} onClick={() => setP(!p)} /><button type="button" className="sl-ib" aria-label="Next"><Icon name="next" size={22} /></button></div>
    </B>
  )
}

// [id, title, line under the title, render, code, layout]
export const PARTS = [
  ['buttons', 'Buttons', 'Starts an action. Primary holds the most light, secondary less, tertiary none; text for the least emphasis.', Buttons,
    `<Button kind="primary">Action</Button>\n<Button kind="secondary" size="sm">Action</Button>\n<Button kind="tertiary" loading>Action</Button>\n<Button kind="text" disabled>Action</Button>\n<Button kind="primary" icon="arrow-right" label="Next" />\n\n<button class="sl-b sl-btn primary">Action</button>`, 'stack'],
  ['inputs', 'Inputs', 'Takes what people type or choose. Focus fills the field with light and draws the line in the mode colour.', Inputs,
    `<Field label="Label" value={value} onChange={setValue} />\n<Field kind="password" label="Password" />\n<Field kind="select" label="Label" options={options} />\n<Field kind="search" label="Search" />\n<Field label="Label" error="Error message" />`, 'stack'],
  ['switch', 'Switch', 'Turns a setting on or off straight away. On is lit by the drive mode.', Switches, `<Switch label="Speed warning" checked={on} onChange={setOn} />\n\n<button role="switch" aria-checked="true" class="sl-b sl-switch"></button>`],
  ['radio-checkbox', 'Radio and Checkbox', 'A radio picks one option; a checkbox turns one on or off.', Choices, `<RadioGroup label="Climate" value={mode} onChange={setMode}>\n  <Radio value="manual">Manual</Radio>\n  <Radio value="auto">Automatic</Radio>\n</RadioGroup>\n<Checkbox checked={on} onChange={setOn}>Charging points</Checkbox>`],
  ['segmented-control', 'Segmented Control', 'Two to four related options. The selection is a focal block that slides.', Segmented, `<SegmentedControl label="Headlights" value={v} onChange={setV}>\n  <Segment value="off">Off</Segment>\n  <Segment value="on">On</Segment>\n  <Segment value="auto">Auto</Segment>\n</SegmentedControl>`],
  ['tabs', 'Tabs', 'Moves between sections of one page. A line of light slides under the tab.', Tabs, `<Tabs label="Settings" value={tab} onChange={setTab}>\n  <Tab value="driving">Driving</Tab>\n  <Tab value="comfort">Comfort</Tab>\n  <Tab value="lighting">Lighting</Tab>\n</Tabs>`],
  ['slider', 'Slider', 'Sets a level, such as volume or brightness.', Slider, `<Slider label="Volume" icon="volume" value={v} onChange={setV} />`],
  ['cell', 'Cell', 'A row that opens a setting and shows its value. The current row is lit.', Cells, `<Cell label="Ambient lighting" value="Bentley" selected onClick={open} />`],
  ['toggle-card', 'Toggle Card', 'A setting people reach for most, one tap away.', ToggleCards, `<ToggleCard icon="seat-heat" label="Seat heating" value="Level 2" checked={on} onChange={setOn} />`],
  ['card', 'Card', 'A status block. One focal card per screen, the rest quiet.', Cards, `<Card focal label="Charging" value="82%" detail="Ready by 07:30" />\n<Card label="Range" value="412 mi" />`],
  ['accordion', 'Accordion', 'Keeps detail under a heading. The line stays at the bottom; plus folds into minus.', Accordion, `<Accordion title="Charging made easy">Charge at home overnight…</Accordion>`],
  ['toast', 'Toast', 'A short message that goes by itself after four seconds.', Toast, `<Toast icon="check">Cabin ready by 07:30</Toast>`],
  ['alert', 'Alert', 'Asks for a decision. Primary on the right.', Alert, `<Alert title="Tyre pressure" action="Navigate" secondary="Later">\n  Front left is low. Check it at the next stop.\n</Alert>`],
  ['sheet', 'Sheet', 'Detail and controls that rise from the foot of the screen.', Sheet, `<Sheet title="Climate" open={open} onClose={close}>…</Sheet>`],
  ['nav-bar', 'Nav Bar', 'The bar at the top of a screen: back, title, an action.', NavBar, `<NavBar title="Settings" onBack={back} action={<IconButton icon="search" label="Search" />} />`],
  ['tab-bar', 'Tab Bar', 'The tabs at the foot of the app. The current tab is a focal block.', TabBar, `<TabBar value="home" onChange={go} items={tabs} />`],
  ['header', 'Header', 'The site header: logo, main links, search and the main action.', Header, `<Header links={links} action="Book a test drive" />`, 'stack'],
  ['footer', 'Footer', 'Links, sign-up and legal at the foot of every page.', Footer, `<Footer columns={columns} />`, 'stack'],
  ['drive-mode-selector', 'Drive Mode Selector', 'Picks the drive mode. The whole system takes its light from the choice.', Modes, `<DriveModeSelector value={mode} onChange={setMode} />`],
  ['media', 'Media Player', 'What is playing, and the controls.', Media, `<MediaPlayer title="Clair de Lune" artist="Debussy" playing={playing} onToggle={toggle} />`],
]
