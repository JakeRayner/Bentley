import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slides 1 to 3. Bentley Design System', './?slide=1#/deck'],
  ['0:30', 'Slides 4 and 5. The ask, and how I approached it', './?slide=4#/deck'],
  ['1:45', 'Slides 6 and 7. The gap today', './?slide=6#/deck'],
  ['3:00', 'Slides 8 to 10. One design system, three themes', './?slide=8#/deck'],
  ['4:30', 'Slides 11 to 13. The design system: everything in one place', './?slide=11#/deck'],
  ['5:30', 'Live: the design system (three themes, one component, copy the code, Figma)', '#/'],
  ['6:15', 'Slides 14 to 16. Task one: the screens', './?slide=14#/deck'],
  ['7:15', 'Live: the in-car prototype, drive modes, then the app and the web', './?demo=1#/prototype/in-car'],
  ['8:15', 'Slides 17 and 18. Customise the content, not the brand', './?slide=17#/deck'],
  ['9:00', 'Slides 19 to 21. Part two: future design direction', './?slide=19#/deck'],
  ['10:00', 'Slides 22 and 23. Glass, and the knurled effect', './?slide=22#/deck'],
  ['10:45', 'Slides 24 and 25. Renders', './?slide=24#/deck'],
  ['11:45', 'Slides 26 and 27. Task two: three options, one pick', './?slide=26#/deck'],
  ['12:45', 'Live: the app prototype', '#/prototype/app'],
  ['13:30', 'Slides 28 and 29. Making it real', './?slide=28#/deck'],
  ['14:30', 'Slide 30. Product and brand should shape each other', './?slide=30#/deck'],
  ['Q&A', 'Appendix A1. The light follows the drive mode', './?slide=31#/deck'],
  ['Q&A', 'Appendix A2. Both styles on the app', './?slide=32#/deck'],
  ['Q&A', 'Appendix A3. Ten themes and six patterns, to reach three', './?slide=33#/deck'],
  ['Q&A', 'Appendix A4. Why not platform glass', './?slide=34#/deck'],
  ['Q&A', 'Appendix A5. System one: parked, driving and edit', './?slide=35#/deck'],
  ['Q&A', 'Appendix A6. The widget library', './?slide=36#/deck'],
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
