import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slide 1. A design system for the Torcal', './?slide=1#/deck'],
  ['0:20', 'Slide 2. The ask: a single design system for the car, the web and mobile', './?slide=2#/deck'],
  ['1:00', 'Slide 3. The Brand Book feeds the design system', './?slide=3#/deck'],
  ['1:50', 'Slide 4. Then I audited the Bentley estate', './?slide=4#/deck'],
  ['2:40', 'Slide 5. Light on the web. Dark in the car.', './?slide=5#/deck'],
  ['3:30', 'Slide 6. Where to draw the alignment', './?slide=6#/deck'],
  ['4:10', 'Slide 7. One design system, three themes', './?slide=7#/deck'],
  ['5:10', 'Slide 8. Everything in one place (then share the design system)', './?slide=8#/deck'],
  ['5:30', 'Live: the design system (foundations, components, motion, imagery, code, Figma)', '#/'],
  ['7:40', 'Slide 9. Fundamentals first, then everything nests', './?slide=9#/deck'],
  ['8:30', 'Slide 10. Ten themes, six patterns, three kept', './?slide=10#/deck'],
  ['9:10', 'Slide 11. Car, app and web, from one system', './?slide=11#/deck'],
  ['10:10', 'Slide 12. Part two: future design direction', './?slide=12#/deck'],
  ['10:25', 'Slide 13. Glass, lit from within', './?slide=13#/deck'],
  ['11:25', 'Slide 14. The same home, car and phone', './?slide=14#/deck'],
  ['12:25', 'Slide 15. Modern vehicle experiences are render driven', './?slide=15#/deck'],
  ['13:05', 'Slide 16. From the design team’s CAD to the screen', './?slide=16#/deck'],
  ['13:55', 'Slide 17. Yours to arrange, ready before you are', './?slide=17#/deck'],
  ['14:45', 'Slide 18. Share the platform. Own the feel.', './?slide=18#/deck'],
  ['15:35', 'Slide 19. Three directions from here', './?slide=19#/deck'],
  ['16:15', 'Slide 20. How it ships', './?slide=20#/deck'],
  ['16:55', 'Slide 21. Product and brand should shape each other', './?slide=21#/deck'],
  ['Q&A', 'Appendix A1. The light follows the drive mode', './?slide=22#/deck'],
  ['Q&A', 'Appendix A2. Both styles on the app', './?slide=23#/deck'],
  ['Q&A', 'Appendix A3. Ten themes and six patterns, to reach three', './?slide=24#/deck'],
  ['Q&A', 'Appendix A4. Why not platform glass', './?slide=25#/deck'],
  ['Q&A', 'Appendix A5. System one: parked, driving and edit', './?slide=26#/deck'],
  ['Q&A', 'Appendix A6. The widget library', './?slide=27#/deck'],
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
