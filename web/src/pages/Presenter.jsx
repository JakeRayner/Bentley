import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slides 1 to 3. Opening', './?slide=1#/deck'],
  ['0:45', 'Slides 4 and 5. The ask, and how I approached it', './?slide=4#/deck'],
  ['1:45', 'Slide 6. The gap today', './?slide=6#/deck'],
  ['2:45', 'Slides 7 to 10. One system, three themes', './?slide=7#/deck'],
  ['4:00', 'Slides 11 to 13. The design system, live', './?slide=11#/deck'],
  ['4:45', 'Live: the design system (three themes, one component, copy the code, Figma assets panel)', '#/'],
  ['5:45', 'Slides 14 to 16. Task one: the screens', './?slide=14#/deck'],
  ['6:30', 'Live: the in-car prototype, drive modes, then the app and the web', './?demo=1#/prototype/in-car'],
  ['7:30', 'Slide 17. Same feature, car and app', './?slide=17#/deck'],
  ['8:15', 'Slides 18 to 20. Widgets, the group, and renders', './?slide=18#/deck'],
  ['9:15', 'Slides 21 and 22. A new standard', './?slide=21#/deck'],
  ['10:00', 'Slides 23 and 24. Exploring', './?slide=23#/deck'],
  ['11:15', 'Slide 25. Authentic surfaces', './?slide=25#/deck'],
  ['12:30', 'Slides 26 and 27. The new direction, live', './?slide=26#/deck'],
  ['13:00', 'Live: car home, change mode, then the app on iOS and Android', '#/prototype/app'],
  ['13:45', 'Slides 28 and 29. Making it real', './?slide=28#/deck'],
  ['14:45', 'Slide 30. Close', './?slide=30#/deck'],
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
