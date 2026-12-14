import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slide 1. A design system for the Torcal', './?slide=1#/deck'],
  ['0:30', 'Slide 2. The ask, and how I approached it', './?slide=2#/deck'],
  ['1:45', 'Slide 3. The gap today: light on the web, dark in the car', './?slide=3#/deck'],
  ['3:00', 'Slide 4. One design system, three themes', './?slide=4#/deck'],
  ['4:30', 'Slide 5. Everything in one place (then share the design system)', './?slide=5#/deck'],
  ['5:00', 'Live: the design system (three themes, one component, copy the code, Figma)', '#/'],
  ['6:15', 'Slide 6. Task one: car, app and web, from one system', './?slide=6#/deck'],
  ['6:45', 'Live: the in-car prototype, drive modes', './?demo=1#/prototype/in-car'],
  ['8:15', 'Slide 7. Customise the content, not the brand', './?slide=7#/deck'],
  ['9:00', 'Slide 8. Part two: future design direction', './?slide=8#/deck'],
  ['10:00', 'Slide 9. Glass, and the knurled effect', './?slide=9#/deck'],
  ['10:45', 'Slide 10. Renders: the interaction is based on the car', './?slide=10#/deck'],
  ['11:45', 'Slide 11. Task two: three options, one pick', './?slide=11#/deck'],
  ['12:30', 'Live: the app prototype', '#/prototype/app'],
  ['13:30', 'Slide 12. Making it real', './?slide=12#/deck'],
  ['14:30', 'Slide 13. Product and brand should shape each other', './?slide=13#/deck'],
  ['Q&A', 'Appendix A1. The light follows the drive mode', './?slide=14#/deck'],
  ['Q&A', 'Appendix A2. Both styles on the app', './?slide=15#/deck'],
  ['Q&A', 'Appendix A3. Ten themes and six patterns, to reach three', './?slide=16#/deck'],
  ['Q&A', 'Appendix A4. Why not platform glass', './?slide=17#/deck'],
  ['Q&A', 'Appendix A5. System one: parked, driving and edit', './?slide=18#/deck'],
  ['Q&A', 'Appendix A6. The widget library', './?slide=19#/deck'],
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
