// Web imagery and layout, from bentleymotors.com (14 Dec): image stacks, mosaics, grids and the frosted panel.
// Stacks drift apart very slightly as the page scrolls (parallax, Motion). Reduced motion: they stay still.
import React, { useEffect, useRef } from 'react'
import { WBtn } from './WebComponents.kit.jsx'
import './WebImagery.css'

// High resolution photographs (the originals held in the Figma file, 1,920 to 2,400 px wide). One name each;
// every slice of a page takes a different one.
const H = './ds/web/hi/'
export const IMG = {
  hero: [H + 'sunset.webp', 'Torcal at sunset, from the rear'],
  road: [H + 'road.webp', 'Torcal in green on a mountain road'],
  green: [H + 'studio-green.webp', 'Torcal in green, in the studio'],
  silver: [H + 'studio-silver.webp', 'Torcal in silver, in the studio'],
  front: [H + 'front-studio.webp', 'Torcal in green, from the front'],
  rear: [H + 'rear-top.webp', 'Torcal in green, from above and behind'],
  side: [H + 'side-studio.webp', 'Torcal in green, in profile'],
  seats: [H + 'interior-seats.webp', 'The cabin, front seats in pale leather'],
  dash: [H + 'interior-dash.webp', 'The dashboard, pale leather and walnut'],
  door: [H + 'door-detail.webp', 'Door detail: walnut, a bullseye vent and stitched leather'],
  quilt: [H + 'quilt.webp', 'Quilted leather, close up'],
  cabin: [H + 'cabin-cutaway.webp', 'The cabin seen from the side, dark leather'],
  grille: [H + 'grille-gold.webp', 'The matrix grille and headlights'],
  app: [H + 'app.webp', 'The Bentley app on a phone, on quilted leather'],
}
// earlier names, kept so nothing breaks
Object.assign(IMG, { models: IMG.front, torcal: IMG.green, torcalS: IMG.silver, owner: IMG.app, access: IMG.quilt, home: IMG.rear, webHero: IMG.grille })
const Img = ({ k, className }) => <img className={className} src={IMG[k][0]} alt={IMG[k][1]} loading="lazy" decoding="async" />

// Parallax: --p runs from -1 (below the fold) to 1 (leaving the top) as the element crosses the window or its scroller.
export function useParallax() {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el || (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return undefined
    let raf = 0
    const scrollers = []
    for (let p = el.parentElement; p; p = p.parentElement) { const o = getComputedStyle(p).overflowY; if (o === 'auto' || o === 'scroll') scrollers.push(p) }
    const tick = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const box = scrollers[0] ? scrollers[0].getBoundingClientRect() : { top: 0, height: window.innerHeight }
      const mid = r.top + r.height / 2 - (box.top + box.height / 2)
      const p = Math.max(-1, Math.min(1, -mid / (box.height / 2 + r.height / 2)))
      el.style.setProperty('--p', p.toFixed(3))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(tick) }
    tick()
    window.addEventListener('scroll', on, { passive: true }); scrollers.forEach(s => s.addEventListener('scroll', on, { passive: true }))
    window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on); scrollers.forEach(s => s.removeEventListener('scroll', on)) }
  }, [])
  return ref
}

// ---- Image Stack: a back image offset up and away, the front image over it. side: which way the back image sits.
export function ImageStack({ back = 'door', front = 'silver', side = 'right', className = '' }) {
  const ref = useParallax()
  return (
    <div ref={ref} className={'wi-stack ' + side + ' ' + className}>
      <Img k={back} className="wi-stack-back" />
      <Img k={front} className="wi-stack-front" />
    </div>
  )
}

// ---- Image Mosaic: one large image, a tall detail beside it set lower, a thin strip tucked underneath
export function ImageMosaic() {
  const ref = useParallax()
  return (
    <div ref={ref} className="wi-mosaic">
      <Img k="side" className="wi-m-main" />
      <Img k="quilt" className="wi-m-strip" />
      <Img k="door" className="wi-m-tall" />
    </div>
  )
}

// ---- Image Grid: tiles on the 12 column grid. layout: feature (one large, two small) or row (three equal)
export function ImageGrid({ layout = 'feature' }) {
  const keys = layout === 'feature' ? ['torcal', 'torcalS', 'models'] : ['green', 'silver', 'access']
  return <div className={'wi-grid ' + layout}>{keys.map((k, i) => <Img key={k} k={k} className={'wi-g' + i} />)}</div>
}

// ---- Frosted Panel: frosted glass over the image, the photograph bleeding through; a second, lighter pane offset behind it.
// align: left, centre or right. Text is white, the action the DS primary button.
export function FrostedPanel({ align = 'centre', image = 'green', eyebrow = 'Explore', title = 'Configure your perfect car', body = 'Limited only by your imagination, configure your perfect Bentley with the official Bentley configurator.', action = 'Create your own', breakpoint = 'desktop' }) {
  return (
    <section className={'wi-frost ' + align + ' ' + breakpoint}>
      <Img k={image} className="wi-frost-img" />
      <div className="wi-frost-panel">
        {/* the lighter square behind the panel: only its top and side show, so it is drawn as those two strips */}
        <i className="wi-frost-tab a" aria-hidden="true" /><i className="wi-frost-tab b" aria-hidden="true" />
        <span className="wi-frost-k">{eyebrow}</span>
        <h4 className="wi-frost-h">{title}</h4>
        <p className="wi-frost-b">{body}</p>
        <WBtn kind="primary">{action}</WBtn>
      </div>
    </section>
  )
}

// ---- Feature Stack: text beside an image stack (the Feature Split with stacked imagery)
export function FeatureStack({ image = 'right', breakpoint = 'desktop', back, front, title = 'Introducing the Torcal', body = 'With a progressive new look inspired by Bentley’s historic design DNA, it combines lifestyle-enhancing connectivity with intelligent passenger wellbeing and truly magnificent craftsmanship.' }) {
  return (
    <div className={'wi-fstack ' + image + ' ' + breakpoint}>
      <div className="wi-fstack-txt"><h4 className="wi-fstack-h">{title}</h4><p className="wi-fstack-b">{body}</p><WBtn kind="primary">Explore</WBtn></div>
      <ImageStack side={image === 'right' ? 'right' : 'left'} back={back || (image === 'right' ? 'dash' : 'quilt')} front={front || (image === 'right' ? 'rear' : 'side')} />
    </div>
  )
}
