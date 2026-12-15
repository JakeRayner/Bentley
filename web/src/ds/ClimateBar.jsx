// Climate strip, as Figma 534:32576 (1668 x 140, HMI pixels): A/C Max, temperature, Auto, seat heat, Smart,
// seat ventilation, fan, then the passenger side mirrored, Sync. Gold dividers between the zones; heat glows red,
// ventilation glows blue, with three level marks under each. One component: the Climate Strip part and the head unit template both use it.
import React from 'react'
import { Icon } from '../icons.jsx'
import './ClimateBar.css'

const T = ({ x }) => <span className="cb-t" style={{ left: x }}>22<small>.5</small></span>
const U = ({ x, w, children, ind }) => <span className="cb-u" style={{ left: x, width: w }}>{children}{ind && <i className="cb-ind" />}</span>
const Seat = ({ x, icon, hot, flip, label }) => (
  <span className={'cb-seat' + (hot ? ' hot' : ' cool')} style={{ left: x }} role="img" aria-label={label}>
    <b className="cb-glow" aria-hidden="true" />
    <span className={'cb-ic' + (flip ? ' flip' : '')}><Icon name={icon} size={48} /></span>
    <span className="cb-lv" aria-hidden="true"><i /><i /><i /></span>
  </span>
)
export default function ClimateBar() {
  return (
    <div className="cb" role="group" aria-label="Climate">
      <span className="cb-max" style={{ left: 56 }}><small>A/C</small>MAX<i className="cb-ind" /></span>
      <T x={158} />
      <i className="cb-gold" style={{ left: 302 }} aria-hidden="true" />
      <U x={347} w={83}>AUTO</U>
      <Seat x={472} icon="seatHeated" hot label="Driver seat heating, level 3" />
      <U x={562} w={104} ind>SMART</U>
      <Seat x={709} icon="seatCooled" label="Driver seat ventilation, level 3" />
      <span className="cb-fan" style={{ left: 799 }}><Icon name="fan" size={48} /></span>
      <Seat x={889} icon="seatCooled" flip label="Passenger seat ventilation, level 3" />
      <U x={980} w={104} ind>SMART</U>
      <Seat x={1126} icon="seatHeated" hot flip label="Passenger seat heating, level 3" />
      <U x={1216} w={83}>AUTO</U>
      <i className="cb-gold" style={{ left: 1341 }} aria-hidden="true" />
      <T x={1387} />
      <U x={1530} w={82} ind>SYNC</U>
    </div>
  )
}
