import React from 'react'
import { Doc, Sec } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'
const SETS = [
  ['In-Car', '#/prototype/in-car', [['./deck/s/01.jpg', 'Home, Bentley', 'sq'], ['./deck/s/10.jpg', 'Home, Comfort', 'sq'], ['./deck/s/02.jpg', 'Menu, Light', 'sq']]],
  ['App', '#/prototype/app', [['./deck/s/03.jpg', 'Home, Light', 'ph'], ['./deck/s/06.jpg', 'Home, Dark', 'ph'], ['./deck/s/05.jpg', 'Home, Crystal', 'ph']]],
  ['Website', '#/prototype/web', [['./deck/s/04.jpg', 'Torcal Range', 'web']]],
  ['Drive Modes', '#/foundations/drive-modes', [['./deck/s/08.jpg', 'Menu', 'strip'], ['./deck/s/07.jpg', 'Mode Switch', 'strip']]],
]
export default function Examples() {
  return (
    <Doc wide title="Screens">
      {SETS.map(([t, h, shots]) => (
        <Sec key={t} title={t}>
          <a className="lnk-go" href={h}>Open<Icon name="arrowRight" size={16} /></a>
          <div className="exgrid">{shots.map(([src, cap, k]) => <figure key={src} className={'ex-' + k}><div className="exf"><img src={src} alt={cap} loading="lazy" /></div><figcaption>{cap}</figcaption></figure>)}</div>
        </Sec>
      ))}
    </Doc>
  )
}
