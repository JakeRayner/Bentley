import React from 'react'
import '../proto.css'
import '../glass/glass.css'
import CutGlass, { Facets } from '../glass/CutGlass.jsx'
import { Icon } from '../icons.jsx'
import { skinVars, dir } from '../directions.js'

// One tile, four skins: 1 platform glass, 2 the car material unchanged, 3 crystal tuned for the app, flat.
export function Tile({ opt, glass = true, seed = 3, as: Tag = 'div', children, ...rest }) {
  if (glass && opt === 'glass') return <Tag className="tl tl-glass" {...rest}>{children}</Tag>
  if (glass && opt === 'embossed') return <Tag className="tl tl-emb" {...rest}>{children}</Tag>
  if (!glass || opt === 'flat') return <Tag className="tl tl-solid" {...rest}>{children}</Tag>
  if (opt === 1) return <Tag className="tl tl-liquid" {...rest}>{children}</Tag>
  if (opt === 2) return <Tag className="tl tl-car" {...rest}><span className="tl-fac" aria-hidden="true"><Facets cols={5} rows={3} seed={seed} /></span><span className="tl-in">{children}</span></Tag>
  return <CutGlass as={Tag} edge={5} seed={seed} cols={24} rows={11} className="tl tl-crystal cg-fine" {...rest}>{children}</CutGlass>
}
export const TILES = [['lock', 'Doors', 'Locked', 'All doors and boot'], ['range', 'Range', '312 mi', '84%, ready to drive'], ['thermo', 'Cabin', '19.0°', 'Off'], ['b', 'Drive mode', 'Bentley', 'Curated Experience on']]
export const carSrc = light => (light ? './img/app-car-light.jpg' : './img/app-car.jpg')

// A small, still preview of the home screen in one direction. Used on the Directions page and in the deck.
export function DirectionCard({ opt, light = false, platform = 'ios', label }) {
  const o = opt === 'flat' ? 'flat' : opt
  return (
    <div className={'dcard ' + platform} data-opt={o} data-theme={light ? 'daylight' : 'bentley'} style={skinVars(o, light)} role="img" aria-label={label || (o === 'flat' ? 'Flat home screen' : dir(o).name + ' home screen')}>
      <div className="dc-sb"><span>9:41</span><i /><span>5G</span></div>
      <div className="dc-h"><b>Good evening, Jake</b><span>Torcal, at home, locked</span></div>
      <img className="dc-car" src={carSrc(light)} alt="" />
      <div className="dc-tiles">{TILES.map(([i, k, v, s], n) => <Tile key={k} opt={o} seed={n + 2}><div className="tile"><span className="k"><Icon name={i} size={14} />{k}</span><span className="v">{v}</span><span className="s">{s}</span></div></Tile>)}</div>
      <div className="dc-btn">Prepare for departure</div>
    </div>
  )
}
