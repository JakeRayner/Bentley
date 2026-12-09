import React, { useState } from 'react'
import tokens from '../../../tokens/tokens.json'
import { Icon } from '../icons.jsx'
const BRAND = [['Bentley Green', '#183319', '24, 51, 25'], ['Heritage White', '#DCD8C0', '220, 216, 192'], ['White', '#FFFFFF', '255, 255, 255'], ['Black', '#040404', '4, 4, 4']]
const ramp = p => Object.entries(tokens.colours).filter(([k]) => k.startsWith(p)).map(([k, v]) => [k.replace(p, ''), v.value])
export default function Brand() {
  const [dark, setDark] = useState(false)
  const [on, setOn] = useState(true)
  const [seg, setSeg] = useState('On')
  const [chip, setChip] = useState('Torcal')
  const [tab, setTab] = useState(0)
  return (
    <div data-theme={dark ? 'bentley' : 'daylight'}>
      <div className="page">
        <header>
          <span className="upper">Stage two, Task 1</span>
          <h1>Brand design system</h1>
          <p>Built strictly on the public brand book. Four primary colours with their exact codes, the Bentley typeface in Light and Regular, and components that work in light and dark.</p>
          <div className="seg" role="group" aria-label="Theme">
            <button aria-pressed={!dark} onClick={() => setDark(false)}>Light</button>
            <button aria-pressed={dark} onClick={() => setDark(true)}>Dark</button>
          </div>
        </header>
        <section className="sec">
          <h2>Colour</h2>
          <div className="grid">
            {BRAND.map(([n, h, rgb]) => <div className="swatch" key={n}><i style={{ background: h }} /><b>{n}</b><span>{h}</span><span className="cap">RGB {rgb}</span></div>)}
          </div>
          <p>The digital palette in the brand book sits behind a login, so the ramps below are a proposal that extends the four primaries.</p>
          {[['Core/Green/', 'Green'], ['Core/Heritage/', 'Heritage'], ['Core/Off black/', 'Off black'], ['Core/Grey/', 'Grey']].map(([p, n]) => (
            <div key={p} className="sec" style={{ gap: 6 }}>
              <h3>{n}</h3>
              <div className="ramp">{ramp(p).map(([k, v]) => <i key={k} style={{ background: v }} title={k + ' ' + v} />)}</div>
              <div className="ramp cap">{ramp(p).map(([k]) => <span key={k} style={{ flex: 1 }}>{k}</span>)}</div>
            </div>
          ))}
        </section>
        <section className="sec">
          <h2>Typography</h2>
          <div className="grid wide">
            <div className="panel"><span className="cap">Headline, Bentley Light, sentence case, tracking -15</span><h1>Extraordinary, electric</h1></div>
            <div className="panel"><span className="cap">Body, Bentley Light</span><p>The Torcal brings a progressive design and a cabin shaped around the people inside it. Numbers to ten are written in words, and from 11 onwards in figures.</p><span className="cap">Label, Bentley Regular</span><p style={{ fontWeight: 400 }}>Range 312 mi</p></div>
            <div className="panel"><span className="cap">Uppercase is for navigation, buttons and retailer names only</span><div className="row"><span className="upper">Models</span><span className="upper">Configurator</span><span className="upper">Bentley Manchester</span></div></div>
          </div>
        </section>
        <section className="sec">
          <h2>Live components</h2>
          <div className="grid wide">
            <div className="panel"><h3>Buttons</h3><div className="row"><button className="btn primary">Create your own</button><button className="btn secondary">Explore</button><button className="btn ghost">Read more</button></div></div>
            <div className="panel"><h3>Input</h3><label className="field"><span>Find a retailer</span><input placeholder="Town, postcode or city" /></label><span className="cap">Hairline outline at rest, full contrast outline in focus.</span></div>
            <div className="panel"><h3>Toggle</h3><div className="row"><button className="switch" role="switch" aria-checked={on} aria-label="Pre-condition the cabin" onClick={() => setOn(!on)} /><span>Pre-condition the cabin, {on ? 'on' : 'off'}</span></div></div>
            <div className="panel"><h3>Chips</h3><div className="row">{['Torcal', 'Torcal S', 'First Edition'].map(c => <button key={c} className="chip" aria-pressed={chip === c} onClick={() => setChip(c)}>{c}</button>)}</div></div>
            <div className="panel"><h3>Segmented control</h3><div className="seg" role="group" aria-label="Regenerative braking">{['Off', 'On', 'Automatic'].map(s => <button key={s} aria-pressed={seg === s} onClick={() => setSeg(s)}>{s}</button>)}</div></div>
            <div className="panel"><h3>List rows</h3><div>{[['thermo', 'Climate'], ['charge', 'Charging'], ['pin', 'Find my Torcal']].map(([i, l]) => <button className="listrow" key={l}><Icon name={i} /><span>{l}</span><Icon name="chevron" /></button>)}</div></div>
            <div className="panel"><h3>Card</h3><div className="panel out"><span className="upper">Next service</span><span style={{ fontSize: 32 }}>212 days</span><span>Bentley Manchester</span><button className="btn secondary">Book a service</button></div></div>
            <div className="panel"><h3>Tab bar</h3><div className="tabbar" role="tablist" aria-label="App sections">{['b', 'apps', 'nav', 'bell', 'user'].map((i, n) => <button key={i} role="tab" aria-selected={tab === n} aria-current={tab === n} aria-label={['Home', 'Controls', 'Navigation', 'Notifications', 'Account'][n]} onClick={() => setTab(n)}><Icon name={i} /></button>)}</div><span className="cap">The B alone is allowed in digital applications. It never sits in a circle.</span></div>
          </div>
        </section>
      </div>
    </div>
  )
}
