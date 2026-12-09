import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
const STAGES = [
  ['Stage one', 'As it is today', 'The production in-car interface, rebuilt as a working design system with six drive modes.', '#/hmi/drive-modes', 'In-car design system'],
  ['Stage two, Task 1', 'Brand design system', 'Built strictly on the public brand book, in light and dark, for app and web.', '#/brand/colour', 'Brand design system'],
  ['Stage three, Task 2', 'Glass: cut, not frosted', 'A future direction that takes its material from hand cut crystal.', '#/glass', 'Glass'],
]
export default function Overview() {
  return (
    <Doc group="Introduction" title="Bentley Design System, concept" lead="One system for the car, the app and the web, shown in three stages.">
      <Sec><div className="grid wide">{STAGES.map(([k, t, d, h, l]) => <a key={t} href={h} className="stagecard"><span className="upper">{k}</span><h2>{t}</h2><p>{d}</p><span className="upper link">{l}</span></a>)}</div></Sec>
      <Sec title="Prototypes"><div className="row"><a className="btn primary" href="#/prototype/in-car">In-car</a><a className="btn secondary" href="#/prototype/app">App</a><a className="btn secondary" href="#/prototype/web">Website</a><a className="btn ghost" href="#/deck">Presentation</a></div></Sec>
      <Sec title="What is real and what is a proposal">
        <div className="scroll"><table><thead><tr><th>Part</th><th>Source</th></tr></thead><tbody>
          <tr><td>Four primary colours, typeface, logo, imagery and tone rules</td><td>Public Bentley brand book</td></tr>
          <tr><td>Drive modes, mode names and the centre display size</td><td>The production car and the brief</td></tr>
          <tr><td>Extended colour ramps, light themes, components and layouts</td><td>Proposal</td></tr>
          <tr><td>Glass</td><td>Proposal, future direction</td></tr>
        </tbody></table></div>
      </Sec>
    </Doc>
  )
}
