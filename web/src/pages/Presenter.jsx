import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'
import { SCRIPT, SECTIONS } from '../deck-script.js'

// Hidden route (#/presenter): every slide of the talk, in order, with its start time, and the three demos. Not in the navigation.
// Built from ../deck-script.js, so it always matches the deck (48 slides, 15:00).
const secs = t => { const [m, s] = t.split(':').map(Number); return m * 60 + s }
const mmss = n => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`
const DEMOS = {
  13: [['Demo 1. The design system site: foundations, one component in light, dark and glass, copy the code', '#/'], ['Demo 2. Figma: the design system page, drag a component in from the assets panel. 90 seconds max for both, then back to the deck', 'https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=735-112575']],
  22: [['Demo 3. The car and app prototypes side by side: change the drive mode (M), send a destination or a song. If not to hand, the slide plays the animation', './?demo=1#/prototype/in-car']],
}
const RUN = []
let at = 0
SCRIPT.forEach((s, k) => {
  const n = k + 1
  RUN.push([mmss(at), `Slide ${n}. ${s.title} (${s.time})${k === 0 || SCRIPT[k - 1].section !== s.section ? ', ' + SECTIONS[s.section] : ''}`, `./?slide=${n}#/deck`])
  ;(DEMOS[n] || []).forEach(([l, h]) => RUN.push([mmss(at), l, h]))
  at += secs(s.time)
})
RUN.push([mmss(at), 'End of the talk', `./?slide=${SCRIPT.length}#/deck`])
;['The light follows the drive mode', 'Both styles, light and dark, on the app', 'Ten themes and six patterns, to reach three', 'Why not platform glass', 'System one: parked, driving and edit', 'The widget library'].forEach((t, k) => RUN.push(['Q&A', `Appendix A${k + 1}. ${t}`, `./?slide=${SCRIPT.length + 1 + k}#/deck`]))
RUN.push(['Q&A', 'Backup: in-car demo (S, then M, then L)', './?demo=1#/prototype/in-car'], ['Q&A', 'Backup: app demo (1, 2, 3, then L)', './?opt=3#/prototype/app'], ['Q&A', 'Backup: today, side by side', '#/today'], ['Q&A', 'Backup: glass capture', '#/glass/capture'], ['Q&A', 'Backup: website prototype', '#/prototype/web'])
const KEYS = [['Deck', [['→ or Space', 'Next slide, or play the slide’s animation first'], ['←', 'Previous slide'], ['N', 'Speaker notes']]], ['In-car', [['M', 'Next drive mode'], ['S', 'Mode switch screen'], ['L', 'Light or dark material'], ['G', 'Glass layer on or off'], ['P', 'Presenter view']]], ['App', [['1 2 3', 'Compare the three options'], ['L', 'Light or dark material'], ['G', 'Glass layer on or off']]], ['Design system', [['G', 'Brand or In-Car'], ['L', 'Light or dark'], ['/', 'Search']]]]
export default function Presenter() {
  return (
    <Doc group="Presenter" title="Run of show" lead="Every slide of the talk, in order, with its start time and the three demos. Open this before the call and work down the list.">
      <Sec>
        <ol className="runlist">{RUN.map(([t, l, h]) => <li key={l}><span className="t">{t}</span><span>{l}</span><a className="ds-tb" href={h}>Open<Icon name="arrowRight" size={16} /></a></li>)}</ol>
      </Sec>
      <Sec title="Keys">
        <div className="grid wide">{KEYS.map(([g, ks]) => <div key={g} className="panel"><h3>{g}</h3>{ks.map(([k, d]) => <div key={k} className="row"><span className="kbd">{k}</span><span>{d}</span></div>)}</div>)}</div>
      </Sec>
    </Doc>
  )
}
