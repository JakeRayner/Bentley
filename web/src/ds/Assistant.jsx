// Ask Bentley: the assistant's presence. A crystal orb in three states, from Jake's artwork (Figma, NEW DESIGNS:
// Default 791:118556, Thinking 791:118555, Speaking 791:118554, each 400 x 400 with the orb centred and the same size).
// Voice Waveform (16 Dec, Glass only so far): shown while Ask Bentley listens; from Figma, it breathes slowly.
// Default: the orb. Thinking: two arcs of light round it. Speaking: rings rippling out.
// 15 Dec (Jake's new artwork, as Figma In-Car / Ask Bentley / States): Light uses the white set as drawn;
// Dark and Glass use the black set with the black taken out (its light is its opacity), the same as Screen. The drive mode colours the glow behind it.
import React, { useState } from 'react'
import './board.css'
import './Controls.css'
import './Assistant.css'
import { Stage, Vars, Var, Groups, Group } from './Controls.kit.jsx'

export const MODES = [['bentley', 'Bentley', '#E6ECF2'], ['comfort', 'Comfort', '#FFB25A'], ['sport', 'Sport', '#4DA3FF'], ['refresh', 'Refresh', '#6FE08A']]
export const STATES = ['Default', 'Thinking', 'Speaking']
const FILE = { default: 'default', idle: 'default', listening: 'default', thinking: 'thinking', speaking: 'speaking' }

export function AskBentley({ mode = 'bentley', state = 'Default', size = 280 }) {
  const m = MODES.find(x => x[0] === mode) || MODES[0]
  const s = FILE[state.toLowerCase()] || 'default'
  return (
    <div className={'ab ab-' + s} style={{ '--ab-c': m[2], width: size, height: size }} role="img" aria-label={'Ask Bentley, ' + s + ', ' + m[1] + ' mode'}>
      <span className="ab-glow" aria-hidden="true" />
      <img className="ab-orb ab-orb-l" src={'./ds/assistant/orb-light-' + s + '.webp'} alt="" width="400" height="400" />
      <img className="ab-orb ab-orb-d" src={'./ds/assistant/orb-dark-' + s + '.webp'} alt="" width="400" height="400" />
    </div>
  )
}

function AskBentleyPart() {
  return (
    <Stage exp="car" shellLight={false} cls="ctl">
      <Groups>
        <Group title="States"><Vars>{STATES.map(st => <Var key={st} name={st}><AskBentley state={st} size={280} /></Var>)}</Vars></Group>
        <Group title="Voice Waveform"><div className="ab-wave-wrap"><img className="ab-wave" src="./ds/car-hmi/voice-waveform.svg" width="1424" height="240" alt="" /><p className="ab-note">Glass only. Not drawn for Light yet.</p></div></Group>
        <Group title="Drive Mode Light"><Vars>{MODES.map(([id, name]) => <Var key={id} name={name}><AskBentley mode={id} size={200} /></Var>)}</Vars></Group>
      </Groups>
    </Stage>
  )
}
// Example: in use, with the state and the mode to try
function AskBentleyExample() {
  const [mode, setMode] = useState('bentley'), [state, setState] = useState('Speaking')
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
  { id: 'ask-bentley', title: 'Ask Bentley', Render: AskBentleyPart, Example: AskBentleyExample, code: `<AskBentley state="Default" />
<AskBentley state="Thinking" />
<AskBentley state="Speaking" mode="comfort" size={280} />` },
]
export default function Assistant() { return null }
