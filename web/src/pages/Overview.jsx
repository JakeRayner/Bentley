import React, { useEffect, useRef, useState } from 'react'
import './overview.css'
import { Icon } from '../icons.jsx'
import { NAV } from '../docs/nav.js'

// Landing page: the Torcal film behind the title, then the entry points.
const VIDEO = 'mRjNt7S6FVA' // "The All-New Bentley Torcal", Bentley Motors on YouTube
const POSTER = `https://i.ytimg.com/vi/${VIDEO}/maxresdefault.jpg`
const sec = s => NAV.find(n => n[0] === s)
const first = s => sec(s)[1][0][1][0][0]
const STYLES = ['white', 'green', 'ghost']

function Film() {
  const box = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let player, timer, dead = false
    const make = () => {
      if (dead || !box.current) return
      player = new window.YT.Player(box.current, {
        host: 'https://www.youtube-nocookie.com', videoId: VIDEO,
        playerVars: { autoplay: 1, mute: 1, controls: 0, playsinline: 1, rel: 0, modestbranding: 1, disablekb: 1, fs: 0, iv_load_policy: 3 },
        // show the film only once it is running and the player's own start-up controls have gone; loop by hand
        events: { onReady: e => { e.target.mute(); e.target.playVideo() }, onStateChange: e => { if (e.data === 1 && !timer) timer = setTimeout(() => !dead && setOn(true), 3200); if (e.data === 0) { e.target.seekTo(0); e.target.playVideo() } } },
      })
    }
    if (window.YT && window.YT.Player) make()
    else {
      const prev = window.onYouTubeIframeAPIReady
      window.onYouTubeIframeAPIReady = () => { prev && prev(); make() }
      if (!document.getElementById('yt-api')) { const s = document.createElement('script'); s.id = 'yt-api'; s.src = 'https://www.youtube.com/iframe_api'; document.head.appendChild(s) }
    }
    return () => { dead = true; clearTimeout(timer); try { player && player.destroy() } catch (e) { /* already gone */ } }
  }, [])
  return (
    <div className="ov-film" aria-hidden="true">
      <span className="ov-poster" style={{ backgroundImage: `url(${POSTER})` }} />
      <div className={'ov-video' + (on ? ' on' : '')}><div ref={box} /></div>
      <span className="ov-shade" />
    </div>
  )
}

export default function Overview() {
  const entries = ['Foundations', 'Components', 'Examples'].filter(sec)
  return (
    <div className="ov">
      <section className="ov-hero">
        <Film />
        <h1>Bentley<br />Design System</h1>
        <div className="ov-enter">
          <p>Foundations, components and examples for web, app and in-car</p>
          <nav aria-label="Sections">
            {entries.map((s, i) => <a key={s} className={'ov-btn ' + STYLES[i]} href={'#' + first(s)}>{s}<Icon name="arrowRight" size={16} /></a>)}
          </nav>
        </div>
      </section>
      <More />
    </div>
  )
}

// Under the film: the entry points, as frosted glass over the crystal and a shaft of light.
const FIGMA = 'https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26'
const BOOK = 'https://brand.bentley.co.uk/hub/516'
const START = [
  { t: 'Start Designing', i: 'comfort', h: FIGMA, ext: true },
  { t: 'Start Building', i: 'key', h: '#/foundations/tokens' },
]
const TILES = [
  { t: 'Components', i: 'grid', h: '#' + first('Components') },
  { t: 'Tokens', i: 'sliders', h: '#/foundations/tokens' },
  { t: 'Drive Modes', i: 'gauge', h: '#/foundations/drive-modes' },
  { t: 'Materials', i: 'sun', h: '#/foundations/materials' },
  { t: 'Templates', i: 'menu', h: '#/examples/templates' },
  { t: 'Icon Library', i: 'bell', h: '#/foundations/icons' },
]
const PLATFORMS = [
  { t: 'In-Car', i: 'car', h: '#/prototype/in-car' },
  { t: 'App', i: 'smartphone', h: '#/prototype/app' },
  { t: 'Website', i: 'wifi', h: '#/prototype/web' },
]
const RES = [
  { t: 'Figma Library', h: FIGMA },
  { t: 'Brand Book', h: BOOK },
  { t: 'Presentation', h: '#/deck', own: true },
]
const CRYS = { WebkitMask: 'url(./img/crystal-alpha.png) 0 0 / 100% 100% no-repeat', mask: 'url(./img/crystal-alpha.png) 0 0 / 100% 100% no-repeat' }
const ext = x => x.ext ? { target: '_blank', rel: 'noopener noreferrer' } : {}
const Go = () => <span className="ov-go" aria-hidden="true"><Icon name="arrowRight" size={16} /></span>

function More() {
  return (
    <section className="ov-more" aria-label="Get started">
      <div className="ov-light" aria-hidden="true"><span className="ov-crys" style={CRYS} /><span className="ov-shaft a" /><span className="ov-shaft b" /></div>
      <div className="ov-in">
        <p className="ov-lede">One design system for web, app and in-car, built on the Bentley Brand Book.</p>
        <div className="ov-two">{START.map(x => <a key={x.t} className="ov-g ov-start" href={x.h} {...ext(x)}><Icon name={x.i} size={32} /><h2>{x.t}</h2><Go /></a>)}</div>
        <div className="ov-grid">{TILES.map(x => <a key={x.t} className="ov-g ov-tile" href={x.h}><span className="ov-art"><Icon name={x.i} size={72} /></span><h2>{x.t}</h2><Go /></a>)}</div>
        <a className="ov-g ov-tile ov-wide" href="#/foundations/accessibility">
          <span className="ov-art ov-aa">{['#183319', '#dcd8c0', '#ffffff', '#040404'].map(c => <i key={c} style={{ background: c, color: c === '#183319' || c === '#040404' ? '#fff' : '#040404' }}>Aa</i>)}</span>
          <h2>Accessibility</h2><Go />
        </a>
        <h2 className="ov-h">Platforms</h2>
        <div className="ov-rows">{PLATFORMS.map(x => <a key={x.t} className="ov-g ov-row" href={x.h}><span className="ov-art"><Icon name={x.i} size={56} /></span><h3>{x.t}</h3><Go /></a>)}</div>
        <div className="ov-res">
          <h2 className="ov-h">Resources</h2>
          <ul>{RES.map(x => <li key={x.t}><a href={x.h} {...(x.own ? {} : { target: '_blank', rel: 'noopener noreferrer' })}>{x.t}<Icon name="arrowRight" size={14} /></a></li>)}</ul>
        </div>
      </div>
    </section>
  )
}
