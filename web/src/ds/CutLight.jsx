// Cut Light Patterns: three materials (Facet Field with embossed cards, Solid Light, Chrome Rim),
// each live in dark and light, in use, with its contrast and code, then the two ways they work together.
// The patterns are CSS (CutLight.css) with small React wrappers (CutLight.kit.jsx).
import React, { useState } from 'react'
import './board.css'
import './CutLight.css'
import './CutLight.page.css'
import { Icon } from '../icons.jsx'
import { MODES, useCapture, Tone, FacetField, Emboss, Ambient, SolidLight, ChromeRim } from './CutLight.kit.jsx'

// Measured on the built page at 1512 x 982: text hidden, the background under each text style sampled pixel by pixel,
// the worst pixel against the text colour, worst of the four drive modes. [dark, light, in use dark, in use light]
const MEASURED = {
  facet: ['19.8', '18.8', '19.8', '17.0'],
  solid: ['4.8', '8.5', '4.8', '8.5'],
  chrome: ['20.3', '20.5', '5.5', '10.2'],
  lightrim: ['5.5', '10.1'],
  emboss: ['19.8', '16.1'],
}

const modeName = id => (MODES.find(m => m[0] === id) || MODES[0])[1]
const K = ({ children }) => <span className="clp-k" data-cl-text>{children}</span>
const V = ({ children, big }) => <span className={big ? 'clp-vx' : 'clp-v'} data-cl-text>{children}</span>
const S = ({ children }) => <span className="clp-s" data-cl-text>{children}</span>

function TextureLabel({ role }) {
  const has = useCapture()[role]
  return <p className="clp-tex">{has ? 'Captured texture: ' + has.split('/').pop() : 'Captured texture placeholder: assets/glass-capture/' + role + '.jpg'}</p>
}

// The drive mode selector, in each material
// Bentley Glass: the drive mode selector is a glass track with a glass lens that glides to the choice. No rim.
function RimSelector({ mode, setMode }) {
  const i = Math.max(0, MODES.findIndex(m => m[0] === mode))
  return (
    <div className="gl-seg clp-sel" role="group" aria-label="Drive mode" style={{ '--i': i, '--n': MODES.length }}>
      <i className="gl-lens" aria-hidden="true" />
      {MODES.map(([id, l]) => <button key={id} type="button" className="clp-sel-b gl-seg-b" aria-pressed={id === mode} onClick={() => setMode(id)}><span data-cl-text>{l}</span></button>)}
    </div>
  )
}
function EmbossSelector({ mode, setMode }) {
  return (
    <div className="clp-keys" role="group" aria-label="Drive mode">
      {MODES.map(([id, l]) => <Emboss key={id} as="button" type="button" pressed={id === mode} className="clp-key" aria-pressed={id === mode} onClick={() => setMode(id)}><span data-cl-text>{l}</span></Emboss>)}
    </div>
  )
}
// the charge dial: a round glass panel, the arc in the mode light. No rim.
const Dial = ({ small }) => (
  <SolidLight className={'clp-dial gl-dial' + (small ? ' clp-dial-sm' : '')} role="img" aria-label="Charge 86%">
    <i className="clp-arc" aria-hidden="true" />
    {!small && <K>Charge</K>}
    <span className={small ? 'clp-v' : 'clp-vl'} data-cl-text>86%</span>
  </SolidLight>
)

const SECTIONS = [
  {
    id: 'facet', name: 'Facet Field',
    rule: 'The background material. Flat cards are embossed out of it, pressed in when selected. Text sits on the cards.',
    tex: 'facet',
    Ex: () => (
      <FacetField className="clp-fill">
        <Emboss className="clp-card"><K>Range</K><V>412 mi</V></Emboss>
      </FacetField>
    ),
    Use: () => (
      <FacetField app className="clp-fill clp-fill-row">
        <Emboss as="button" type="button" className="clp-card clp-card-sm" aria-pressed="false"><Icon name="lock" size={24} /><K>Doors</K><V>Locked</V></Emboss>
        <Emboss as="button" type="button" pressed className="clp-card clp-card-sm clp-on" aria-pressed="true"><Icon name="climate" size={24} /><K>Climate</K><V>21.5°</V></Emboss>
      </FacetField>
    ),
    react: `import { Tone, FacetField, Emboss } from './ds/CutLight.kit.jsx'

<Tone dark>
  <FacetField>                     {/* app: <FacetField app> for 28 px facets */}
    <Emboss>
      <span>Range</span>
      <span>412 mi</span>
    </Emboss>
    <Emboss as="button" pressed aria-pressed="true">Climate</Emboss>
  </FacetField>
</Tone>`,
    html: `<div class="cl-dark">
  <div class="cl-facet-field">
    <div class="cl-emboss">
      <span>Range</span>
      <span>412 mi</span>
    </div>
    <button class="cl-emboss is-pressed" aria-pressed="true">Climate</button>
  </div>
</div>`,
  },
  {
    id: 'solid', name: 'Solid Light',
    rule: 'A frosted block lit from within, on a surface washed with the same light. One focal block, the others quieter.',
    Ex: () => (
      <Ambient className="clp-fill">
        <SolidLight className="clp-block"><K>Charging</K><V big>82%</V><S>Ready by 07:30</S></SolidLight>
      </Ambient>
    ),
    Use: () => (
      <Ambient className="clp-fill clp-fill-row">
        <SolidLight className="clp-block clp-block-a"><K>Cabin</K><V big>21.5°</V><S>Ready at 07:30</S></SolidLight>
        <SolidLight quiet className="clp-block clp-block-b"><K>Range</K><V>412 mi</V></SolidLight>
      </Ambient>
    ),
    react: `import { Tone, Ambient, SolidLight } from './ds/CutLight.kit.jsx'

<Tone mode="sport">
  <Ambient>                        {/* the light, washed across the whole surface */}
    <SolidLight>                   {/* the focal block */}
      <span>Charging</span>
      <span>82%</span>
      <span>Ready by 07:30</span>
    </SolidLight>
    <SolidLight quiet>Range 412 mi</SolidLight>
  </Ambient>
</Tone>`,
    html: `<div class="cl-light" data-cl-mode="sport">
  <div class="cl-ambient">
    <div class="cl-solid-light">
      <span>Charging</span>
      <span>82%</span>
      <span>Ready by 07:30</span>
    </div>
    <div class="cl-solid-light is-quiet">Range 412 mi</div>
  </div>
</div>`,
  },
  {
    id: 'chrome', name: 'Chrome Rim',
    rule: 'Round and pill controls only: selectors, dials, icon buttons. It sits on Solid Light and the ambient wash.',
    Ex: () => (
      <div className="clp-stack-row">
        <ChromeRim className="clp-knob"><V>21.5°</V></ChromeRim>
        <ChromeRim as="button" type="button" className="clp-round" aria-label="Seat heating"><Icon name="seatHeat" size={24} /></ChromeRim>
      </div>
    ),
    Use: ({ mode, setMode }) => (
      <Ambient className="clp-fill">
        <SolidLight className="clp-block clp-block-sel"><K>Drive Mode</K><V>{modeName(mode)}</V><RimSelector mode={mode} setMode={setMode} /></SolidLight>
      </Ambient>
    ),
    react: `import { ChromeRim } from './ds/CutLight.kit.jsx'

<ChromeRim className="dial">21.5°</ChromeRim>

{/* glass: a blurred fill inside the ring, for controls on Solid Light or the ambient wash */}
<ChromeRim glass role="group" aria-label="Drive mode">
  <button type="button" aria-pressed="true">Sport</button>
  <button type="button" aria-pressed="false">Comfort</button>
</ChromeRim>`,
    html: `<div class="cl-chrome-rim">21.5°</div>

<div class="cl-chrome-rim is-glass" role="group" aria-label="Drive mode">
  <button aria-pressed="true">Sport</button>
  <button aria-pressed="false">Comfort</button>
</div>`,
  },
]

export const TOGETHER = [
  {
    id: 'lightrim', name: 'Solid Light and Chrome Rim',
    Stage: ({ mode, setMode }) => (
      <Ambient className="clp-stage">
        <SolidLight className="clp-t clp-t-main">
          <span className="clp-t-top"><K>Drive Mode</K><span key={mode} className="clp-vxl gl-swap" data-cl-text>{modeName(mode)}</span><S>Torcal, locked</S></span>
          <RimSelector mode={mode} setMode={setMode} />
        </SolidLight>
        <SolidLight quiet className="clp-t"><K>Range</K><V big>412 mi</V></SolidLight>
        <SolidLight quiet className="clp-t"><K>Cabin</K><V big>21.5°</V></SolidLight>
        <SolidLight quiet className="clp-t"><K>Next Destination</K><V big>Crewe</V><S>Arrive 19:42</S></SolidLight>
        <div className="clp-t-dial"><Dial /></div>
      </Ambient>
    ),
    react: `import { Tone, Ambient, SolidLight, GlassSelect } from './ds/CutLight.kit.jsx'

<Tone dark mode="sport">
  <Ambient>
    <SolidLight>                                   {/* focal */}
      <span>Drive Mode</span>
      <span>Sport</span>
      <GlassSelect label="Drive mode" value={mode} onChange={setMode} />
    </SolidLight>
    <SolidLight quiet>Range 412 mi</SolidLight>
    <SolidLight quiet>Cabin 21.5°</SolidLight>
    <SolidLight quiet>Next Destination Crewe</SolidLight>
    <SolidLight round className="dial">86%</SolidLight>
  </Ambient>
</Tone>`,
    html: `<div class="cl-dark" data-cl-mode="sport">
  <div class="cl-ambient">
    <div class="cl-solid-light">
      <span>Drive Mode</span>
      <span>Sport</span>
      <div class="gl-seg" role="group" aria-label="Drive mode">…</div>
    </div>
    <div class="cl-solid-light is-quiet">Range 412 mi</div>
    <div class="cl-solid-light is-quiet">Cabin 21.5°</div>
    <div class="cl-solid-light is-quiet">Next Destination Crewe</div>
    <div class="cl-solid-light gl-dial">86%</div>
  </div>
</div>`,
  },
  {
    id: 'emboss', name: 'Facet Field with Embossed Cards',
    Stage: ({ mode, setMode }) => (
      <FacetField className="clp-stage">
        <Emboss className="clp-t clp-t-main">
          <span className="clp-t-top"><K>Drive Mode</K><span className="clp-vxl" data-cl-text>{modeName(mode)}</span><S>Torcal, locked</S></span>
          <EmbossSelector mode={mode} setMode={setMode} />
        </Emboss>
        <Emboss className="clp-t"><K>Range</K><V big>412 mi</V></Emboss>
        <Emboss className="clp-t"><K>Cabin</K><V big>21.5°</V></Emboss>
        <Emboss className="clp-t"><K>Next Destination</K><V big>Crewe</V><S>Arrive 19:42</S></Emboss>
        <Emboss className="clp-t"><K>Charge</K><V big>86%</V><i className="clp-bar" aria-hidden="true" /></Emboss>
      </FacetField>
    ),
    react: `import { Tone, FacetField, Emboss } from './ds/CutLight.kit.jsx'

<Tone dark mode="sport">
  <FacetField>
    <Emboss>
      <span>Drive Mode</span>
      <span>Sport</span>
      <Emboss as="button" pressed aria-pressed="true">Sport</Emboss>
      <Emboss as="button" aria-pressed="false">Comfort</Emboss>
    </Emboss>
    <Emboss>Range 412 mi</Emboss>
    <Emboss>Cabin 21.5°</Emboss>
    <Emboss>Next Destination Crewe</Emboss>
    <Emboss>Charge 86%</Emboss>
  </FacetField>
</Tone>`,
    html: `<div class="cl-dark" data-cl-mode="sport">
  <div class="cl-facet-field">
    <div class="cl-emboss">
      <span>Drive Mode</span>
      <span>Sport</span>
      <button class="cl-emboss is-pressed" aria-pressed="true">Sport</button>
      <button class="cl-emboss" aria-pressed="false">Comfort</button>
    </div>
    <div class="cl-emboss">Range 412 mi</div>
    <div class="cl-emboss">Cabin 21.5°</div>
    <div class="cl-emboss">Next Destination Crewe</div>
    <div class="cl-emboss">Charge 86%</div>
  </div>
</div>`,
  },
]

function Code({ react, html, label }) {
  const [tab, setTab] = useState('React')
  const [ok, setOk] = useState(false)
  const code = tab === 'React' ? react : html
  const copy = async () => { try { await navigator.clipboard.writeText(code); setOk(true); setTimeout(() => setOk(false), 1600) } catch (e) { setOk(false) } }
  return (
    <section className="pp-codebox clp-code" aria-label={label + ', code'}>
      <div className="pp-tabs" role="tablist" aria-label="Code">{['React', 'HTML'].map(t => <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)}>{t}</button>)}</div>
      <div role="tabpanel"><div className="pp-code"><button className="pp-copy" onClick={copy} aria-live="polite">{ok ? 'Copied' : 'Copy'}</button><pre tabIndex={0}><code>{code}</code></pre></div></div>
    </section>
  )
}

const contrastLine = id => {
  const m = MEASURED[id]
  return m.length === 2
    ? `Contrast, worst of four modes: dark ${m[0]}:1, light ${m[1]}:1. AA.`
    : `Contrast, worst of four modes: dark ${m[0]}:1, light ${m[1]}:1, in use ${m[2]}:1 and ${m[3]}:1. AA.`
}

function ToneSeg({ light, setLight, label }) {
  return (
    <div className="pp-seg" role="group" aria-label={label}>
      <button type="button" aria-pressed={!!light} aria-label="Light" title="Light" onClick={() => setLight(true)}><Icon name="sun" size={18} /></button>
      <button type="button" aria-pressed={!light} aria-label="Dark" title="Dark" onClick={() => setLight(false)}><Icon name="moon" size={18} /></button>
    </div>
  )
}
const ModeSeg = ({ mode, setMode }) => (
  <div className="pp-seg" role="group" aria-label="Drive mode">
    {MODES.map(([id, l]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{l}</button>)}
  </div>
)

// One composition: its own sun and moon (it follows the page until it is used), and the drive mode switch
export function Together({ t, shellLight, mode, setMode }) {
  const [own, setOwn] = useState(null)
  const light = own === null ? !!shellLight : own
  return (
    <div className="clp-tog" data-cl-sec={t.id}>
      <h3 className="clp-h3">{t.name}</h3>
      <div className="pp-bar clp-tog-bar">
        <ToneSeg light={light} setLight={setOwn} label={t.name + ', light or dark'} />
        <ModeSeg mode={mode} setMode={setMode} />
      </div>
      <Tone dark={!light} className="clp-stage-wrap" data-cl-panel={light ? 'light' : 'dark'}>{t.Stage({ mode, setMode })}</Tone>
      <p className="clp-ct">{contrastLine(t.id)}</p>
      <Code react={t.react} html={t.html} label={t.name} />
    </div>
  )
}

export default function CutLight({ shellLight, setLight }) {
  const [mode, setMode] = useState('sport')
  return (
    <article className="bd pp clp" data-cl-mode={mode}>
      <header className="pp-head"><h1>Cut Light Patterns</h1><p className="pp-desc">Three materials from light through cut crystal, for dark and light.</p></header>
      <div className="pp-bar">
        <ToneSeg light={shellLight} setLight={v => setLight && setLight(v)} label="Light or dark" />
        <ModeSeg mode={mode} setMode={setMode} />
      </div>
      <p className="clp-note">Reduced motion: nothing moves.</p>
      {SECTIONS.map(s => (
        <section key={s.id} className="bd-sec clp-sec" id={'cl-' + s.id} data-cl-sec={s.id}>
          <h2 className="bd-h">{s.name}</h2>
          <p className="clp-rule">{s.rule}</p>
          <div className="clp-grid">
            <figure className="clp-cell">
              <Tone dark className="clp-panel" data-cl-panel="dark">{s.Ex()}</Tone>
              <figcaption className="bd-cap">Dark</figcaption>
              {s.tex && <TextureLabel role={s.tex} />}
            </figure>
            <figure className="clp-cell">
              <Tone className="clp-panel" data-cl-panel="light">{s.Ex()}</Tone>
              <figcaption className="bd-cap">Light</figcaption>
              {s.tex && <TextureLabel role={s.tex} />}
            </figure>
            <figure className="clp-cell">
              <Tone dark={!shellLight} className="clp-panel clp-use" data-cl-panel={shellLight ? 'use-light' : 'use-dark'}>{s.Use({ mode, setMode })}</Tone>
              <figcaption className="bd-cap">In Use</figcaption>
            </figure>
          </div>
          <p className="clp-ct">{contrastLine(s.id)}</p>
          <Code react={s.react} html={s.html} label={s.name} />
        </section>
      ))}
      <section className="bd-sec clp-sec" id="cl-together">
        <h2 className="bd-h">Together</h2>
        <p className="clp-rule">Two styles. Solid Light with Chrome Rim, or Facet Field with embossed cards.</p>
        {TOGETHER.map(t => <Together key={t.id} t={t} shellLight={shellLight} mode={mode} setMode={setMode} />)}
      </section>
    </article>
  )
}
