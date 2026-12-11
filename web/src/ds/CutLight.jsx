// Cut Light Patterns: six materials from light through cut crystal, each live in dark and light, in use, with its contrast and code.
// The patterns are CSS (CutLight.css) with small React wrappers (CutLight.kit.jsx).
import React, { useState } from 'react'
import './board.css'
import './CutLight.css'
import './CutLight.page.css'
import { Icon } from '../icons.jsx'
import { MODES, useCapture, Tone, FacetField, Plate, SpectralEdge, PrismSweep, SolidLight, ChromeRim, CutGlassTile } from './CutLight.kit.jsx'

// Measured on the built page at 1512 x 982: text hidden, the background under each text style sampled pixel by pixel,
// the worst pixel against the text colour, worst of the four drive modes. [dark, light, in use dark, in use light]
const MEASURED = {
  facet: ['20.4', '20.5', '20.4', '20.5'],
  edge: ['20.4', '20.5', '20.4', '20.5'],
  prism: null,
  solid: ['5.5', '14.4', '5.5', '14.4'],
  chrome: ['20.4', '20.5', '20.4', '20.5'],
  glass: ['5.7', '14.6', '6.6', '15.5'],
}

const MODE_ICON = { bentley: 'b', comfort: 'comfort', sport: 'sport', refresh: 'refresh' }
const modeName = id => (MODES.find(m => m[0] === id) || MODES[0])[1]

function TextureLabel({ role }) {
  const has = useCapture()[role]
  return <p className="clp-tex">{has ? 'Captured texture: ' + has.split('/').pop() : 'Captured texture placeholder: assets/glass-capture/' + role + '.jpg'}</p>
}
const Orbs = () => <span className="clp-orbs" aria-hidden="true"><i /><i /></span>

const SECTIONS = [
  {
    id: 'facet', name: 'Facet Field',
    rule: 'Tile and panel backgrounds only, always under a solid text plate.',
    tex: 'facet',
    Ex: () => (
      <FacetField className="clp-fill">
        <Plate><span className="clp-k" data-cl-text>Range</span><span className="clp-v" data-cl-text>412 mi</span></Plate>
      </FacetField>
    ),
    Use: () => (
      <FacetField app className="clp-tile">
        <Plate className="clp-row-plate"><Icon name="climate" size={24} /><span><span className="clp-k" data-cl-text>Cabin</span><span className="clp-v" data-cl-text>21.5°</span></span></Plate>
      </FacetField>
    ),
    react: `import { Tone, FacetField, Plate } from './ds/CutLight.kit.jsx'

<Tone dark>
  <FacetField>            {/* app: <FacetField app> for 24 px facets */}
    <Plate>
      <span>Range</span>
      <span>412 mi</span>
    </Plate>
  </FacetField>
</Tone>`,
    html: `<div class="cl-dark">
  <div class="cl-facet-field">
    <div class="cl-plate">
      <span>Range</span>
      <span>412 mi</span>
    </div>
  </div>
</div>`,
  },
  {
    id: 'edge', name: 'Spectral Edge',
    rule: 'Edges of tiles and buttons only, one segment per element, never a fill.',
    Ex: () => (
      <div className="clp-stack">
        <SpectralEdge as="button" type="button" className="clp-btn"><span data-cl-text>Start Climate</span></SpectralEdge>
        <SpectralEdge className="clp-card"><span className="clp-k" data-cl-text>Doors</span><span className="clp-v" data-cl-text>Locked</span></SpectralEdge>
      </div>
    ),
    Use: () => (
      <SpectralEdge as="button" type="button" drift lit className="clp-pill"><Icon name="mic" size={20} /><span data-cl-text>Ask Bentley</span></SpectralEdge>
    ),
    react: `import { SpectralEdge } from './ds/CutLight.kit.jsx'

<SpectralEdge as="button" type="button">Start Climate</SpectralEdge>
<SpectralEdge as="button" type="button" drift lit>Ask Bentley</SpectralEdge>`,
    html: `<button class="cl-spectral-edge">Start Climate</button>

<!-- is-drift: the segment drifts slowly. is-lit: a soft glow in the drive mode colour -->
<button class="cl-spectral-edge is-drift is-lit">Ask Bentley</button>`,
  },
  {
    id: 'prism', name: 'Prism Sweep',
    rule: 'Mode changes and ambient moments only, never behind live text. 1.2 s.',
    tex: 'caustic',
    Ex: () => <PrismSweep className="clp-fill" />,
    Use: ({ play, replay }) => (
      <div className="clp-moment">
        <PrismSweep key={play} play={play > 0} />
        <button type="button" className="clp-btn clp-btn-plain" onClick={replay}><Icon name="play" size={16} />Play</button>
      </div>
    ),
    react: `import { PrismSweep } from './ds/CutLight.kit.jsx'

// a new key replays the 1.2 s moment, for example on a mode change
<PrismSweep key={mode} play />`,
    html: `<div class="cl-prism-sweep is-play" role="img" aria-label="Prism sweep">
  <i class="cl-ps-caustic"></i>
  <i class="cl-ps-beam"></i>
  <i class="cl-ps-fan"></i>
  <i class="cl-ps-prism"></i>
</div>`,
  },
  {
    id: 'solid', name: 'Solid Light',
    rule: 'One primary status block per screen, mostly in light mode.',
    Ex: () => (
      <div className="clp-fill clp-backdrop"><Orbs />
        <SolidLight className="clp-block"><span className="clp-k" data-cl-text>Charging</span><span className="clp-v" data-cl-text>82%</span><span className="clp-s" data-cl-text>Ready by 07:30</span></SolidLight>
      </div>
    ),
    Use: () => (
      <div className="clp-fill clp-backdrop clp-backdrop-sm"><Orbs />
        <SolidLight className="clp-block clp-block-wide"><span className="clp-k" data-cl-text>Pre-Conditioning</span><span className="clp-v" data-cl-text>21°</span><span className="clp-s" data-cl-text>Cabin ready at 07:30</span></SolidLight>
      </div>
    ),
    react: `import { Tone, SolidLight } from './ds/CutLight.kit.jsx'

<Tone mode="sport">
  <SolidLight>
    <span>Charging</span>
    <span>82%</span>
    <span>Ready by 07:30</span>
  </SolidLight>
</Tone>`,
    html: `<div class="cl-light" data-cl-mode="sport">
  <div class="cl-solid-light">
    <span>Charging</span>
    <span>82%</span>
    <span>Ready by 07:30</span>
  </div>
</div>`,
  },
  {
    id: 'chrome', name: 'Chrome Rim',
    rule: 'Selectors, dials and the mode switcher only.',
    Ex: () => (
      <div className="clp-stack clp-stack-row">
        <ChromeRim className="clp-dial"><span className="clp-v" data-cl-text>21.5°</span></ChromeRim>
        <ChromeRim as="button" type="button" className="clp-sq" aria-label="Seat heating"><Icon name="seatHeat" size={24} /></ChromeRim>
      </div>
    ),
    Use: ({ mode, setMode }) => (
      <div className="clp-modes">
        <div className="clp-mode-row" role="group" aria-label="Drive mode">
          {MODES.map(([id, l]) => {
            const on = id === mode
            const B = on ? ChromeRim : 'button'
            return <B key={id} {...(on ? { as: 'button' } : {})} type="button" className={'clp-mode' + (on ? ' on' : '')} aria-pressed={on} aria-label={l} onClick={() => setMode(id)}><Icon name={MODE_ICON[id]} size={24} /></B>
          })}
        </div>
        <span className="clp-v" data-cl-text>{modeName(mode)}</span>
      </div>
    ),
    react: `import { ChromeRim } from './ds/CutLight.kit.jsx'

<ChromeRim className="dial">21.5°</ChromeRim>
<ChromeRim as="button" type="button" aria-pressed="true" aria-label="Sport">
  <Icon name="sport" size={24} />
</ChromeRim>`,
    html: `<div class="cl-chrome-rim">21.5°</div>

<button class="cl-chrome-rim" aria-pressed="true" aria-label="Sport">
  <svg>…</svg>
</button>`,
  },
  {
    id: 'glass', name: 'Cut Glass Tile',
    rule: 'Every interactive tile on the app and small screens.',
    Ex: () => (
      <div className="clp-fill clp-backdrop"><Orbs />
        <CutGlassTile as="button" type="button" className="clp-glass"><Icon name="climate" size={24} /><span className="clp-k" data-cl-text>Climate</span><span className="clp-v" data-cl-text>21.5°</span></CutGlassTile>
      </div>
    ),
    Use: () => (
      <div className="clp-fill clp-backdrop clp-backdrop-sm"><Orbs />
        <div className="clp-tiles">
          <CutGlassTile as="button" type="button" className="clp-glass clp-spectral cl-spectral-edge"><Icon name="lock" size={24} /><span className="clp-k" data-cl-text>Doors</span><span className="clp-v" data-cl-text>Locked</span></CutGlassTile>
          <CutGlassTile as="button" type="button" className="clp-glass"><Icon name="charge" size={24} /><span className="clp-k" data-cl-text>Battery</span><span className="clp-v" data-cl-text>82%</span></CutGlassTile>
        </div>
      </div>
    ),
    react: `import { CutGlassTile } from './ds/CutLight.kit.jsx'

<CutGlassTile as="button" type="button">     {/* car: <CutGlassTile car>, 4 px corners */}
  <Icon name="climate" size={24} />
  <span>Climate</span>
  <span>21.5°</span>
</CutGlassTile>`,
    html: `<!-- solid plate where backdrop-filter is missing or transparency is reduced -->
<button class="cl-cut-glass">
  <svg>…</svg>
  <span>Climate</span>
  <span>21.5°</span>
</button>`,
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
  if (!m) return 'Contrast: no text on the sweep. Play button sits outside it.'
  return `Contrast, worst of four modes: dark ${m[0]}:1, light ${m[1]}:1, in use ${m[2]}:1 and ${m[3]}:1. AA.`
}

export default function CutLight({ shellLight, setLight }) {
  const [mode, setModeRaw] = useState('sport')
  const [play, setPlay] = useState(0)
  const setMode = m => { setModeRaw(m); setPlay(p => p + 1) }
  const replay = () => setPlay(p => p + 1)
  return (
    <article className="bd pp clp" data-cl-mode={mode}>
      <header className="pp-head"><h1>Cut Light Patterns</h1><p className="pp-desc">Light through cut crystal, rebuilt as six interface materials for dark and light.</p></header>
      <div className="pp-bar">
        <div className="pp-seg" role="group" aria-label="Light or dark">
          <button type="button" aria-pressed={!!shellLight} aria-label="Light" title="Light (L)" onClick={() => setLight && setLight(true)}><Icon name="sun" size={18} /></button>
          <button type="button" aria-pressed={!shellLight} aria-label="Dark" title="Dark (L)" onClick={() => setLight && setLight(false)}><Icon name="moon" size={18} /></button>
        </div>
        <div className="pp-seg" role="group" aria-label="Drive mode">
          {MODES.map(([id, l]) => <button key={id} type="button" aria-pressed={mode === id} onClick={() => setMode(id)}>{l}</button>)}
        </div>
      </div>
      <p className="clp-note">Reduced motion: every pattern holds its static frame.</p>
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
              <Tone dark={!shellLight} className="clp-panel clp-use" data-cl-panel={shellLight ? 'use-light' : 'use-dark'}>{s.Use({ mode, setMode, play, replay })}</Tone>
              <figcaption className="bd-cap">In Use</figcaption>
            </figure>
          </div>
          <p className="clp-ct">{contrastLine(s.id)}</p>
          <Code react={s.react} html={s.html} label={s.name} />
        </section>
      ))}
    </article>
  )
}
