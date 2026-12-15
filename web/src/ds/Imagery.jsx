// Imagery: how photographs are used in designs. Which crop each placement takes, how a landscape and a portrait
// master crop, and how text sits on an image. How photographs are taken (light, lenses, grading) is the
// Brand Book's subject, so this page links to it and does not repeat it.
// Every photograph here is official Bentley photography from the live-site capture.
import React from 'react'
import { RulesBox } from '../docs/DocKit.jsx'
import { Icon } from '../icons.jsx'
import './board.css'
import './Imagery.css'

const HERO = ['./ds/web/hero.webp', 'The Torcal in green, driving along a hillside road']
const STUDIO = ['./ds/web/split-green.webp', 'The Torcal in green, in a studio']
const HOUSE = ['./ds/web/card-models.webp', 'A Bentley parked in front of a modern house']
const BOOK = 'https://brand.bentley.co.uk/hub/516'

// One crop: the photograph in a frame of the placement's real ratio, panned so the whole car stays in frame.
const Crop = ({ img, w, h, show, tall, pos = '50% 50%', name, size, children }) => (
  <figure className="imy-crop">
    <div className="imy-frame" style={{ aspectRatio: `${w} / ${h}`, ...(tall ? { height: tall } : { width: show }) }}>
      <img src={img[0]} alt={img[1]} style={{ objectPosition: pos }} loading="lazy" decoding="async" />
      {children}
    </div>
    <figcaption><b>{name}</b>{size && <span>{size}</span>}</figcaption>
  </figure>
)

const RULES = [
  'Use Bentley Media or commissioned Bentley photography and film only.',
  'Never use AI to generate, produce or substantially contribute to any image or film.',
  'The whole car stays in frame. Pan the crop to the car.',
  'A landscape master crops down to 3:2. Portrait placements take a portrait master.',
  'Text sits on a scrim, at 4.5:1 or better.',
  'Never place the Bentley Wings on an image that makes them hard to read.',
]

export default function Imagery() {
  return (
    <article className="bd imy">
      <header><h1>Imagery</h1></header>

      <section className="bd-sec">
        <h2>Crops</h2>
        <div className="imy-row">
          <Crop img={HERO} w={1440} h={760} tall={208} name="Hero, desktop" size="1440 × 760" />
          <Crop img={HOUSE} w={390} h={640} tall={208} name="Hero, mobile" size="390 × 640" />
          <Crop img={STUDIO} w={840} h={700} tall={208} name="Feature split" size="840 × 700, mobile 390 × 325" />
          <Crop img={HOUSE} w={320} h={440} tall={208} name="Card" size="320 × 440" />
        </div>
      </section>

      <section className="bd-sec">
        <h2>Landscape and Portrait</h2>
        <h3 className="imy-k">Landscape master</h3>
        <div className="imy-row">
          <Crop img={HERO} w={21} h={9} tall={150} name="21:9" />
          <Crop img={HERO} w={16} h={9} tall={150} name="16:9" />
          <Crop img={HERO} w={3} h={2} tall={150} name="3:2" />
        </div>
        <h3 className="imy-k">Portrait master</h3>
        <div className="imy-row">
          <Crop img={HOUSE} w={1} h={2} tall={280} name="1:2" />
          <Crop img={HOUSE} w={9} h={16} tall={280} name="9:16" />
          <Crop img={HOUSE} w={4} h={5} tall={280} name="4:5" />
          <Crop img={HOUSE} w={1} h={1} tall={280} pos="50% 62%" name="1:1" />
        </div>
      </section>

      <section className="bd-sec">
        <h2>Text on Images</h2>
        <div className="imy-row">
          <Crop img={HERO} w={1440} h={760} tall={338} name="Desktop" size="Scrim: black, 0 to 60%, over the lower half">
            <span className="imy-scrim" />
            <div className="imy-txt"><b>The Torcal Range</b><span>A new world of automotive craft</span></div>
          </Crop>
          <Crop img={HOUSE} w={390} h={640} tall={338} pos="50% 100%" name="Mobile" size="The car sits above the text">
            <span className="imy-scrim" />
            <div className="imy-txt sm"><b>The Torcal Range</b><span>A new world of automotive craft</span></div>
          </Crop>
        </div>
      </section>

      <RulesBox title="Imagery Rules" items={RULES} />
      <a className="imy-book" href={BOOK} target="_blank" rel="noopener noreferrer">Photography and Film, Brand Book<Icon name="arrowRight" size={14} /></a>
    </article>
  )
}
