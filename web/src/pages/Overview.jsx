import React from 'react'
import { Icon } from '../icons.jsx'
const STAGES = [
  ['Stage one', 'As it is today', 'The production in-car interface, rebuilt as a working design system with six drive modes.', '#/hmi/drive-modes', 'In-car design system'],
  ['Stage two, Task 1', 'Brand design system', 'Built strictly on the public brand book, in light and dark, for app and web.', '#/brand/colour', 'Brand design system'],
  ['Stage three, Task 2', 'Glass: cut, not frosted', 'A future direction that takes its material from hand cut crystal.', '#/glass', 'Glass'],
]
const PROTO = [['In-car', 'Centre display, 1668 by 1592', '#/prototype/in-car'], ['App', 'Set the car up before getting in', '#/prototype/app'], ['Website', 'Torcal range page', '#/prototype/web'], ['Presentation', 'Eight slides, fifteen minutes', '#/deck']]
export default function Overview() {
  return (
    <>
      <section className="ds-hero">
        <h1>Design System</h1>
        <a className="ds-card" href="#/deck"><span><b>Presentation</b><span>One system for the car, the app and the web, in three stages</span></span><Icon name="arrowRight" size={24} /></a>
      </section>
      <article className="doc home">
        <section className="sec"><h2>Three stages</h2><div className="grid wide">{STAGES.map(([k, t, d, h, l]) => <a key={t} href={h} className="stagecard"><span className="upper">{k}</span><h3>{t}</h3><p>{d}</p><span className="link">{l}<Icon name="arrowRight" size={20} /></span></a>)}</div></section>
        <section className="sec"><h2>Prototypes</h2><div className="grid">{PROTO.map(([t, d, h]) => <a key={t} href={h} className="ds-card flat"><span><b>{t}</b><span>{d}</span></span><Icon name="arrowRight" size={24} /></a>)}</div></section>
        <section className="sec"><h2>What is real and what is a proposal</h2>
          <div className="scroll"><table><thead><tr><th>Part</th><th>Source</th></tr></thead><tbody>
            <tr><td>Four primary colours, typeface, logo, imagery and tone rules</td><td>Public Bentley brand book</td></tr>
            <tr><td>Drive modes, mode names and the centre display size</td><td>The production car and the brief</td></tr>
            <tr><td>Extended colour ramps, light themes, components and layouts</td><td>Proposal</td></tr>
            <tr><td>Glass</td><td>Proposal, future direction</td></tr>
          </tbody></table></div>
        </section>
      </article>
    </>
  )
}
