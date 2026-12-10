import React from 'react'
import { MATERIALS, Mat, Kit, MiniCar, MiniApp } from '../materials.jsx'

const Grid = ({ render, cls = '' }) => (
  <div className={'m22 ' + cls}>
    <span /><span className="m22-h">Light</span><span className="m22-h">Dark</span>
    {['Current', 'Next'].map(g => (
      <React.Fragment key={g}>
        <span className="m22-r"><b>{g}</b><span>{g === 'Current' ? 'Task 1' : 'Task 2'}</span></span>
        {MATERIALS.filter(m => m.gen === g).map(m => (
          <figure key={m.id} className={'m22-c' + (m.id === 'crystal' ? ' off' : '')} aria-disabled={m.id === 'crystal' || undefined}><Mat m={m.id}>{render(m)}</Mat><figcaption><b>{m.name}</b><span>{m.where}</span></figcaption></figure>
        ))}
      </React.Fragment>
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
