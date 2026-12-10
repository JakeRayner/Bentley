import React from 'react'
import { MATERIALS, Mat, Kit, MiniCar, MiniApp } from '../materials.jsx'

// Materials are surfaces: paper with a soft shadow on light, glass on black, and the embossed white that comes next.
// The same components, the in-car home and the app landing on each one.
const SHOW = MATERIALS.filter(m => m.id !== 'crystal')
const Grid = ({ render, cls = '' }) => (
  <div className={'m3 ' + cls}>
    {SHOW.map(m => (
      <figure key={m.id} className="m22-c"><Mat m={m.id}>{render(m)}</Mat><figcaption><b>{m.name}</b><span>{(m.light ? 'Light' : 'Dark') + (m.gen === 'Next' ? ', next' : '') + '. ' + m.where}</span></figcaption></figure>
    ))}
  </div>
)
export default function Materials() {
  return (
    <article className="doc wide">
      <header className="doc-head"><h1>Materials</h1></header>
      <section className="sec"><h2>Components</h2><Grid render={() => <Kit />} /></section>
      <section className="sec"><h2>In-Car Home</h2><Grid render={() => <MiniCar />} /></section>
      <section className="sec"><h2>App Landing</h2><Grid cls="phones" render={m => <MiniApp light={m.light} />} /></section>
    </article>
  )
}
