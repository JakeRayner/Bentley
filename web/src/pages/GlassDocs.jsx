import React from 'react'
import tokens from '../../../tokens/tokens.json'
import { Doc, Sec, Rules } from '../docs/DocKit.jsx'
import CutGlass, { useGlass } from '../glass/CutGlass.jsx'
import { ratio, composite, GLARE, DIRS, checks } from '../directions.js'

const ROLES = [
  ['facet', 'Facet photograph', 'The cut pattern, straight on, on black. It fills the frame round the text plate.'],
  ['edge', 'Edge highlight map', 'A bevelled rim catching the light. It draws the bright cut line round every surface.'],
  ['caustic', 'Refraction map', 'Light thrown through the crystal onto a dark surface. It is laid over the facets, so black disappears and light stays.'],
]
export function GlassCapture() {
  const { images } = useGlass()
  const n = Object.keys(images).length
  return (
    <Doc group="Glass expression" title="Glass capture" lead="The material is photographed, not generated. Real cut crystal, one hard light, and three images taken from the shoot.">
      <Sec title="The process">
        <ol className="steps">
          <li><b>Shoot</b><span>Cut crystal on black card in a dark room, with one hard light. Move the light, not the glass.</span></li>
          <li><b>Extract</b><span>From the frames, take a facet image, a highlight map of the brightest cut lines and a refraction map of the light thrown through.</span></li>
          <li><b>Apply</b><span>Facets fill the frame, the highlight map draws the edge, the refraction map sits on top. Text stays on a solid plate.</span></li>
          <li><b>Tune</b><span>The car keeps large facets for a large, dark screen. The app gets finer facets and less refraction, so it holds outdoors.</span></li>
        </ol>
      </Sec>
      <Sec title="The three images">
        <div className="slotgrid">{ROLES.map(([role, name, what]) => (
          <figure key={role}><div className="ph" style={images[role] ? { backgroundImage: `url(${images[role]})` } : undefined}>{!images[role] && <span>Placeholder<br />{role}.jpg goes here</span>}</div>
            <figcaption><b style={{ fontWeight: 600 }}>{name}</b><br />{what}</figcaption></figure>
        ))}</div>
        <p role="status">{n === 0 ? 'No photographs yet: every Glass surface is using the drawn stand-in.' : `${n} of 3 photographs are in use across the site and both prototypes.`}</p>
      </Sec>
      <Sec title="Same source, two tunings">
        <div className="duo" data-theme="bentley">
          <div className="duo-c"><div className="duo-stage" data-theme="bentley" style={{ background: '#040404' }}><CutGlass edge={18} seed={4} cols={8} rows={5}><div style={{ padding: 22, display: 'grid', gap: 6 }}><span className="upper">Car</span><span style={{ fontSize: 34 }}>312 mi</span></div></CutGlass></div><div className="duo-cap"><span><b>Car</b><span>Large facets, strong refraction, a dark cabin.</span></span></div></div>
          <div className="duo-c"><div className="duo-stage" data-theme="bentley" style={{ background: '#040404' }}><CutGlass edge={8} seed={4} cols={26} rows={14} className="cg-fine"><div style={{ padding: 22, display: 'grid', gap: 6 }}><span className="upper">App</span><span style={{ fontSize: 34 }}>312 mi</span></div></CutGlass></div><div className="duo-cap"><span><b>App</b><span>Finer facets, less refraction, contrast that holds in daylight.</span></span></div></div>
        </div>
      </Sec>
      <Sec title="Swapping in the photographs">
        <Rules items={['Name the files facet.jpg, edge.jpg and caustic.jpg (png and webp also work).', 'Drop them into web/public/assets/glass-capture. That is the only step: the site picks them up when it is built or reloaded.', 'Remove a file to go back to the drawn stand-in for that layer.']} />
        <p className="cap">Photographs only. No generated or AI-edited imagery. Edit for exposure and crop only.</p>
      </Sec>
    </Doc>
  )
}

const PAIRS = [['text/primary', 'Plate', t => t['surface/raised'].value], ['text/secondary', 'Plate', t => t['surface/raised'].value], ['text/primary', 'Glass, top of the surface', t => composite(t['glass/tint-top'].value, t['surface/canvas'].value)], ['text/secondary', 'Glass, top of the surface', t => composite(t['glass/tint-top'].value, t['surface/canvas'].value)], ['text/primary', 'Glass, bottom of the surface', t => composite(t['glass/tint-bottom'].value, t['surface/canvas'].value)], ['text/secondary', 'Glass, bottom of the surface', t => composite(t['glass/tint-bottom'].value, t['surface/canvas'].value)], ['text/on-action', 'Action', t => t['action/primary'].value]]
const Cell = ({ v }) => <td style={v < 4.5 ? { background: 'var(--status-error)', color: '#fff', fontWeight: 400 } : undefined}>{v.toFixed(1)} {v < 4.5 ? 'fail' : 'pass'}</td>
export function GlassA11y() {
  const themes = [...tokens.modes.dark, ...tokens.modes.light]
  let fails = 0, total = 0
  const rows = PAIRS.map(([f, on, bg]) => ({ f, on, cells: themes.map(t => { const T = tokens.theme[t]; const r = ratio(T[f].value.slice(0, 7), bg(T)); total++; if (r < 4.5) fails++; return r }) }))
  return (
    <Doc group="Glass expression" title="Glass accessibility" lead="Every pairing of text on glass, calculated live from the token file. Nothing here is typed in by hand.">
      <Sec title="In-car, all ten themes">
        <p style={{ fontWeight: 400 }}>{fails === 0 ? `All ${total} pairings pass WCAG AA.` : `${fails} of ${total} pairings fall below 4.5 to 1 and are marked.`}</p>
        <div className="scroll"><table><thead><tr><th>Text</th><th>On</th>{themes.map(t => <th key={t}>{t}</th>)}</tr></thead>
          <tbody>{rows.map(r => <tr key={r.f + r.on}><td>{r.f}</td><td>{r.on}</td>{r.cells.map((c, i) => <Cell key={i} v={c} />)}</tr>)}</tbody></table></div>
        <p className="cap">Glass tints are translucent, so each is flattened onto the canvas of its theme before the ratio is taken.</p>
      </Sec>
      <Sec title="App, three directions, indoors and outdoors">
        <div className="scroll"><table><thead><tr><th>Direction</th><th>Text</th><th>Dark, indoors</th><th>Dark, outdoors</th><th>Light, indoors</th><th>Light, outdoors</th></tr></thead>
          <tbody>{DIRS.flatMap(d => { const a = checks(d.id, false), b = checks(d.id, true); return a.map((c, i) => <tr key={d.id + c.what}><td>{i === 0 ? `${d.id}. ${d.name}` : ''}</td><td>{c.what}</td><Cell v={c.indoors} /><Cell v={c.outdoors} /><Cell v={b[i].indoors} /><Cell v={b[i].outdoors} /></tr>) })}</tbody></table></div>
        <p className="cap">Worst case for each direction: the brightest or darkest surface a line of text can land on. Outdoors adds reflected daylight equal to {GLARE * 100}% of screen white to both colours, about a phone in open shade. Calculated, not measured on a device.</p>
      </Sec>
      <Sec title="Rules">
        <Rules items={['Text never sits on the cut. It sits on a solid plate, so contrast does not depend on what is behind.', 'Light mode outdoors is the hardest case, so it sets the plate colour: white plate, black text.', 'With reduced transparency on, Glass becomes a solid surface with a hairline.', 'With reduced motion on, the light does not move.']} />
      </Sec>
    </Doc>
  )
}
