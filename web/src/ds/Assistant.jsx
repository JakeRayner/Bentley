// Ask Bentley: the assistant's presence, as the Figma set "Assistant / Ask Bentley" (711:1685, Design System page,
// section 754:23190). A glass orb that takes the drive mode's colour, in four states. 280 x 280 with the orb at 204.
// Idle: the orb and a soft glow. Listening: two thin rings (50% and 22%). Thinking: an arc along the bottom and a
// short arc at the top, turning. Speaking: the orb 6% larger with three rings.
// The orb artwork is a placeholder generated with AI (Jake, 14 Dec, "for now"); the Brand Book rules out AI-generated
// imagery, so a rendered orb replaces it before anything ships.
import React, { useState } from 'react'
import './board.css'
import './Controls.css'
import './Assistant.css'
import { Stage, Vars, Var, Groups, Group } from './Controls.kit.jsx'

export const MODES = [['bentley', 'Bentley', '#E6ECF2'], ['comfort', 'Comfort', '#FFB25A'], ['sport', 'Sport', '#4DA3FF'], ['refresh', 'Refresh', '#6FE08A']]
export const STATES = ['Idle', 'Listening', 'Thinking', 'Speaking']

export function AskBentley({ mode = 'bentley', state = 'Idle', size = 280 }) {
  const m = MODES.find(x => x[0] === mode) || MODES[0]
  const s = state.toLowerCase()
  return (
    <div className={'ab ab-' + s} style={{ '--ab-c': m[2], width: size, height: size, '--ab-k': size / 280 }} role="img" aria-label={'Ask Bentley, ' + s + ', ' + m[1] + ' mode'}>
      <span className="ab-glow" aria-hidden="true" />
      {s === 'listening' && <><i className="ab-ring r1" aria-hidden="true" /><i className="ab-ring r2" aria-hidden="true" /></>}
      {s === 'speaking' && <><i className="ab-ring r1" aria-hidden="true" /><i className="ab-ring r2" aria-hidden="true" /><i className="ab-ring r3" aria-hidden="true" /></>}
      {s === 'thinking' && (
        <svg className="ab-arcs" viewBox="0 0 280 280" fill="none" aria-hidden="true">
          <path d="M46.5 218.4A122 122 0 0 0 233.5 218.4" />
          <path d="M108.4 22.2A122 122 0 0 1 171.6 22.2" />
        </svg>
      )}
      <img className="ab-orb" src={'./ds/assistant/orb-' + m[0] + '.webp'} alt="" width="204" height="204" />
    </div>
  )
}

function AskBentleyPart({ shellLight }) {
  return (
    <Stage exp="car" shellLight={false} cls="ctl">
      <Groups>
        {MODES.map(([id, name]) => (
          <Group key={id} title={name}>
            <Vars>{STATES.map(st => <Var key={st} name={st}><AskBentley mode={id} state={st} size={232} /></Var>)}</Vars>
          </Group>
        ))}
      </Groups>
    </Stage>
  )
}
// Example: in use, with the state and the mode to try
function AskBentleyExample() {
  const [mode, setMode] = useState('bentley'), [state, setState] = useState('Listening')
  return (
    <Stage exp="car" shellLight={false} cls="ctl">
      <div className="ab-ex">
        <AskBentley mode={mode} state={state} />
        <p className="ab-ex-t">How can I help?</p>
        <div className="ctl-segs" role="group" aria-label="State">{STATES.map(st => <button key={st} type="button" className="ctl-seg" aria-pressed={state === st} onClick={() => setState(st)}><span>{st}</span></button>)}</div>
        <div className="ctl-segs" role="group" aria-label="Drive mode">{MODES.map(([id, n]) => <button key={id} type="button" className="ctl-seg" aria-pressed={mode === id} onClick={() => setMode(id)}><span>{n}</span></button>)}</div>
      </div>
    </Stage>
  )
}

export const PARTS = [
  { id: 'ask-bentley', title: 'Ask Bentley', Render: AskBentleyPart, Example: AskBentleyExample, code: `<AskBentley mode="bentley" state="Idle" />
<AskBentley mode="comfort" state="Listening" />
<AskBentley mode="sport" state="Thinking" />
<AskBentley mode="refresh" state="Speaking" size={280} />` },
]
export default function Assistant() { return null }
