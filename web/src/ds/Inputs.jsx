// Inputs: the Figma boards "08 Inputs" (Brand light 51:220, Brand dark 313:25694, HMI dark 315:26321,
// HMI light 381:27540) built from live fields at Figma's pixel sizes.
// PARTS is one entry, Inputs: every kind of input on one page, each under a small sub-heading (Text, Password,
// Select, Text Area, Date Of Birth, Search) with its states in a row. Voice search is the in-car kind of Search.
// It has a Brand and an In-Car version (themes: true) and draws only the one asked for by exp.
import React, { useId, useState } from 'react'
import './board.css'
import './Controls.css'
import './Inputs.css'
import { Icon } from '../icons.jsx'
import { XIcon, Stage, Vars, Var, Spec, Groups, Group } from './Controls.kit.jsx'

const isCar = exp => exp === 'car'
// In-Car is dark only, whatever the light and dark switch says.
const St = ({ exp, shellLight, ...rest }) => <Stage cls="inp" exp={exp} shellLight={isCar(exp) ? false : shellLight} {...rest} />

const STATES = [['default', 'Default'], ['active', 'Active'], ['filled', 'Filled'], ['error', 'Error'], ['error-filled', 'Error filled'], ['inactive', 'Inactive']]
const LIMIT = 400
const OPTIONS = ['Option', 'Option 2', 'Option 3']

// Copy exactly as written on the boards. short: the label once the field holds a value, where it differs.
const ROWS = [
  {
    id: 'standard', title: 'Text', kind: 'text',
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
    id: 'dropdown', title: 'Select', kind: 'select',
    brand: { label: 'Label', value: 'Option', error: 'Select an option' },
    car: { label: 'Label', value: 'Option', error: 'Select an option' },
    code: `<Input type="dropdown" label="Label" value={option} onChange={setOption}>
  <Option>Option</Option>
  <Option>Option 2</Option>
</Input>`,
  },
  {
    id: 'long-text', title: 'Text Area', kind: 'area',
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
    id: 'date-of-birth', title: 'Date Of Birth', kind: 'date',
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

// The raw component: placeholder words in place of real copy, by kind of field.
const RAW = {
  text: { label: 'Label', value: 'Text', error: 'Error message' },
  password: { label: 'Label', value: '0123456789', error: 'Error message' },
  select: { label: 'Label', value: 'Option', error: 'Error message' },
  area: { label: 'Label', value: 'Text', error: 'Error message' },
  date: { label: 'Label', value: 'DD / MM / YYYY', error: 'Error message' },
  search: { label: 'Label', value: 'Text', error: 'Error message' },
}
// The example: each field in a short form, Brand and In-Car. field = [kind, label, value, options]
const EX = {
  standard: { brand: { h: 'Your details', fields: [['text', 'First name'], ['text', 'Last name']], action: 'Continue' }, car: { h: 'Navigation', fields: [['text', 'Destination', 'Pyms Lane, Crewe']], action: 'Start route' } },
  password: { brand: { h: 'Sign in', fields: [['text', 'Email address'], ['password', 'Password']], action: 'Sign in' }, car: { h: 'Wi-Fi', fields: [['password', 'Password']], action: 'Connect' } },
  dropdown: { brand: { h: 'Book a test drive', fields: [['select', 'Model', '', ['Torcal', 'Bentayga', 'Continental GT', 'Flying Spur']]], action: 'Continue' }, car: { h: 'Units', fields: [['select', 'Distance', 'Miles', ['Miles', 'Kilometres']]] } },
  'long-text': { brand: { h: 'Tell us about your visit', fields: [['area', 'Message']], action: 'Send' }, car: { h: 'Send a message', fields: [['area', 'Message']], action: 'Send' } },
  'date-of-birth': { brand: { h: 'Your details', fields: [['date', 'Date of birth']], action: 'Continue' }, car: { h: 'Driver profile', fields: [['date', 'Date of birth']], action: 'Save' } },
  search: { brand: { h: 'Find a retailer', fields: [['search', 'Search by town, postcode or city']] }, car: { h: 'Navigation', fields: [['search', 'Search by town or postcode']] } },
}

// The helper reads "400 characters left" in every state, as on the board, and counts for real once the field is edited.
// One field in one state. Default, Filled and Inactive are the control at rest; Active is the focused look,
// held still; Error shows its message. Every one is a real control: type in it, focus it, tab through it.
function Field({ row, state, car, data }) {
  const id = useId()
  const d = data || row[car ? 'car' : 'brand']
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
            {(d.options || OPTIONS).map(o => <option key={o}>{o}</option>)}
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

// Every kind of input, one group each: its states in a row, each named above the field (the field grows a message underneath).
// Voice search is a kind of search, in-car only, so it sits in the Search group.
function Kinds({ exp, shellLight, raw }) {
  const car = isCar(exp)
  return (
    <St exp={exp} shellLight={shellLight}>
      <Groups>
        {ROWS.map(row => (
          <Group key={row.id} title={row.title}>
            <div className="inp-set">
              <Vars role="group" aria-label={row.title + ', by state'}>
                {STATES.map(([k, n]) => (
                  <Var key={k} top name={n}><Field key={(car ? 'c' : 'b') + (raw ? 'r' : 'e') + k} row={row} state={k} car={car} data={raw ? RAW[row.kind] : undefined} /></Var>
                ))}
              </Vars>
              {row.kind === 'search' && car && <Vars><Var top name="Voice"><Voice /></Var></Vars>}
            </div>
          </Group>
        ))}
      </Groups>
    </St>
  )
}

// Code for the two views. Component: the field with placeholder words. Example: the form on the page.
const TYPE = { password: 'password', select: 'dropdown', area: 'long-text', date: 'date-of-birth', search: 'search' }
const tag = (kind, label, extra = '') => `<Input${TYPE[kind] ? ` type="${TYPE[kind]}"` : ''} label="${label}"${extra}`
const rawCode = row => [
  tag(row.kind, 'Label', ' value={value} onChange={setValue}') + (row.kind === 'select' ? '>\n  <Option>Option</Option>\n  <Option>Option 2</Option>\n</Input>' : ' />'),
  tag(row.kind, 'Label', ' error="Error message"') + (row.kind === 'select' ? '>\n  <Option>Option</Option>\n</Input>' : ' />'),
  tag(row.kind, 'Label', ' inactive') + (row.kind === 'select' ? '>\n  <Option>Option</Option>\n</Input>' : ' />'),
].join('\n')
const exCode = row => {
  const ex = EX[row.id].brand
  const lines = ex.fields.map(([kind, label, , options]) => tag(kind, label, ' value={value} onChange={setValue}') + (options ? '>\n' + options.map(o => `  <Option>${o}</Option>`).join('\n') + '\n</Input>' : ' />'))
  if (ex.action) lines.push(`<Button hierarchy="primary" fullWidth>${ex.action}</Button>`)
  return lines.join('\n')
}

// The examples: each kind of field in a short form, a heading, the field or fields, and the action that sends it.
function Forms({ exp, shellLight }) {
  const car = isCar(exp)
  return (
    <St exp={exp} shellLight={shellLight}>
      <Groups className="inp-forms">
        {ROWS.map(row => {
          const ex = EX[row.id][car ? 'car' : 'brand']
          return (
            <Group key={row.id} title={row.title}>
              <div className="inp-ex">
                <h3 className="inp-ex-h">{ex.h}</h3>
                {ex.fields.map(([kind, label, value, options]) => (
                  <Field key={(car ? 'c' : 'b') + label} row={{ kind }} state={value ? 'filled' : 'default'} car={car} data={{ label, value: value || '', error: '', options }} />
                ))}
                {ex.action && (
                  <div className={'ctl-stage ' + (car ? 'ctl-car' : 'ctl-brand')} data-theme={car || !shellLight ? 'bentley' : 'daylight'}>
                    <button type="button" className="ctl-btn primary lg full"><span>{ex.action}</span></button>
                  </div>
                )}
              </div>
            </Group>
          )
        })}
      </Groups>
    </St>
  )
}

const VOICE_CODE = `<Input
  type="voice-search"
  placeholder="Search"
  value={query}
  onChange={setQuery}
  onVoice={startListening}
/>`

export const PARTS = [
  {
    id: 'input', title: 'Inputs', themes: true, raw: true, Render: Kinds, Example: Forms,
    code: [...ROWS.map(rawCode), VOICE_CODE].join('\n\n'),
    exCode: ROWS.map(exCode).join('\n\n'),
  },
]

export default function Inputs({ exp, shellLight }) {
  return (
    <article className="bd inp-page">
      <header><h1>Inputs</h1></header>
      <section className="bd-sec" aria-label="Inputs">
        <div className="bd-specs">
          {PARTS.map(p => (
            <Spec key={p.id} title={p.title} wide><p.Render exp={exp} shellLight={shellLight} /></Spec>
          ))}
        </div>
      </section>
    </article>
  )
}
