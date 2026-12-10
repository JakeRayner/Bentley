// Inputs: the Figma boards "08 Inputs" (Brand light 51:220, Brand dark 313:25694, HMI dark 315:26321,
// HMI light 381:27540) built as one matrix of live fields: type down the side, state across the top.
// PARTS is the whole matrix ("Input"), then each row on its own. The page is the title plus the matrix.
import React, { useId, useState } from 'react'
import './board.css'
import './Inputs.css'
import { Icon } from '../icons.jsx'
import { XIcon, Stage } from './Controls.kit.jsx'

const isCar = exp => exp === 'car'
const St = props => <Stage cls="inp" {...props} />

const STATES = [['default', 'Default'], ['active', 'Active'], ['filled', 'Filled'], ['error', 'Error'], ['error-filled', 'Error filled'], ['inactive', 'Inactive']]
const LIMIT = 400
const OPTIONS = ['Option', 'Option 2', 'Option 3']

// Copy exactly as written on the boards. short: the label once the field holds a value, where it differs.
const ROWS = [
  {
    id: 'standard', title: 'Standard', kind: 'text',
    brand: { label: 'Label', value: 'Text', error: 'This field is required' },
    car: { label: 'Destination', value: 'Pyms Lane, Crewe', error: 'Enter a destination' },
    code: `<Input label="Label" value={value} onChange={setValue} />
<Input label="Label" error="This field is required" />
<Input label="Label" value="Text" inactive />`,
  },
  {
    id: 'password', title: 'Password', kind: 'password',
    brand: { label: 'Password', value: '0123456789', error: 'Enter your password' },
    car: { label: 'Password', value: '01234567', error: 'Enter your password' },
    code: `<Input type="password" label="Password" value={password} onChange={setPassword} />
<Input type="password" label="Password" error="Enter your password" />`,
  },
  {
    id: 'dropdown', title: 'Dropdown', kind: 'select',
    brand: { label: 'Label', value: 'Option', error: 'Select an option' },
    car: { label: 'Label', value: 'Option', error: 'Select an option' },
    code: `<Input type="dropdown" label="Label" value={option} onChange={setOption}>
  <Option>Option</Option>
  <Option>Option 2</Option>
</Input>`,
  },
  {
    id: 'long-text', title: 'Long Text', kind: 'area',
    brand: { label: 'Message', value: 'Write a few lines about your visit, so the team can prepare.', error: 'Enter a message' },
    car: { label: 'Message', value: 'Write a few lines about your visit.', error: 'Enter a message' },
    code: `<Input
  type="long-text"
  label="Message"
  maxLength={400}
  value={message}
  onChange={setMessage}
/>`,
  },
  {
    id: 'date-of-birth', title: 'Date of Birth', kind: 'date',
    brand: { label: 'Date of birth', value: '01 / 12 / 1990', error: 'Enter a valid date of birth' },
    car: { label: 'Date of birth', value: '01 / 12 / 1990', error: 'Enter a valid date' },
    code: `<Input type="date-of-birth" label="Date of birth" value={date} onChange={setDate} />
<Input type="date-of-birth" label="Date of birth" error="Enter a valid date of birth" />`,
  },
  {
    id: 'search', title: 'Search', kind: 'search',
    brand: { label: 'Search by town, postcode or city', value: 'Crewe', error: 'Enter a valid town, postcode or address' },
    car: { label: 'Search by town or postcode', short: 'Search', value: 'Crewe', error: 'Enter a town or postcode' },
    code: `<Input type="search" label="Search by town, postcode or city" value={query} onChange={setQuery} />
<Input type="search" label="Search by town, postcode or city" error="Enter a valid town, postcode or address" />`,
  },
]

const TRAIL = { select: 'chevronDown', date: 'calendar' }

// The helper reads "400 characters left" in every state, as on the board, and counts for real once the field is edited.
// One field in one state. Default, Filled and Inactive are the control at rest; Active is the focused look,
// held still; Error shows its message. Every one is a real control: type in it, focus it, tab through it.
function Field({ row, state, car }) {
  const id = useId()
  const d = row[car ? 'car' : 'brand']
  const holds = state === 'active' || state === 'filled' || state === 'error-filled' || state === 'inactive'
  const [val, setVal] = useState(holds ? d.value : '')
  const [show, setShow] = useState(false)
  const [edited, setEdited] = useState(false)
  const error = state === 'error' || state === 'error-filled'
  const off = state === 'inactive'
  const kind = row.kind
  const common = {
    id, className: 'inp-ctl', value: val, disabled: off, onChange: e => { setVal(e.target.value); setEdited(true) },
    'aria-invalid': error || undefined, 'aria-describedby': error ? id + 'e' : kind === 'area' ? id + 'h' : undefined,
  }
  const typed = { autoComplete: 'off', spellCheck: false }
  const secret = kind === 'password' && !show
  const trail = kind === 'search' ? (car ? 'search' : 'pin') : TRAIL[kind]
  return (
    <div className={'inp-wrap inp-' + kind}>
      <div className={'inp-field' + (state === 'active' ? ' is-active' : '') + (error ? ' is-error' : '') + (off ? ' is-off' : '')} data-empty={val === ''}>
        {kind === 'area' && <textarea {...common} {...typed} maxLength={LIMIT} />}
        {kind === 'select' && (
          <select {...common}>
            <option value="" disabled hidden />
            {OPTIONS.map(o => <option key={o}>{o}</option>)}
          </select>
        )}
        {kind === 'text' && <input type="text" {...common} {...typed} />}
        {kind === 'password' && <input type={show ? 'text' : 'password'} {...common} spellCheck={false} autoComplete="new-password" />}
        {kind === 'date' && <input type="text" inputMode="numeric" {...common} {...typed} />}
        {kind === 'search' && <input type="search" {...common} {...typed} />}
        <label htmlFor={id} className="inp-label">
          {d.short ? <><span className="inp-l-long">{d.label}</span><span className="inp-l-short">{d.short}</span></> : d.label}
        </label>
        {state === 'active' && !car && (
          <span className="inp-ghost" aria-hidden="true"><span className={secret ? 'inp-dots' : undefined}>{val}</span><i /></span>
        )}
        {kind === 'password' && (
          <button type="button" className="inp-eye" aria-label={show ? 'Hide password' : 'Show password'} aria-pressed={show} disabled={off} onClick={() => setShow(!show)}>
            <XIcon name={show ? 'eye' : 'eyeOff'} size={car ? 28 : 24} />
          </button>
        )}
        {trail && <span className="inp-trail"><XIcon name={trail} size={car ? 28 : 24} /></span>}
      </div>
      {error && <p id={id + 'e'} className="inp-msg">{d.error}</p>}
      {kind === 'area' && !error && <p id={id + 'h'} className="inp-help">{edited ? LIMIT - val.length : LIMIT} characters left</p>}
    </div>
  )
}

// Voice search, in-car only: frosted glass, a search field and a microphone.
function Voice() {
  const [q, setQ] = useState('')
  return (
    <div className="inp-voice" role="search">
      <Icon name="search" size={32} />
      <input type="search" aria-label="Search" placeholder="Search" autoComplete="off" spellCheck={false} value={q} onChange={e => setQ(e.target.value)} />
      <button type="button" aria-label="Search by voice"><Icon name="mic" size={36} /></button>
    </div>
  )
}
const VOICE_LABEL = 'Voice search, HMI only'

// The matrix: one row per input type, one column per state. rows picks which types to show.
function Matrix({ exp, shellLight, rows = ROWS, voice }) {
  const car = isCar(exp)
  return (
    <St exp={exp} shellLight={shellLight}>
      <div className="inp-mx" role="table" aria-label="Input field, by type and state">
        <div className="inp-r" role="row">
          <span className="inp-rh" role="columnheader"><span className="inp-sr">Type</span></span>
          {STATES.map(([k, n]) => <span key={k} className="inp-ch" role="columnheader">{n}</span>)}
        </div>
        {rows.map(row => (
          <div key={row.id} className="inp-r" role="row">
            <span className="inp-rh" role="rowheader">{row.title}</span>
            {STATES.map(([k]) => <div key={(car ? 'c' : 'b') + k} className="inp-c" role="cell"><Field row={row} state={k} car={car} /></div>)}
          </div>
        ))}
      </div>
      {voice && car && (
        <div className="inp-vrow">
          <span className="inp-rh">{VOICE_LABEL}</span>
          <Voice />
        </div>
      )}
    </St>
  )
}

// Voice search has no Brand version, so on its own it always shows the in-car field.
function VoiceSearch({ shellLight }) {
  return (
    <St exp="car" shellLight={shellLight}>
      <div className="inp-vrow inp-vrow-solo">
        <span className="inp-rh">{VOICE_LABEL}</span>
        <Voice />
      </div>
    </St>
  )
}

export const PARTS = [
  {
    id: 'input', title: 'Input', Render: props => <Matrix {...props} voice />,
    code: `<Input label="Label" value={value} onChange={setValue} />
<Input type="password" label="Password" value={password} onChange={setPassword} />
<Input type="long-text" label="Message" maxLength={400} />
<Input label="Label" error="This field is required" />
<Input label="Label" value="Text" inactive />`,
  },
  ...ROWS.map(row => ({ id: row.id, title: row.title, onBoard: false, Render: props => <Matrix {...props} rows={[row]} />, code: row.code })),
  {
    id: 'voice-search', title: 'Voice Search', onBoard: false, Render: VoiceSearch,
    code: `<VoiceSearch
  placeholder="Search"
  value={query}
  onChange={setQuery}
  onVoice={startListening}
/>`,
  },
]

export default function Inputs({ exp, shellLight }) {
  return (
    <article className="bd inp-page">
      <header><h1>Inputs</h1></header>
      <section className="bd-sec" aria-label="Input field">
        {PARTS.filter(p => p.onBoard !== false).map(p => <p.Render key={p.id} exp={exp} shellLight={shellLight} />)}
      </section>
    </article>
  )
}
