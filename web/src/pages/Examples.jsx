import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'
const SETS = [
  ['In-car', 'The centre display, 1668 by 1592, in the In-car theme.', '#/prototype/in-car', 'Open the working screen', [['./deck/s/01.jpg', 'Home, Bentley mode', 'sq'], ['./deck/s/10.jpg', 'Home, Comfort mode', 'sq'], ['./deck/s/02.jpg', 'Menu, light', 'sq']]],
  ['App', 'The owner app in the Brand theme, light and dark, and in Crystal.', '#/prototype/app', 'Open the working app', [['./deck/s/03.jpg', 'Home, Brand, light', 'ph'], ['./deck/s/06.jpg', 'Home, Brand, dark', 'ph'], ['./deck/s/05.jpg', 'Home, Crystal', 'ph']]],
  ['Website', 'A model page in the Brand theme.', '#/prototype/web', 'Open the working page', [['./deck/s/04.jpg', 'Torcal range', 'web']]],
  ['Every drive mode', 'One layout, six drive modes, dark and light.', '#/hmi/drive-modes', 'Drive modes', [['./deck/s/08.jpg', 'Menu in every drive mode', 'strip'], ['./deck/s/07.jpg', 'Mode switch in every drive mode', 'strip']]],
]
export default function Examples() {
  return (
    <Doc wide group="Examples" title="Screens" lead="Whole screens built from the foundations and components, in each theme.">
      {SETS.map(([t, d, h, l, shots]) => (
        <Sec key={t} title={t}>
          <div className="row" style={{ justifyContent: 'space-between' }}><p>{d}</p><a className="lnk-go" href={h}>{l}<Icon name="arrowRight" size={16} /></a></div>
          <div className="exgrid">{shots.map(([src, cap, k]) => <figure key={src} className={'ex-' + k}><div className="exf"><img src={src} alt={cap} loading="lazy" /></div><figcaption>{cap}</figcaption></figure>)}</div>
        </Sec>
      ))}
    </Doc>
  )
}
