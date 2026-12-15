// Layout: the Figma board "03 Layout, radius and blur" (light 36:2, dark 381:21408) as live blocks.
import React from 'react'
import './board.css'
import './Layout.css'
import DeviceFrames from './DeviceFrames.jsx'

// [step, size in px]
const SPACE = [['0.5', 2], ['1', 4], ['2', 8], ['3', 12], ['4', 16], ['6', 24], ['8', 32], ['12', 48], ['16', 64], ['24', 96]]

export default function Layout({ shellLight }) {
  return (
    <article className="bd lay">
      <header><h1>Layout and Frames</h1></header>

      <div className="lay-cols">
        <section className="bd-sec lay-spacing">
          <h2>Spacing</h2>
          <div className="bd-scroll">
            <ul className="lay-scale">
              {SPACE.map(([step, px]) => (
                <li key={step}>
                  <span className="lay-block" style={{ width: px, height: px }} aria-hidden="true" />
                  <span className="lay-step"><span>{step}</span><span>{px}px</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div className="lay-note lay-note-space">
            <h3>4px base</h3>
            <p>UI follows a pixel base of 4px. Used for sizing and spacing elements.</p>
          </div>
        </section>

        <section className="bd-sec lay-radius">
          <h2>Radius</h2>
          <div className="lay-shape" aria-hidden="true" />
          <div className="lay-note lay-note-radius">
            <h3>0px</h3>
            <p>Radius is a primitive. Every surface and control is sharp: cards, buttons, inputs, tiles, widgets, sheets, imagery, in Light, Dark and Glass.</p>
            <p>The only other value is full, for circles, switches and radios. Native iOS and Android parts keep the corners their platform draws.</p>
          </div>
        </section>
      </div>
      <DeviceFrames shellLight={shellLight} embedded />
    </article>
  )
}
