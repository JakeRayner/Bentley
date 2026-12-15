// Example: the website, built only from design system web components, as the Figma designs
// "Web A, Home" and "Web A, Torcal range" (3 Web and Configurator, Now, Design System Applied).
// The website does not switch mode. Each slice of a page picks Light or Dark (a Dark slice is flat black or glass over a photograph),
// so one page can carry all three. A glass card never carries a glass button: its action is the solid primary.
import React, { useRef, useState } from 'react'
import '../ds/board.css'
import '../ds/WebComponents.css'
import { Header, Hero, SectionIntro, AnchorNav, Footer, Card, Accordion, Slice } from '../ds/WebComponents.jsx'
import { FrostedPanel, FeatureStack, IMG } from '../ds/WebImagery.jsx'
import './website.css'
import { Inspector, I } from '../docs/Inspect.jsx'

const OWN = [
  ['Connected at all times', 'See where your Torcal is, how much charge it has and whether it is locked, wherever you are.'],
  ['Charging made easy', 'Start, stop and schedule charging from your phone, and set the charge limit you want.'],
  ['Parking made easy', 'Let the car measure the space and steer itself in while you watch.'],
  ['A car that knows the way to your garage', 'Teach it the manoeuvre once and it repeats it each time you come home.'],
  ['Reverse out of any tight spot', 'The car retraces the last stretch it drove, in reverse.'],
  ['Remote control for your car', 'Move the car in or out of a narrow space while standing beside it.'],
]
const CARDS = [
  [IMG.front, 'Models', 'Explore the Bentley Motors model range.'],
  [IMG.silver, 'Pre-Owned Bentley', 'Discover our range of exceptional Pre-Owned cars.'],
  [IMG.door, 'Accessories', 'Make your Bentley even more personal.'],
  [IMG.seats, 'Our Commitment', 'Explore what drives us.'],
]

// One slice of a page, in one theme. light: white paper. dark: flat black. glass: glass over a full-bleed photograph.

function Home() {
  return (
    <>
      <Slice><I n="Header" to="/components/web/header"><Header theme="light" breakpoint="desktop" /></I></Slice>
      <I n="Hero" to="/components/web/hero"><Hero title="Introducing the Torcal" sub="The first all-electric Bentley" /></I>
      <Slice><I n="Section Intro" to="/components/web/section-intro"><SectionIntro eyebrow="Since 1919" title="Bentley Motors" body="From W.O. Bentley, who founded Bentley Motors in 1919, to a team of over 4,000 people in Crewe today. In 2020 we launched Beyond100, our plan to lead the way in sustainable automotive craft." /></I></Slice>
      <Slice t="dark"><div className="wx-cards">{CARDS.map(([img, t, b]) => <I key={t} n="Card" to="/components/web/card"><Card img={img[0]} alt={img[1]} title={t} body={b} /></I>)}</div></Slice>
      <I n="Banner" to="/components/web/banner"><FrostedPanel align="left" image="grille" title="Mulliner" body="The bespoke offering at Bentley. A place where dreams are made real and nothing is impossible." action="Explore" /></I>
      <I n="Banner" to="/components/web/banner"><FrostedPanel align="centre" image="green" /></I>
      <I n="Banner" to="/components/web/banner"><FrostedPanel align="right" image="app" title="Ownership" body="Discover a connected ownership experience, from the app on your phone to the car on your drive." action="Explore" /></I>
      <Slice t="glass" image="quilt"><I n="Feature Stack" to="/components/web/feature-stack"><FeatureStack image="left" back="dash" front="rear" title="About Bentley" body="Bentley is on a journey into the future, one in which sustainability will be paramount." /></I></Slice>
      <Slice t="dark"><I n="Footer" to="/components/web/footer"><Footer breakpoint="desktop" /></I></Slice>
    </>
  )
}
function Range() {
  const [current, setCurrent] = useState('The Range')
  const root = useRef(null)
  const go = a => { setCurrent(a); const el = root.current && root.current.querySelector('[data-anchor="' + a + '"]'); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }) }
  return (
    <div ref={root}>
      <Slice><I n="Header" to="/components/web/header"><Header theme="light" breakpoint="desktop" /></I></Slice>
      <I n="Hero" to="/components/web/hero"><Hero image="road" /></I>
      <Slice><I n="Section Intro" to="/components/web/section-intro"><SectionIntro eyebrow="Torcal" title="The first all-new Bentley in a decade" body="The Torcal brings a groundbreaking vision to the electric age, with a progressive design and a cabin shaped around the people inside it." actions={[]} /></I></Slice>
      <div className="wx-sticky"><Slice><I n="Anchor Nav" to="/components/web/anchor-nav"><AnchorNav breakpoint="desktop" current={current} onChange={go} /></I></Slice></div>
      <div data-anchor="The Range"><Slice t="light"><I n="Section Intro" to="/components/web/section-intro"><SectionIntro /></I></Slice></div>
      <div data-anchor="Torcal S"><Slice t="dark"><I n="Feature Stack" to="/components/web/feature-stack"><FeatureStack image="right" back="cabin" front="silver" title="Torcal S" body="Delivering 876 bhp and 1,350 Nm of torque, the Torcal S is the most powerful production Bentley ever built." /></I></Slice></div>
      <div data-anchor="Torcal"><Slice t="light"><I n="Feature Stack" to="/components/web/feature-stack"><FeatureStack image="left" back="door" front="green" title="Torcal" body="The Torcal offers the perfect balance of exhilarating electric performance and progressive design." /></I></Slice></div>
      <div data-anchor="Accessories"><Slice t="glass" image="seats"><I n="Feature Stack" to="/components/web/feature-stack"><FeatureStack image="right" back="quilt" front="side" title="Accessories and aftersales service" body="Genuine Bentley accessories to personalise and protect your Torcal, from carbon fibre styling to tailored covers." /></I></Slice></div>
      <div data-anchor="Ownership"><Slice t="light"><I n="Feature Stack" to="/components/web/feature-stack"><FeatureStack image="left" back="app" front="dash" title="A digital ownership experience" body="Every Torcal is connected. Charge, park and control your car from your phone." /></I></Slice></div>
      <Slice><div className="wx-own">{OWN.map(([q, a]) => <I key={q} n="Accordion" to="/components/web/accordion"><Accordion title={q}><p>{a}</p></Accordion></I>)}</div></Slice>
      <I n="Banner" to="/components/web/banner"><FrostedPanel align="centre" image="front" eyebrow="Torcal" title="Create your Torcal" body="Choose your paint, wheels and interior, then save your commissioning code." action="Create your own" /></I>
      <Slice t="dark"><I n="Footer" to="/components/web/footer"><Footer breakpoint="desktop" /></I></Slice>
    </div>
  )
}
export default function Website({ shellLight }) {
  const [page, setPage] = useState('home')
  return (
    <article className="bd pp wx">
      <header className="pp-head"><h1>Website</h1><p className="pp-desc">The Home and Torcal range pages, built from the web components only. The website does not switch mode: each slice of a page uses Light or Dark, so one page can carry both. A Dark slice is black with light streaks, or glass over a photograph. A glass card over an image takes the solid button, never a glass one.</p></header>
      <div className="pp-bar"><div className="pp-seg" role="group" aria-label="Page">{[['home', 'Home'], ['range', 'Torcal Range']].map(([k, l]) => <button key={k} type="button" aria-pressed={page === k} onClick={() => setPage(k)}>{l}</button>)}</div></div>
      <Inspector><div className="wx-page wc-r" data-theme="daylight">{page === 'home' ? <Home /> : <Range />}</div></Inspector>
    </article>
  )
}
