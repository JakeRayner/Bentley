// Web slices (16 Dec), after the Figma Design System page "Web" boards and the page template 1003:32805.
// A slice is full width; its content sits in a padded container (desktop 120 / 96, mobile 24 / 48).
// Each slice takes Light (white paper) or Dark (the glass: glass over light streaks). Reduce transparency flattens Dark.
// On a page, slices stack at 0 gap.
import React, { useState } from 'react'
import './WebSlices.css'
import { WBtn } from './WebComponents.kit.jsx'
import { Header, Hero, SectionIntro, FeatureSplit, Footer, Slice } from './WebComponents.jsx'
import { FrostedPanel } from './WebImagery.jsx'

const H = './ds/web/hi/'
const th = t => (t === 'light' ? 'daylight' : 'bentley')
const Box = ({ t = 'light', bp = 'desktop', cls = '', children }) => (
  <section className={'ws ws-' + t + ' ws-' + bp + ' ' + cls + (t === 'glass' ? ' sys-glass' : '')} data-theme={th(t)} data-slice={t}>
    {t === 'glass' && <span className="ws-streaks" aria-hidden="true"><i /><i /><i /></span>}
    <div className="ws-in">{children}</div>
  </section>
)

// ---- Web Slice / Model: the whole car, the model name, one line, Discover and Configure ----
export function ModelSlice({ t = 'light', bp = 'desktop', name = 'Torcal', line = 'Bentley’s first electric car' }) {
  return (
    <Box t={t} bp={bp} cls="ws-model">
      <img className="ws-model-img" src={H + 'model-black.jpg'} alt="Torcal in black, in the studio" />
      <div className="ws-txt">
        <span className="ws-cap">Model</span>
        <h3 className="ws-h1">{name}</h3>
        <p className="ws-body">{line}</p>
        <div className="ws-btns"><WBtn kind="primary" block={bp === 'mobile'}>Discover</WBtn><WBtn kind="secondary" block={bp === 'mobile'}>Configure</WBtn></div>
      </div>
    </Box>
  )
}

// ---- Web Slice / Technical Detail: a story with a photo, beside a specs table ----
const SPECS = [['Power', '888 PS (653 kW)'], ['Power, imperial', '876 bhp'], ['Torque', '1,350 Nm (996 lb ft)'], ['Powertrain', 'All-electric'], ['Grille', '76 hand-applied LED diamonds']]
export function TechnicalDetail({ t = 'dark', bp = 'desktop' }) {
  return (
    <Box t={t} bp={bp} cls="ws-tech">
      <div className="ws-txt">
        <span className="ws-cap">Technical detail</span>
        <h3 className="ws-h2">The most powerful production Bentley</h3>
        <p className="ws-body">Delivering 888 PS (653 kW) and 1,350 Nm of torque, Torcal S is the most powerful production Bentley ever built.</p>
        <img className="ws-tech-img" src={H + 'driving.jpg'} alt="Torcal S driving at night" loading="lazy" />
      </div>
      <div className="ws-specs">
        <h4 className="ws-h3">Torcal S</h4>
        <dl>{SPECS.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </div>
    </Box>
  )
}

// ---- Web Slice / Curation Engine: the cabin in a mode. The mode changes only the accent light. ----
const MODES = [['bentley', 'Bentley', 'Balanced light and climate, as Bentley sets them.'], ['comfort', 'Comfort', 'Softer light, with a digital detox option.'], ['sport', 'Sport', 'Light, sound and climate set for Sport.'], ['refresh', 'Refresh', 'More fresh air and brighter light.']]
export function CurationSlice({ t = 'glass', bp = 'desktop', mode: start = 'bentley' }) {
  const [mode, setMode] = useState(start)
  const cur = MODES.find(m => m[0] === mode)
  return (
    <Box t={t} bp={bp} cls="ws-cur">
      <div className="ws-txt">
        <span className="ws-cap">Curation Engine</span>
        <h3 className="ws-h2">The cabin, set for the moment</h3>
        <p className="ws-body">Light, climate and sound change together. Choose a mode.</p>
      </div>
      <div className="ws-cur-stage" data-theme={t === 'light' ? (mode === 'bentley' ? 'daylight' : 'daylight-' + mode) : mode}>
        <img src={H + 'cabin-light.jpg'} alt="The cabin door panel, lit by the ambient light line" loading="lazy" />
        <i className="ws-cur-glow" aria-hidden="true" /><i className="ws-cur-line" aria-hidden="true" />
        <div className="ws-cur-panel">
          <div className="ws-cur-modes" role="tablist" aria-label="Curation mode">
            {MODES.map(([k, l]) => <button key={k} type="button" role="tab" aria-selected={mode === k} onClick={() => setMode(k)}>{l}</button>)}
          </div>
          <p>{cur[2]}</p>
        </div>
      </div>
    </Box>
  )
}

// ---- Web / Page template: the Torcal page as the Figma template, slices stacked at 0 gap ----
export function PageTemplate({ bp = 'desktop', reduce }) {
  const dk = reduce ? 'dark' : 'glass'
  return (
    <div className={'ws-page ws-page-' + bp}>
      <Slice><Header theme="light" breakpoint={bp} /></Slice>
      <Hero breakpoint={bp} image="hero" title="Torcal" sub="Bentley’s first electric car" action="Discover" />
      <Slice><SectionIntro breakpoint={bp} eyebrow="Torcal" title="A new world of automotive craft" body="The first all-electric Bentley brings a new vision for the electric age." actions={[]} /></Slice>
      <Slice><FeatureSplit breakpoint={bp} image="left" photo="grille" /></Slice>
      <TechnicalDetail t={dk} bp={bp} />
      <CurationSlice t={dk} bp={bp} />
      <ModelSlice t="light" bp={bp} />
      <FrostedPanel align="centre" image="front" eyebrow="Torcal and Torcal S" title="Two ways to drive Bentley’s first electric car" body="Compare the two models side by side." action="Compare models" breakpoint={bp} />
      <Slice t="dark"><Footer breakpoint={bp} /></Slice>
    </div>
  )
}

// ---- the parts, one page each: Light and Dark (flat with Reduce transparency), Desktop and Mobile ----
const NAME = { light: 'Light', glass: 'Dark', dark: 'Dark, reduce transparency' }
const Set = ({ C, reduce, themes = ['light', reduce ? 'dark' : 'glass'] }) => (
  <div className="ws-set">
    {themes.map(t => <figure key={t} className="ws-fig"><figcaption>{NAME[t]}, Desktop</figcaption><div className="ws-scroll"><div style={{ minWidth: 1024 }}><C t={t} bp="desktop" /></div></div></figure>)}
    <div className="ws-mobs">{themes.map(t => <figure key={t} className="ws-fig"><figcaption>{NAME[t]}, Mobile</figcaption><div style={{ width: 390 }}><C t={t} bp="mobile" /></div></figure>)}</div>
  </div>
)
function TemplatePart({ reduce }) {
  const [bp, setBp] = useState('desktop')
  return (
    <div className="ws-set">
      <div className="pp-seg" role="group" aria-label="Breakpoint">{[['desktop', 'Desktop 1440'], ['mobile', 'Mobile 390']].map(([k, l]) => <button key={k} type="button" aria-pressed={bp === k} onClick={() => setBp(k)}>{l}</button>)}</div>
      <div className="ws-scroll"><PageTemplate bp={bp} reduce={reduce} /></div>
    </div>
  )
}
export const PARTS = [
  { id: 'model', title: 'Web Slice / Model', Render: p => <Set C={ModelSlice} reduce={p.reduce} />, code: `<ModelSlice t="light" bp="desktop" name="Torcal" line="Bentley’s first electric car" />` },
  { id: 'technical-detail', title: 'Web Slice / Technical Detail', Render: p => <Set C={TechnicalDetail} reduce={p.reduce} />, code: `<TechnicalDetail t="dark" bp="desktop" />` },
  { id: 'curation-engine', title: 'Web Slice / Curation Engine', Render: p => <Set C={CurationSlice} reduce={p.reduce} />, code: `<CurationSlice t="glass" bp="desktop" mode="bentley" />  // the mode moves only the accent light` },
  { id: 'page-template', title: 'Web / Page Template', Render: TemplatePart, code: `<PageTemplate bp="desktop" />
// Header, Hero, Section Intro, Feature Split, Technical Detail, Curation Engine, Model, Banner, Footer
// Every slice is full width with a padded container; slices stack at 0 gap.` },
]
export default function WebSlices() { return null }
