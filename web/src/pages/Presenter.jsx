import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slide 1. Closing the gap, the opening line', './?slide=1#/deck'],
  ['0:30', 'Slide 2. The ask, and how I approached it', './?slide=2#/deck'],
  ['2:00', 'Slide 3. Two visual languages', './?slide=3#/deck'],
  ['3:30', 'Slide 4. One system, four materials', './?slide=4#/deck'],
  ['4:45', 'Live: design system (sun and moon, then Brand and In-Car)', '#/foundations/materials'],
  ['5:30', 'Slide 5. Task 1: car, app and web', './?slide=5#/deck'],
  ['7:15', 'Live: in-car demo (S, then M, then L)', './?demo=1#/prototype/in-car'],
  ['8:30', 'Slide 6. Where it goes next: Cut Light', './?slide=6#/deck'],
  ['9:15', 'Live: Cut Light Patterns (Together, drive mode, light and dark)', '#/foundations/cut-light'],
  ['11:00', 'Slide 7. Cut, not frosted', './?slide=7#/deck'],
  ['12:30', 'Slide 8. How it ships, and what I would improve', './?slide=8#/deck'],
  ['Q&A', 'Appendix A1. The light follows the drive mode', './?slide=9#/deck'],
  ['Q&A', 'Appendix A2. Both styles on the app', './?slide=10#/deck'],
  ['Q&A', 'Appendix A3. Ten themes and six patterns, to reach three', './?slide=11#/deck'],
  ['Q&A', 'Appendix A4. Why not platform glass', './?slide=12#/deck'],
  ['Q&A', 'Backup: app demo (1, 2, 3, then L)', './?opt=3#/prototype/app'],
  ['Q&A', 'Backup: today, side by side', '#/today'],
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
