import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slide 1. One Bentley, every screen', './?slide=1#/deck'],
  ['0:20', 'Slide 2. The ask, and how I worked', './?slide=2#/deck'],
  ['1:30', 'Slide 3. The brand book is light. The car is dark.', './?slide=3#/deck'],
  ['2:50', 'Slide 4. System one: built from the brand book', './?slide=4#/deck'],
  ['3:20', 'Live: system one (Colour, Drive Modes, In-Car Components, Examples)', '#/foundations/colour'],
  ['4:50', 'Slide 5. What system one makes', './?slide=5#/deck'],
  ['6:10', 'Slide 6. System two: Bentley Glass', './?slide=6#/deck'],
  ['6:40', 'Live: system two (drive mode, then dark and light)', './solid.html'],
  ['8:10', 'Slide 7. One car, the same widgets', './?slide=7#/deck'],
  ['9:55', 'Slide 8. Yours, and ready before you are', './?slide=8#/deck'],
  ['11:25', 'Slide 9. One platform, a Bentley seat at the table', './?slide=9#/deck'],
  ['12:55', 'Slide 10. Three directions beyond', './?slide=10#/deck'],
  ['13:55', 'Slide 11. Making it real, and close', './?slide=11#/deck'],
  ['Q&A', 'Appendix A1. The light follows the drive mode', './?slide=12#/deck'],
  ['Q&A', 'Appendix A2. Both styles on the app', './?slide=13#/deck'],
  ['Q&A', 'Appendix A3. Ten themes and six patterns, to reach three', './?slide=14#/deck'],
  ['Q&A', 'Appendix A4. Why not platform glass', './?slide=15#/deck'],
  ['Q&A', 'Appendix A5. System one: parked, driving and edit', './?slide=16#/deck'],
  ['Q&A', 'Appendix A6. The widget library', './?slide=17#/deck'],
  ['Q&A', 'Backup: in-car demo (S, then M, then L)', './?demo=1#/prototype/in-car'],
  ['Q&A', 'Backup: app demo (1, 2, 3, then L)', './?opt=3#/prototype/app'],
  ['Q&A', 'Backup: today, side by side', '#/today'],
  ['Q&A', 'Backup: glass capture', '#/glass/capture'],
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
