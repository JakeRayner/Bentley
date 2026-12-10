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
    </div>
  )
}
