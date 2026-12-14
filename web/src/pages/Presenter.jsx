import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'

// Hidden route (#/presenter): every screen of the talk, in order. Not in the navigation.
const RUN = [
  ['0:00', 'Slide 1. A design system for the Torcal', './?slide=1#/deck'],
  ['0:20', 'Slide 2. Two tasks', './?slide=2#/deck'],
  ['1:10', 'Slide 3. I started with the Brand Book', './?slide=3#/deck'],
  ['2:10', 'Slide 4. The Brand Book is light. The car is dark.', './?slide=4#/deck'],
  ['3:20', 'Slide 5. Ten themes, six patterns, three kept', './?slide=5#/deck'],
  ['4:10', 'Slide 6. Light, dark and glass', './?slide=6#/deck'],
  ['4:40', 'Live: light and dark (Colour, Drive Modes, In-Car Components)', '#/foundations/colour'],
  ['6:20', 'Slide 7. It works. In the dark, it falls flat.', './?slide=7#/deck'],
  ['7:30', 'Slide 8. Glass, lit from within', './?slide=8#/deck'],
  ['7:50', 'Live: Bentley Glass (drive mode, then dark and light)', './solid.html'],
  ['8:50', 'Slide 9. The same home, car and phone', './?slide=9#/deck'],
  ['10:20', 'Slide 10. Yours to arrange, ready before you are', './?slide=10#/deck'],
  ['11:40', 'Slide 11. Share the platform. Own the feel.', './?slide=11#/deck'],
  ['12:50', 'Slide 12. Three directions from here', './?slide=12#/deck'],
  ['13:40', 'Slide 13. How it ships', './?slide=13#/deck'],
  ['14:40', 'Slide 14. Product and brand should shape each other', './?slide=14#/deck'],
  ['Q&A', 'Appendix A1. The light follows the drive mode', './?slide=15#/deck'],
  ['Q&A', 'Appendix A2. Both styles on the app', './?slide=16#/deck'],
  ['Q&A', 'Appendix A3. Ten themes and six patterns, to reach three', './?slide=17#/deck'],
  ['Q&A', 'Appendix A4. Why not platform glass', './?slide=18#/deck'],
  ['Q&A', 'Appendix A5. System one: parked, driving and edit', './?slide=19#/deck'],
  ['Q&A', 'Appendix A6. The widget library', './?slide=20#/deck'],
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
