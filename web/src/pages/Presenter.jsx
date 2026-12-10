import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slide 1. Opening line', './?slide=1#/deck'],
  ['1:00', 'Slide 2. The gap today', './?slide=2#/deck'],
  ['3:00', 'Slide 3. One system, four materials', './?slide=3#/deck'],
  ['4:15', 'Live: materials, then Controls with Brand and In-Car (G)', '#/foundations/materials'],
  ['5:00', 'Slide 4. In-car home', './?slide=4#/deck'],
  ['6:15', 'Live: in-car demo (S, then M, then L)', './?demo=1#/prototype/in-car'],
  ['7:30', 'Slide 5. App and web', './?slide=5#/deck'],
  ['9:00', 'Slide 6. Three directions', './?slide=6#/deck'],
  ['10:00', 'Live: app demo (1, 2, 3, L, then set a departure)', './?opt=3#/prototype/app'],
  ['11:15', 'Slide 7. Cut, not frosted', './?slide=7#/deck'],
  ['13:00', 'Slide 8. How it ships, and what I would improve', './?slide=8#/deck'],
  ['Q&A', 'Backup: today, side by side', '#/today'],
  ['Q&A', 'Backup: directions and contrast', '#/directions'],
  ['Q&A', 'Backup: glass capture', '#/glass/capture'],
  ['Q&A', 'Backup: glass accessibility', '#/glass/accessibility'],
  ['Q&A', 'Backup: website prototype', '#/prototype/web'],
]
const KEYS = [['Deck', [['→ or Space', 'Next slide'], ['←', 'Previous slide'], ['N', 'Speaker notes']]], ['In-car', [['M', 'Next drive mode'], ['S', 'Mode switch screen'], ['L', 'Light or dark material'], ['G', 'Glass layer on or off'], ['P', 'Presenter view']]], ['App', [['1 2 3', 'Compare the three options'], ['L', 'Light or dark material'], ['G', 'Glass layer on or off']]], ['Design system', [['G', 'Brand or In-Car'], ['L', 'Light or dark'], ['/', 'Search']]]]
export default function Presenter() {
  return (
    <Doc group="Presenter" title="Run of show" lead="Every screen of the talk, in order. Open this before the call and work down the list.">
      <Sec>
        <ol className="runlist">{RUN.map(([t, l, h]) => <li key={l}><span className="t">{t}</span><span>{l}</span><a className="ds-tb" href={h}>Open<Icon name="arrowRight" size={16} /></a></li>)}</ol>
      </Sec>
      <Sec title="Keys">
        <div className="grid wide">{KEYS.map(([g, ks]) => <div key={g} className="panel"><h3>{g}</h3>{ks.map(([k, d]) => <div key={k} className="row"><span className="kbd">{k}</span><span>{d}</span></div>)}</div>)}</div>
      </Sec>
    </Doc>
  )
}
