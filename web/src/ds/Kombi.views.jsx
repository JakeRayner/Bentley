import React from 'react'
import { STREETS, MAIN_ROAD } from './Kombi.geometry.js'
import { Telltale } from './Kombi.dial.jsx'

// Centre views of the two-dial Kombi, after the Figma set "Kombi / Centre view".
const CAR = './ds/kombi/car-top.webp'
const rects = []
for (let i = 0; i < STREETS.length; i += 5) rects.push(STREETS.slice(i, i + 5))

// The street tile: 400 x 400 in Figma, every block and street turned 6 degrees.
function Streets() {
  return (
    <g>
      {rects.map(([x, y, w, h, k], i) => <rect key={i} x={x} y={y} width={w} height={h} transform={`rotate(6 ${x} ${y})`} className={'kb-m' + k} />)}
      <path d={MAIN_ROAD.d} transform={`translate(${MAIN_ROAD.x} ${MAIN_ROAD.y})`} className="kb-m-road" />
    </g>
  )
}
const Arrow = ({ x, y, s = 1 }) => <path d="M13 0L26 30L13 23L0 30Z" transform={`translate(${x} ${y}) scale(${s})`} className="kb-m-arrow" />
const Parking = ({ x, y, s = 1 }) => <span className="kb-park" style={{ left: x, top: y, '--kb-s': s }} aria-hidden="true">P</span>
const PARKS = [[96, 92], [262, 70], [300, 250], [70, 290]]

export function MapView({ route }) {
  return (
    <div className="kb-view" role="img" aria-label={route ? 'Map with route guidance. In 400 yards, turn left onto Pyms Lane.' : 'Map around the car'}>
      <div className="kb-fade">
        <svg width="400" height="400" viewBox="0 0 400 400" aria-hidden="true"><Streets /></svg>
        {PARKS.map(([x, y]) => <Parking key={x} x={x} y={y} />)}
        <svg className="kb-over" width="400" height="400" viewBox="0 0 400 400" aria-hidden="true">
          {route && <path d="M200 318L200 236L286 190L292 40" className="kb-m-route" />}
          <Arrow x={187} y={312} />
        </svg>
      </div>
      {route && (
        <div className="kb-turn">
          <svg width="15" height="24" viewBox="0 0 15 24" fill="none" aria-hidden="true"><path d="M15 24L15 6L1 6M6 0L0 6L6 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <div><b>400 yd</b><span>Turn left onto Pyms Lane</span></div>
        </div>
      )}
    </div>
  )
}

// The same street tile at any size: scaled to the width, cropped to the height, the car kept in view.
// The Navigation widget and the Map part use it, so every map in the system is this map.
export function StreetMap({ w = 400, h = 400, route = true, label = 'Map with the route ahead' }) {
  const k = w / 400, top = Math.min(0, h - 372 * k)
  return (
    <div className="kb-street" style={{ width: w, height: h }} role="img" aria-label={label}>
      <div className="kb-street-in" style={{ top, width: w, height: w }}>
        <svg width={w} height={w} viewBox="0 0 400 400" aria-hidden="true"><Streets /></svg>
        {PARKS.map(([x, y]) => <Parking key={x} x={x * k} y={y * k} s={k} />)}
        <svg width={w} height={w} viewBox="0 0 400 400" aria-hidden="true">
          {route && <path d="M200 318L200 236L286 190L292 40" className="kb-m-route" />}
          <Arrow x={187} y={312} />
        </svg>
      </div>
    </div>
  )
}

export function AdasView() {
  return (
    <div className="kb-view" role="img" aria-label="Adaptive cruise set to 70 mph, following the car ahead at gap 3">
      <div className="kb-fade">
        <div className="kb-road" />
        <svg className="kb-over" width="400" height="400" viewBox="0 0 400 400" fill="none" aria-hidden="true">
          <path d="M-60 400L192 40M460 400L208 40" className="kb-road-edge" />
          <path d="M120 400L197 40M280 400L203 40" className="kb-road-lane" />
        </svg>
        <img src={CAR} alt="" className="kb-vehicle" style={{ left: 187.25, top: 122.91, width: 25.5, height: 53.97 }} />
        <i className="kb-gap" style={{ left: 170, top: 252, width: 60 }} />
        <i className="kb-gap" style={{ left: 174, top: 232, width: 52 }} />
        <i className="kb-gap" style={{ left: 178, top: 212, width: 44 }} />
        <img src={CAR} alt="" className="kb-vehicle" style={{ left: 174.5, top: 273.83, width: 51, height: 107.95 }} />
      </div>
      <div className="kb-acc">
        <Telltale name="Adaptive cruise" size={32} k={2 / 3} decorative />
        <div><b>70</b><span>mph</span></div>
      </div>
    </div>
  )
}

export function DoorView() {
  return (
    <div className="kb-view" role="img" aria-label="Rear left door open">
      <div className="kb-door">
        <p>Rear left door open</p>
        <img src={CAR} alt="" className="kb-vehicle" style={{ left: 98.8, top: 74.38, width: 122.4, height: 259.08 }} />
        <i className="kb-door-open" />
      </div>
    </div>
  )
}

// The same tile at 2.26 times, cropped to 904 x 506, as the background of the two-dial Kombi.
export function MapBackground() {
  const s = 2.26
  return (
    <div className="kb-view kb-view-wide" role="img" aria-label="Map background">
      <div className="kb-fade-x">
        <svg width="904" height="904" viewBox="0 0 400 400" aria-hidden="true"><Streets /></svg>
        {PARKS.map(([x, y]) => <Parking key={x} x={x * s} y={y * s} s={s} />)}
        <svg className="kb-over" width="904" height="506" viewBox="0 0 904 506" aria-hidden="true"><Arrow x={422.62} y={330} s={s} /></svg>
      </div>
    </div>
  )
}
