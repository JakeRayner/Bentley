import React, { useState } from 'react'
import CutGlass, { Facets, useGlass } from '../glass/CutGlass.jsx'
import { MODES } from '../data.js'
import { Icon } from '../icons.jsx'
export default function Glass({ reduce, setReduce }) {
  const [mode, setMode] = useState('bentley')
  const { images } = useGlass()
  const hasPhotos = Object.keys(images).length > 0
  return (
    <div data-theme={mode}>
      <div className="page">
        <header>
          <span className="upper">Stage three, Task 2</span>
          <h1>Cut, not frosted</h1>
          <p>Frosted glass blurs whatever is behind it. Everyone has it now. Bentley has something else: light filmed through hand-cut crystal for the Torcal display. Glass takes that from one moment to a whole material. Sharp facets, bright cut lines and refraction, with no blur.</p>
          <div className="row" role="group" aria-label="Drive mode">{MODES.map(x => <button key={x.id} className="chip" aria-pressed={x.id === mode} onClick={() => setMode(x.id)}><Icon name={x.icon} size={18} />{x.name}</button>)}</div>
          <div className="row"><button className="switch" role="switch" aria-checked={reduce} aria-label="Reduce transparency" onClick={() => setReduce(!reduce)} /><span>Reduce transparency, {reduce ? 'on' : 'off'}</span></div>
        </header>
        <section className="sec">
          <h2>Side by side</h2>
          <div className="grid wide">
            <div className="hmi-stage" style={{ padding: 28, minHeight: 360, display: 'grid', gap: 16, alignContent: 'end' }}>
              <div className="demo-bg" aria-hidden="true"><Facets cols={10} rows={7} seed={3} /><div className="streaks" style={{ opacity: 1, top: '-10%' }} /></div>
              <div className="frosted-demo" style={{ position: 'relative', padding: 22, display: 'grid', gap: 6 }}><span className="upper">Frosted</span><span style={{ fontSize: 34 }}>312 mi</span><span>Blur hides the background and softens every edge. Contrast changes with whatever is behind.</span></div>
            </div>
            <div className="hmi-stage" style={{ padding: 28, minHeight: 360, display: 'grid', gap: 16, alignContent: 'end' }}>
              <div className="demo-bg" aria-hidden="true"><Facets cols={10} rows={7} seed={3} /><div className="streaks" style={{ opacity: 1, top: '-10%' }} /></div>
              <CutGlass edge={14} seed={11}><div style={{ padding: 22, display: 'grid', gap: 6 }}><span className="upper">Cut</span><span style={{ fontSize: 34 }}>312 mi</span><span>Facets and a bright cut line frame a solid plate. The text never sits on the effect.</span></div></CutGlass>
            </div>
          </div>
        </section>
        <section className="sec">
          <h2>The material</h2>
          <CutGlass variant="panel" cols={22} rows={8} seed={5} style={{ minHeight: 300, display: 'grid', placeItems: 'end start', padding: 28 }}>
            <div style={{ background: 'var(--surface-canvas)', padding: '14px 18px', maxWidth: 420 }}><h3>Panel</h3><p>Used large, behind a mode or a hero, where there is no text to protect.</p></div>
          </CutGlass>
          <div className="grid wide">
            {[['Doors', 'Locked', 'lock'], ['Range', '312 mi', 'range'], ['Cabin', '21.5°', 'thermo']].map(([k, v, i], n) => (
              <CutGlass key={k} seed={n + 2}><div style={{ padding: 18, display: 'grid', gap: 6 }}><span className="row upper" style={{ gap: 8 }}><Icon name={i} size={18} />{k}</span><span style={{ fontSize: 30 }}>{v}</span></div></CutGlass>
            ))}
          </div>
        </section>
        <section className="sec">
          <h2>Rules for Glass</h2>
          <ol className="rules">
            <li>Light is the material. Surfaces catch light along facet edges. They do not blur what is behind them.</li>
            <li>Facets come from the diamond: the grille, the quilting, the knurling.</li>
            <li>Text lives on the plate. The cut lives on frames, edges and highlights.</li>
            <li>Light moves slowly, once, and stops when reduced motion is on.</li>
            <li>The texture is real. {hasPhotos ? 'This page is using photographs of cut crystal from the capture folder.' : 'The facets on this page are a drawn stand-in until the photographs of real cut crystal are dropped into the capture folder.'}</li>
          </ol>
        </section>
      </div>
    </div>
  )
}
