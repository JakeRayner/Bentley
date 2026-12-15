import React, { useEffect, useRef, useState } from 'react'
import '../deck.css'
import { Icon } from '../icons.jsx'
import { checks } from '../directions.js'
import { SCRIPT, SECTIONS, notesFor } from '../deck-script.js'

// 47 slides, one per NEXT SLIDE cue in claude-context/SCRIPT-CLEAN.md, 15 minutes, 1920 x 1080, then an appendix for questions.
// The words live in ../deck-script.js (press N). The slides carry the pictures and a few words.
//
// Figma exports: drop public/deck/g/sNN.jpg (1920 x 1080, from the Figma page DECK SCREENS, section "Deck NN: ...") and slide NN shows it
// full-bleed instead of the layout below. Stepped slides also take sNNa.jpg and sNNb.jpg (and sNNc, sNNd on slide 38), crossfaded.
// No rebuild needed: the deck checks which exports exist when it opens. The list of what each slide uses is deck/slide-images.json.

const DIM = { 'screens/15-kombi': [5760, 1518], 'screens/40-surfaces': [4096, 2669], 'screens/43-a': [1930, 4196], 'screens/43-b': [1930, 4196], 'bm-torcal-interior': [3840, 2560], 'bm-torcal-dusk': [3840, 2560], 'bm-crystal-light': [3840, 3072], 'bm-crystal-cut': [1920, 1280], 'bm-crystal-hand': [1920, 2880], 'bm-gt-interior': [1920, 1280], 'app-dark': [402, 874], 'app-today': [402, 874], 'bg-inlay': [900, 859], 'car-today': [1300, 1241], 'f-app-ask': [1206, 2622], 'f-app-askdef': [1206, 2622], 'f-app-charge': [1206, 2622], 'f-app-dark': [1248, 2664], 'f-app-doors': [1206, 2622], 'f-app-glass': [1206, 2622], 'f-app-light': [1248, 2664], 'f-app-reply': [1206, 2622], 'f-dash': [2988, 1408], 'f-web-home': [1440, 1800], 'f-web-torcal': [1440, 1800], 'ff-web-dark': [1400, 927], 'ff-web-light': [1400, 927], 'inlay-photo': [1200, 688], 'p-material': [500, 261], 's-home-glass': [2400, 1500], 's-home-light': [2400, 1500], 'sl-app-dark': [804, 1748], 'sl-app-sport': [804, 1748], 'sl-web-dark': [1400, 875], 'w-prepare': [700, 700], 'web-today': [1440, 1222], 'x-concepts': [1600, 1093], 'x-patterns': [1640, 1119], 'f/opt1': [239, 520], 'f/opt3': [239, 520] }
const CAR = 1668 / 1592, PHONE = 402 / 874
const ar = n => (DIM[n] ? DIM[n][0] / DIM[n][1] : CAR)
const src = n => (n.includes('/') ? `./deck/${n}.jpg` : `./deck/g/${n}.jpg`)
const g = src
const nn = k => String(k).padStart(2, '0')

// ---------- frames: every box has the picture's own proportions, and the picture is contained, never cropped ----------
const Img = ({ n, to, step = 0, alt = '' }) => {
  const list = Array.isArray(to) ? [n, ...to] : to ? [n, to] : [n]
  return list.map((m, k) => <img key={m + k} src={src(m)} alt={k === 0 ? alt : ''} decoding="async" className={'x-l' + (k ? ' x-b' + (step >= k ? ' on' : '') : '')} />)
}
const ToCome = ({ label }) => <div className="x-tc"><b>Screen to come</b>{label && <span>{label}</span>}</div>
const Frame = ({ n, to, step, l, t, w, h, label, cls = '', todo }) => (
  <figure className={'x-f ' + cls} style={{ left: l, top: t, width: Math.round(w), height: Math.round(h) }}>
    {n ? <Img n={n} to={to} step={step} alt={label || ''} /> : <ToCome label={todo} />}
    {label && <figcaption className="x-lab">{label}</figcaption>}
  </figure>
)
// h sets the size; the width follows the screen's proportions
const Car = ({ h, ...p }) => <Frame {...p} h={h} w={h * CAR} cls="xcar" />
const Phone = ({ h, ...p }) => <Frame {...p} h={h} w={h * PHONE} cls="xphone" />
const Pic = ({ n, h, w, cls = '', ...p }) => { const a = ar(n); return <Frame n={n} {...p} w={w || h * a} h={h || w / a} cls={'xpic ' + cls} /> }

// The car screen in the cabin: the Torcal interior (f-dash), with the screen laid over the head unit at its real size and place.
// s is the zoom on the interior, cx/cy where the head unit lands on the slide.
const InCar = ({ screen = 'f-car-glass', to, step, s = 1.7, cx = 1180, cy = 540 }) => (
  <div className="x-situ">
    <img className="x-cabin" src={g('f-dash')} alt="The Torcal cabin" style={{ width: 2988 * s, left: cx - 1497 * s, top: cy - 676 * s }} />
    <div className="x-hu" style={{ left: cx - 193 * s, top: cy - 184 * s, width: 386 * s, height: 386 * s / CAR }}><Img n={screen} to={to} step={step} alt="In-car home" /></div>
  </div>
)

const H = ({ children, top = 96, w, size }) => <h1 className={'x-h' + (size ? ' ' + size : '')} style={{ top, width: w }}>{children}</h1>
const Sub = ({ children, top = 186, w }) => <p className="x-sub" style={{ top, width: w }}>{children}</p>
const Go = ({ href, children, style, blank }) => <a className="dbtn" href={href} style={style} target={blank ? '_blank' : undefined} rel={blank ? 'noreferrer' : undefined}>{children}<Icon name="arrowRight" size={20} /></a>

// ---------- diagrams, inline SVG: 1 px lines, Bentley Light, Bentley Green and Heritage White, square corners ----------
const GREEN = '#183319', HW = '#DCD8C0'
const T = ({ x, y, children, size = 28, w = 300, fill = 'currentColor', anchor = 'start', ls, ex }) => (
  <text x={x} y={y} fontSize={size} fontWeight={ex ? 400 : 300} fill={fill} textAnchor={anchor} fontFamily={ex ? "'Bentley Expanded', Bentley, sans-serif" : 'Bentley, sans-serif'} letterSpacing={ls}>
    {[].concat(children).map((c, k) => <tspan key={k} x={x} dy={k ? size * 1.3 : 0}>{c}</tspan>)}
  </text>
)
const ProcessSVG = () => {
  const steps = [['Discovery,', 'benchmarking', 'and research'], ['Exploration'], ['Review and refine'], ['Final design']]
  return (
    <svg className="x-svg" style={{ left: 120, top: 300, width: 1680, height: 580 }} viewBox="0 0 1680 580" aria-label="Process: discovery, benchmarking and research, then exploration, then review and refine, then final design">
      {steps.map((s, k) => (
        <g key={k}>
          <T x={k * 430} y={24} size={18} ex ls="5">{'0' + (k + 1)}</T>
          <T x={k * 430} y={84} size={40}>{s}</T>
          <line x1={k * 430} y1={250} x2={k * 430} y2={560} stroke={HW} strokeOpacity=".3" strokeWidth="1" />
        </g>
      ))}
      {/* the shape of the work: open out to find the edges, then close in on one design */}
      <g transform="translate(0 60)">
      <path d="M0 345 C 220 345 300 215 560 215 C 820 215 900 215 1060 260 C 1200 300 1300 345 1560 345 C 1300 345 1200 390 1060 430 C 900 475 820 475 560 475 C 300 475 220 345 0 345 Z" fill="none" stroke={HW} strokeWidth="1" />
      <line x1="0" y1="345" x2="1620" y2="345" stroke={HW} strokeWidth="1" strokeDasharray="2 8" />
      <rect x="1556" y="337" width="16" height="16" fill={HW} />
      <path d="M1600 337 L1616 345 L1600 353" fill="none" stroke={HW} strokeWidth="1" />
      </g>
    </svg>
  )
}
const ThemesSVG = () => {
  const P = [
    { x: 0, name: 'Light', job: 'The Brand Book', lines: ['Bentley Green and Heritage White on white', 'Phone in light mode'], fill: '#ffffff', ink: '#040404', head: GREEN, sw: true },
    { x: 860, name: 'Dark', job: 'Dark glass on black', lines: ['The car, and the app by default', 'Phone in dark mode'], fill: 'url(#gl)', ink: '#ffffff', head: '#ffffff', edge: 'rgba(255,255,255,.34)', glass: true },
  ]
  return (
    <svg className="x-svg" style={{ left: 120, top: 250, width: 1680, height: 700 }} viewBox="0 0 1680 700" aria-label="Two modes, Light and Dark, on one shared system">
      <defs>
        <linearGradient id="gl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffffff" stopOpacity=".2" /><stop offset=".55" stopColor="#ffffff" stopOpacity=".06" /><stop offset="1" stopColor="#ffffff" stopOpacity=".12" /></linearGradient>
      </defs>
      {P.map(p => (
        <g key={p.name}>
          <rect x={p.x} y="0" width="820" height="460" fill={p.fill} stroke={p.edge || 'none'} strokeWidth="1" />
          {p.glass && <line x1={p.x + 1} y1="1" x2={p.x + 819} y2="1" stroke="#ffffff" strokeOpacity=".6" strokeWidth="1" />}
          <T x={p.x + 56} y={116} size={80} fill={p.head}>{p.name}</T>
          <T x={p.x + 56} y={206} size={34} fill={p.ink}>{p.job}</T>
          <line x1={p.x + 56} y1="244" x2={p.x + 764} y2="244" stroke={p.ink} strokeOpacity=".25" strokeWidth="1" />
          <T x={p.x + 56} y={300} size={28} fill={p.ink}>{p.lines}</T>
          {p.sw && <g><rect x={p.x + 56} y="384" width="40" height="40" fill={GREEN} /><rect x={p.x + 108} y="384" width="40" height="40" fill={HW} /><rect x={p.x + 160} y="384" width="40" height="40" fill="#ffffff" stroke="#040404" strokeOpacity=".3" strokeWidth="1" /></g>}
          {p.glass && <T x={p.x + 56} y={414} size={22} fill={HW}>Reduce transparency falls back to flat</T>}
          <line x1={p.x + 410} y1="460" x2={p.x + 410} y2="560" stroke="#ffffff" strokeOpacity=".5" strokeWidth="1" />
        </g>
      ))}
      <rect x="0.5" y="560.5" width="1679" height="139" fill="none" stroke={HW} strokeOpacity=".7" strokeWidth="1" />
      <T x={48} y={622} size={18} ex ls="5" fill={HW}>ONE SHARED SYSTEM</T>
      <T x={48} y={668} size={30} fill="#ffffff">Variables, type, colour roles, icons, grid and how components behave</T>
    </svg>
  )
}
// home template, drawn on the car screen's own grid (1668 x 1592): hero above the crease at y 1070, widget zone below, climate status bar at the foot
const TemplateSVG = () => (
  <svg className="x-l" viewBox="0 0 1668 1592" aria-label="Home screen template">
    <rect x="0" y="0" width="1668" height="1592" fill="#070707" />
    <g fill="none" stroke="#ffffff" strokeWidth="1" vectorEffect="non-scaling-stroke">
      <rect x="0.5" y="0.5" width="1667" height="1591" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />
      <line x1="0" y1="90" x2="1668" y2="90" strokeOpacity=".3" vectorEffect="non-scaling-stroke" />
      {[480, 600, 720, 840].map(x => <rect key={x} x={x} y="30" width="34" height="34" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />)}
      {/* hero: the owner's choice */}
      <rect x="60" y="150" width="1548" height="860" strokeOpacity=".35" strokeDasharray="6 10" vectorEffect="non-scaling-stroke" />
      <path d="M520 760 L640 620 L1060 600 L1180 760 Z M600 760 v40 M1100 760 v40" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />
      {/* widget zone */}
      {[[60, 1110, 520], [620, 1110, 500], [1160, 1110, 448]].map(([x, y, w]) => <rect key={x} x={x} y={y} width={w} height="320" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />)}
      {/* climate status bar */}
      <line x1="0" y1="1480" x2="1668" y2="1480" strokeOpacity=".3" vectorEffect="non-scaling-stroke" />
      {[60, 300, 540, 780, 1020, 1260, 1500].map(x => <line key={x} x1={x} y1="1536" x2={x + 110} y2="1536" strokeOpacity=".5" vectorEffect="non-scaling-stroke" />)}
    </g>
    <line x1="0" y1="1070" x2="1668" y2="1070" stroke={HW} strokeWidth="1" vectorEffect="non-scaling-stroke" />
    <T x={1608} y={1056} size={36} fill={HW} anchor="end">The crease, y 1070</T>
  </svg>
)
const ForumSVG = () => {
  const who = ['Brand', 'HMI', 'Engineering', 'Digital', 'Retail', 'Material experts', 'Dealership']
  const cx = 470, cy = 380, r = 260
  return (
    <svg className="x-svg" style={{ left: 120, top: 270, width: 1680, height: 700 }} viewBox="0 0 1680 720" aria-label="Making it real: one design forum, and aligned delivery">
      <T x={0} y={24} size={18} ex ls="5" fill={HW}>THE FORUM</T>
      {who.map((w, k) => {
        const a = -Math.PI / 2 + k * 2 * Math.PI / who.length, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), right = Math.cos(a) > 0.2, left = Math.cos(a) < -0.2
        return (
          <g key={w}>
            <line x1={cx} y1={cy} x2={x} y2={y} stroke="#ffffff" strokeOpacity=".35" strokeWidth="1" />
            <rect x={x - 6} y={y - 6} width="12" height="12" fill="#ffffff" />
            <T x={x + (right ? 24 : left ? -24 : 0)} y={y + (Math.sin(a) < -0.9 ? -24 : Math.sin(a) > 0.5 ? 44 : 10)} size={28} anchor={right ? 'start' : left ? 'end' : 'middle'} fill="#ffffff">{w}</T>
          </g>
        )
      })}
      <rect x={cx - 130} y={cy - 46} width="260" height="92" fill="#040404" stroke={HW} strokeWidth="1" />
      <T x={cx} y={cy + 10} size={30} anchor="middle" fill={HW}>Design forum</T>

      <g transform="translate(900 0)">
        <T x={0} y={24} size={18} ex ls="5" fill={HW}>DELIVERY</T>
        {[['Car', 230], ['App', 390], ['Web', 550]].map(([n, y]) => (
          <g key={n}><T x={0} y={y + 10} size={30} fill="#ffffff">{n}</T><line x1="110" y1={y} x2="780" y2={y} stroke="#ffffff" strokeOpacity=".3" strokeWidth="1" /></g>
        ))}
        {/* car: one version for a model cycle */}
        <rect x="110.5" y="206.5" width="669" height="47" fill="none" stroke={HW} strokeWidth="1" />
        <T x={130} y={240} size={24} fill={HW}>One version for a model cycle</T>
        {/* app and web move faster */}
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(k => <rect key={k} x={130 + k * 78} y={378} width="24" height="24" fill="none" stroke="#ffffff" strokeWidth="1" />)}
        {Array.from({ length: 22 }, (_, k) => <line key={k} x1={130 + k * 29} y1={538} x2={130 + k * 29} y2={562} stroke="#ffffff" strokeWidth="1" />)}
        {/* OTA lands with the matching app release */}
        <line x1="520" y1="130" x2="520" y2="402" stroke={HW} strokeWidth="1" strokeDasharray="4 6" />
        <rect x="508" y="378" width="24" height="24" fill={HW} />
        <rect x="510" y="220" width="20" height="20" fill={HW} />
        <T x={520} y={110} size={24} anchor="middle" fill={HW}>Over the air, with the matching app release</T>
        {/* validated before launches and marketing */}
        <line x1="110" y1="160" x2="110" y2="600" stroke="#ffffff" strokeWidth="1" />
        <T x={110} y={650} size={24} fill="#ffffff">Validated before launches and marketing</T>
      </g>
    </svg>
  )
}

// ---------- the 47 slides ----------
// Visual direction (Jake's reference board, 16 Dec): predominantly black, light only for the Brand Book and website moments.
// Screen slides carry no words on screen: only the mockup and the small "AI-generated stand-in" caption. The words are in the notes.
// Every screen is a real Figma frame, exported on its own (public/deck/screens/<slide>-<name>.jpg) and composed here.
// Car screens: first in the cabin (in situ), then a click shows them large on black.
// t: tone. ai: shows a car render, the Ask Bentley orb or a material plate, so it carries "AI-generated stand-in".
// views: the slide's states, crossfaded one to the next on a click (560 ms). auto: views that move on by themselves after 1.5 s.
const S_ = n => 'screens/' + n
const TOP = 80, BIG = 840 // screen slides: frames from y 80, up to 840 high, above the footer
const PH = (h, android) => (h - 24) * (android ? 412 / 915 : PHONE) + 24 // a phone in its frame: total width for a total height

// The cabin (Jake's mockup, Figma 995:72077): the head unit screen sits at x 832, y 336, 332 x 317 on the 1920 x 1080 photo
const CarMockup = ({ src }) => (
  <div className="x-mock">
    <img className="x-mock-bg" src={g('cabin-mockup')} alt="The Torcal cabin" />
    <div className="x-mock-hu"><img src={g(S_(src))} alt="Head unit" /><i className="x-sheen" /></div>
    <i className="x-mock-shade" />
  </div>
)
// a phone in a simple black device frame (radius 56, 12 px bezel)
const PhoneF = ({ n, l, t, h, android, todo, label }) => {
  const w = PH(h, android)
  return (
    <figure className="x-dev" style={{ left: l, top: t, width: Math.round(w), height: h }}>
      {n ? <img src={g(S_(n))} alt="" decoding="async" /> : <ToCome label={todo} />}
      {label && <figcaption className="x-lab c">{label}</figcaption>}
    </figure>
  )
}
// a web page in a thin browser frame, the top of the page shown (cover, from the top)
const Browser = ({ n, l, t, w, h }) => (
  <figure className="x-web" style={{ left: l, top: t, width: Math.round(w), height: Math.round(h) }}>
    <div className="x-bar"><i /><i /><i /><span /></div>
    <img src={g(S_(n))} alt="" decoding="async" />
  </figure>
)
const CarS = ({ n, ...p }) => <Car n={S_(n)} {...p} />
// one car screen, large on black
const Big = ({ n }) => <CarS n={n} l={(1920 - BIG * CAR) / 2} t={TOP} h={BIG} />
// a car screen and a phone side by side; phoneFirst puts the phone on the left
const Duo = ({ car, phone, phoneFirst, android, h = BIG }) => {
  const cw = h * CAR, pw = PH(h, android), gap = 120, l = (1920 - cw - pw - gap) / 2
  return (<>
    <CarS n={car} l={phoneFirst ? l + pw + gap : l} t={TOP + (BIG - h) / 2} h={h} />
    <PhoneF n={phone} android={android} l={phoneFirst ? l : l + cw + gap} t={TOP + (BIG - h) / 2} h={h} />
  </>)
}
// a row of phones, centred
const Phones = ({ ns, h = BIG, gap = 120, labels = [] }) => { const w = PH(h), l = (1920 - ns.length * w - (ns.length - 1) * gap) / 2; return ns.map((n, k) => <PhoneF key={n + k} n={n} l={l + k * (w + gap)} t={TOP + (BIG - h) / 2 - (labels.length ? 20 : 0)} h={h} label={labels[k]} />) }
// three car screens in a row, full width
const Row3 = ({ ns }) => { const w = (1680 - 80) / 3, h = w / CAR; return ns.map((n, k) => <CarS key={n} n={n} l={120 + k * (w + 40)} t={(986 - h) / 2} h={h} />) }
// four car screens, two by two
const Grid4 = ({ ns }) => { const h = 420, w = h * CAR, l = (1920 - 2 * w - 40) / 2; return ns.map((n, k) => <CarS key={n} n={n} l={l + (k % 2) * (w + 40)} t={TOP + (k > 1 ? h + 20 : 0)} h={h} />) }
const No = ({ children, top }) => <span className="ey x-ey" style={{ top }}>{children}</span>
const situ = n => () => <CarMockup src={n} />

// icons for the brief and the demo links: 1 px strokes
const Ico = ({ k, s = 56 }) => {
  const P = {
    system: <><rect x="3" y="3" width="7" height="7" /><rect x="14" y="3" width="7" height="7" /><rect x="3" y="14" width="7" height="7" /><circle cx="17.5" cy="17.5" r="3.5" /></>,
    screens: <><rect x="2" y="4" width="13" height="10" /><path d="M6 18h5M8.5 14v4" /><rect x="17" y="7" width="5" height="11" /></>,
    concept: <><path d="M12 3l2.2 5.6L20 9.4l-4.4 3.9L17 19l-5-3-5 3 1.4-5.7L4 9.4l5.8-.8z" /></>,
    desktop: <><rect x="2" y="4" width="20" height="13" /><path d="M8 21h8M12 17v4" /></>,
    figma: <><path d="M9 3h3v6H9a3 3 0 010-6zM12 3h3a3 3 0 010 6h-3zM9 9h3v6H9a3 3 0 010-6zM9 15h3v3a3 3 0 11-3-3z" /><circle cx="15" cy="12" r="3" /></>,
  }
  return <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" aria-hidden="true">{P[k]}</svg>
}
const Lk = ({ href, k, children, top, blank }) => <a className="x-lk" href={href} style={{ top }} target={blank ? '_blank' : undefined} rel={blank ? 'noreferrer' : undefined}><Ico k={k} s={36} /><span>{children}</span></a>
const Cover = ({ n, pos = 'center' }) => <img className="x-cover" src={g(n)} alt="" style={{ objectPosition: pos }} />
const Board = k => () => <img className="x-full" src={g(S_('38-board-' + k))} alt="Mood board" />
// car screens in a row with labels
const Cars = ({ ns, labels = [], h = 620 }) => { const w = h * CAR, gap = 40, l = (1920 - ns.length * w - (ns.length - 1) * gap) / 2; return ns.map((n, k) => <CarS key={n + k} n={n} l={l + k * (w + gap)} t={TOP + (BIG - h) / 2 - 20} h={h} label={labels[k]} />) }

const X = [
  { t: 'dark', r: () => (<>
    <div className="bgi"><img src={g('bm-torcal-interior')} alt="" /></div>
    <No top={300}>Design task</No>
    <H top={350} size="hero shine">Bentley Design System<br />and Concept</H>
    <i className="x-rule" style={{ top: 632 }} />
    <div className="x-meta" style={{ top: 668 }}><span>Jake Rayner</span><span>16 December 2026</span></div>
  </>) },
  { t: 'dark', r: () => (<>
    <div className="bgi rt"><img src={g('jr-app-seat')} alt="The My Bentley app, 2018 to 2021" /></div>
    <span className="ey" style={{ left: 1180, top: 330 }}>2018 to 2021</span>
    <h1 className="x-h big" style={{ left: 1180, top: 380, width: 660 }}>The First UX Playbook</h1>
  </>) },
  { t: 'dark', r: () => (<>
    <H top={140} size="big">The Brief</H>
    <ol className="x-list" style={{ top: 420 }}>
      <li><Ico k="system" /><span className="ey">01</span><b>One Design System</b><i>Car, web and mobile, aligned to the Brand Book</i></li>
      <li><Ico k="screens" /><span className="ey">02</span><b>Three Screens From It</b><i>In-car home, app landing page, web page</i></li>
      <li><Ico k="concept" /><span className="ey">03</span><b>A New Concept</b><i>From scratch</i></li>
    </ol>
  </>) },
  { t: 'dark', r: () => (<><H>Process</H><ProcessSVG /></>) },
  { t: 'light', cap: 'The Brand Book Is Light', sub: 'So is the website, and the app', r: () => { const h = 800, w = h * ar('web-today'), pw = h * PHONE, l = (1920 - w - pw - 120) / 2; return (<><Pic n="web-today" l={l} t={TOP + 20} h={h} /><Phone n="app-today" l={l + w + 120} t={TOP + 20} h={h} /></>) } },
  { t: 'dark', cap: 'The Car Is Dark', sub: 'Glare, contrast, glanceability', foot: false, r: () => <Cover n="torcal-press" pos="right center" /> },
  { t: 'dark', cap: 'Three Touchpoints, Three Different Bentleys', r: () => { const h = 620, a = h * ar('web-today'), b = h * PHONE, c = h * CAR, gap = (1680 - a - b - c) / 2; return (<><Pic n="web-today" l={120} t={150} h={h} label="Website" /><Phone n="app-today" l={120 + a + gap} t={150} h={h} label="App" /><Car n="car-today" l={120 + a + b + 2 * gap} t={150} h={h} label="HMI" /></>) } },
  { t: 'dark', foot: false, r: () => (<>
    <div className="x-half l" /><div className="x-half r"><img src={g('plate-glass')} alt="" /></div>
    <h1 className="x-h x-ctr" style={{ top: 120 }}>One System, Two Modes</h1>
    <div className="x-card lt" style={{ left: 200, top: 400 }}><b>Light</b><span>The Brand Book</span></div>
    <div className="x-card dk2" style={{ left: 1160, top: 400 }}><b>Dark</b><span>Glass on black</span></div>
    <p className="x-note" style={{ left: 1160, top: 760 }}>Reduce transparency falls back to flat</p>
  </>) },
  { t: 'dark', cap: 'The Car', views: [situ('09-car-home'), () => <Big n="09-car-home" />] },
  { t: 'dark', cap: 'The App Follows the Phone', r: () => <Phones ns={['10-app-light', '10-app-glass', '10-app-flatdark']} labels={['Light', 'Dark', 'Reduce transparency']} h={760} gap={160} /> },
  { t: 'dark', cap: 'Website and Configurator', views: [
    () => (<><Browser n="11-web-desktop" l={120} t={TOP} w={1800 - 120 - PH(BIG) - 60} h={BIG} /><PhoneF n="11-web-mobile" l={1800 - PH(BIG)} t={TOP} h={BIG} /></>),
    () => <Browser n="11-web-today" l={(1920 - 1300) / 2} t={TOP} w={1300} h={BIG} />,
    () => (<><Browser n="11-config-1" l={120} t={TOP + 140} w={820} h={673 + 32} /><Browser n="11-config-2" l={980} t={TOP + 140} w={820} h={673 + 32} /></>),
  ] },
  { t: 'dark', cap: 'The Curation Engine, on Every Screen', r: () => { const h = 600, t = TOP + 100, cw = h * CAR, pw = PH(h), gap = 48, l = (1920 - 2 * cw - pw - 2 * gap) / 2; return (<><CarS n="12-car-mode-a" l={l} t={t} h={h} label="Comfort" /><CarS n="12-car-mode-b" l={l + cw + gap} t={t} h={h} label="Sport" /><PhoneF n="12-app-refresh" l={l + 2 * (cw + gap)} t={t} h={h} label="App, Refresh" /></>) } },
  { t: 'dark', r: () => (<>
    <H top={300} w={560} size="big">The Design System</H>
    <Lk href="#/" k="desktop" top={600}>Web design system</Lk>
    <Lk href="https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=735-112575" k="figma" top={672} blank>Figma</Lk>
    <Pic n="ds-home-light" l={760} t={190} w={1040} cls="ol" />
  </>) },
  { t: 'dark', cap: 'Home Screen Template', views: [0, 1].map(v => () => {
    const h = BIG, w = h * CAR, z = y => y / 1592 * h
    return (<>
      <CarS n={v ? '09-car-home' : '14-template'} l={120} t={TOP} h={h} />
      <div className="x-zones" style={{ left: 120 + w + 72, top: TOP, height: h }}>
        <div style={{ top: z(160) }}><span className="ey">01</span><b>Hero</b><span>The owner's choice</span></div>
        <div style={{ top: z(1110) }}><span className="ey">02</span><b>Widget Zone</b><span>From the widget library</span></div>
        <div style={{ top: z(1460) }}><span className="ey">03</span><b>Climate Status</b></div>
      </div>
    </>)
  }) },
  { t: 'dark', cap: 'Head Unit and Kombi', views: [
    () => (<><div className="x-crop" style={{ height: 690 }}><CarMockup src="09-car-home" /></div><Pic n={S_('15-kombi')} l={(1920 - 1300) / 2} t={700} w={1300} /></>),
    () => (<><CarS n="09-car-home" l={(1920 - 500 * CAR) / 2} t={TOP} h={480} /><Pic n={S_('15-kombi')} l={(1920 - 1560) / 2} t={580} w={1560} /></>),
  ] },
  { t: 'dark', cap: 'Climate, Car and App', r: () => <Duo car="16-car-climate" phone="16-app-climate" /> },
  { t: 'dark', cap: 'Controls Around the Car, and Charging', views: [situ('17-car-home'), () => {
    const h = 620, t = TOP + 90, pw = PH(h)
    return (<><CarS n="17-car-home" l={120} t={t} h={h} /><CarS n="17-car-charging" l={120 + h * CAR + 40} t={t} h={h} /><PhoneF n="17-app-charging" l={1800 - pw} t={t} h={h} /></>)
  }] },
  { t: 'dark', cap: 'Customising the Controls', r: () => <Big n="18-car-controls" /> },
  { t: 'dark', cap: 'Rest Views', r: () => <Cars ns={['19-rest-1', '19-rest-2', '19-rest-3']} labels={['The car, in the mode\'s light', 'Clock and photo', 'Time only']} h={510} /> },
  { t: 'dark', cap: 'Media, Navigation and CarPlay', r: () => <Cars ns={['20-full-1', '20-full-2', '20-full-3']} labels={['Media', 'Navigation', 'CarPlay']} h={510} /> },
  { t: 'dark', cap: 'App and Web', r: () => (<><PhoneF n="10-app-light" l={120} t={TOP} h={BIG} /><Browser n="11-web-desktop" l={120 + PH(BIG) + 80} t={TOP} w={1800 - 120 - PH(BIG) - 80} h={BIG} /></>) },
  { t: 'dark', cap: 'One Product, Car and App', views: [() => <Cars ns={['22-car-a', '22-car-b']} labels={['Comfort', 'Sport']} h={760} />, () => <Duo phoneFirst phone="22-app-send" car="22-car-sent" />],
    links: () => (<><Go href="./?demo=1#/prototype/in-car" style={{ left: 1680, top: 24 }}>Car</Go><Go href="#/prototype/app" style={{ left: 1520, top: 24 }}>App</Go></>) },
  { t: 'dark', cap: 'Climate, Closed and Open', views: [() => <Duo car="09-car-home" phone="16-app-home" />, () => <Duo car="16-car-climate" phone="16-app-climate" />] },
  { t: 'dark', cap: 'Doors and Sunroof', views: [() => <Duo car="24-car-doors" phone="24-app-doors" />, () => <Duo car="24-car-sunroof" phone="24-app-sunroof" />] },
  { t: 'dark', cap: 'Detox and Splash', r: () => <Duo car="25-car-detox" phone="25-app-splash-ios" /> },
  { t: 'dark', cap: 'Set the Car Up From the App', r: () => <Big n="26-car-result" /> },
  { t: 'dark', cap: 'Calendar to Car', views: [() => <Duo phoneFirst phone="27-app-calendar" car="09-car-home" />, () => <Duo phoneFirst phone="27-app-calendar" car="27-car-next" />] },
  { t: 'dark', cap: 'Ask Bentley and Preconditioning', views: [() => <Duo car="28-car-ask-1" phone="28-app-ask" />, () => {
    const h = 720, t = TOP + 60, cw = h * CAR, pw = PH(h), gap = 48, l = (1920 - cw - 2 * pw - 2 * gap) / 2
    return (<><CarS n="28-car-ask-2" l={l} t={t} h={h} /><PhoneF n="28-app-precon" l={l + cw + gap} t={t} h={h} /><PhoneF n="12-app-refresh" l={l + cw + pw + 2 * gap} t={t} h={h} /></>)
  }] },
  { t: 'dark', cap: 'Apps, Car and App', r: () => <Duo car="29-car-apps" phone="29-app-apps" /> },
  { t: 'dark', r: () => (<>
    <H top={300} size="big">Group-Aligned.<br />Industry-Proven.</H>
    <div className="x-cols" style={{ top: 640 }}>
      <div><span className="ey">01</span><b>Torcal and Cayenne Electric</b><i>PPE, Premium Platform Electric</i></div>
      <div><span className="ey">02</span><b>Widgets and the 3D Car</b><i>As at Li Auto</i></div>
    </div>
  </>) },
  { t: 'dark', cap: 'Render Driven', r: () => <Grid4 ns={['16-car-climate', '24-car-doors', '17-car-charging', '31-car-tyres']} /> },
  { t: 'dark', cap: 'Part One, Together', r: () => {
    const cars = ['09-car-home', '17-car-charging', '22-car-b', '25-car-detox'], h = 400, cw = h * CAR, pw = h * PHONE, t1 = 96, t2 = t1 + h + 24
    return (<>
      {cars.map((n, k) => <CarS key={n} n={n} l={120 + k * (cw + 24)} t={t1} h={h} />)}
      <Phone n={S_('10-app-glass')} l={120 + 4 * (cw + 24)} t={t1} h={h} />
      {['10-app-light', '16-app-home', '24-app-doors', '17-app-charging', '28-app-ask'].map((n, k) => <Phone key={n} n={S_(n)} l={120 + k * (pw + 24)} t={t2} h={h} />)}
      <Frame n={S_('11-web-desktop')} l={120 + 5 * (pw + 24)} t={t2} w={h * 0.8} h={h} cls="x-top" />
      <CarS n="20-full-2" l={120 + 5 * (pw + 24) + h * 0.8 + 24} t={t2} h={h} />
    </>)
  } },
  { t: 'dark', r: () => (<>
    <div className="bgi"><img src={g('bm-crystal-light')} alt="" /></div>
    <No top={300}>Part 2</No>
    <H top={350} size="hero shine">A New Standard</H>
  </>) },
  { t: 'dark', cap: 'Glass', views: [Board(1), () => <Duo car="34-car-glass" phone="34-app-glass" />] },
  { t: 'dark', cap: 'Metal and Stone', views: [Board(2), () => <Duo car="35-car" phone="35-app" />] },
  { t: 'dark', cap: 'Wood and Copper', views: [Board(3), () => <Duo car="36-car" phone="36-app" />] },
  { t: 'dark', cap: 'Flat', views: [Board(4), () => <Duo car="37-car" phone="37-app" />] },
  { t: 'dark', cap: 'Mood Boards', r: () => [1, 2, 3, 4].map(k => <Pic key={k} n={S_('38-board-' + k)} l={120 + ((k - 1) % 2) * 850} t={TOP + (k > 2 ? 430 : 0)} w={830} h={410} cls="x-top" />) },
  { t: 'dark', cap: 'All Directions Together', r: () => <Grid4 ns={['34-car-glass', '35-car', '36-car', '37-car']} /> },
  { t: 'dark', cap: 'Surface Options in Situ', r: () => <Pic n={S_('40-surfaces')} l={(1920 - 840 * 4096 / 2669) / 2} t={TOP} h={840} /> },
  { t: 'dark', cap: 'Flat Designs', views: [() => <Duo car="41-car-1" phone="41-app-1" />, () => <Duo car="41-car-2" phone="41-app-2" />] },
  { t: 'dark', cap: 'More Glass', r: () => <Grid4 ns={['42-1', '42-2', '42-3', '42-4']} /> },
  { t: 'dark', cap: 'Bentley Glass and iOS Glass', r: () => { const h = BIG, w = h * 1930 / 4196, l = (1920 - 2 * w - 200) / 2; return (<><Pic n={S_('43-a')} l={l} t={TOP} h={h - 60} cls="xc" label="iOS-style glass" /><Pic n={S_('43-b')} l={l + w + 200} t={TOP} h={h - 60} cls="xc" label="Bentley glass" /></>) } },
  { t: 'dark', r: () => {
    const items = [['bm-crystal-cut', 'Develop'], ['bm-crystal-hand', 'Capture'], ['bg-inlay', 'Digital Material'], ['f-car-glass', 'The UI on Top']], w = 390, base = 760
    return (<>
      <H top={140}>Physical to Digital</H>
      {items.map(([n, b], k) => { const h = Math.min(w / ar(n), 380); return (
        <React.Fragment key={b}>
          <Pic n={n} l={120 + k * 430} t={base - h} h={h} />
          <div className="x-step" style={{ left: 120 + k * 430, top: base + 28 }}><span className="ey">{'0' + (k + 1)}</span><b>{b}</b></div>
        </React.Fragment>
      ) })}
    </>)
  } },
  { t: 'dark', r: () => (<><H top={140}>Making It Real</H><ForumSVG /></>) },
  { t: 'dark', r: () => (<>
    <H>Critical Analysis and AI</H>
    <div className="x-cols three" style={{ top: 360 }}>
      <div><span className="ey">01</span><b>Ambitious for a Week</b><i>Glass is harder to build and test than flat. The render pipeline is a dependency.</i></div>
      <div><span className="ey">02</span><b>The Process Around It</b><i>Benchmarking, living with the cars, prototyping, owners, feasibility</i></div>
      <div><span className="ey">03</span><b>AI-Generated Stand-Ins</b><i>The car renders, the Ask Bentley orb, the material backgrounds. In real life: the 3D model and real captured surfaces.</i></div>
    </div>
  </>) },
  { t: 'dark', r: () => (<>
    <div className="bgi"><img src={g('bm-torcal-dusk')} alt="" /></div>
    <H top={330} size="hero shine">Product and Brand,<br />Shaping Each Other</H>
    <Sub top={620}>Thank you</Sub>
  </>) },
]
// every slide renders through r: views become crossfaded layers
X.forEach(s => {
  if (!s.views) return
  const vs = s.views, links = s.links
  s.steps = vs.length
  s.r = ({ step }) => (<>{vs.map((v, k) => <div key={k} className={'x-view' + (Math.min(step, vs.length - 1) === k ? ' on' : '')}>{v()}</div>)}{links && links()}</>)
})

// The old deck's widgets, still used by the appendix
const Shot = ({ n, alt = '', l, t, w, h, pos = 'top', cls = '', tag, tagInv }) => (
  <figure className={'shot ' + cls} style={{ left: l, top: t, width: w, height: h }}>
    <img src={g(n)} alt={alt} style={{ objectPosition: pos }} decoding="async" />
    {tag && <figcaption className={'tag' + (tagInv ? ' inv' : '')}>{tag}</figcaption>}
  </figure>
)
const OldPhone = ({ n, alt = '', l, t, h }) => (
  <figure className="shot phone" style={{ left: l, top: t, width: Math.round(h * 402 / 874), height: h }}><img src={g(n)} alt={alt} decoding="async" /></figure>
)
const Verdict = ({ o }) => { const d = checks(o, false)[1].outdoors, l = checks(o, true)[1].outdoors; const ok = d >= 4.5 && l >= 4.5; return <span className={'vd ' + (ok ? 'ok' : 'no')}>Outdoors: {d.toFixed(1)} dark, {l.toFixed(1)} light. {ok ? 'Passes AA' : 'Fails AA'}</span> }

const APPENDIX = [
  {
    tone: 'dark', kind: 'apx', appendix: 'A1', section: 'Appendix', title: 'The light follows the drive mode', time: 'Q&A',
    notes: ['The structure never moves. Only the light and the environment change with the drive mode.', 'Bentley is neutral white. Sport is blue. Comfort is warm.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="sl-car-bentley" l={120} t={264} w={540} h={515} cls="ol" alt="Solid Light, Bentley" tag="Bentley" tagInv />
      <Shot n="sl-car-sport" l={690} t={264} w={540} h={515} cls="ol" alt="Solid Light, Sport" tag="Sport" tagInv />
      <Shot n="sl-car-day" l={1260} t={264} w={540} h={515} cls="ol" alt="Solid Light, Comfort, daylight study" tag="Comfort, daylight study" />
      <p className="foot-line">Colour changes. Structure does not.</p>
    </>),
  },
  {
    tone: 'light', kind: 'apx', appendix: 'A2', section: 'Appendix', title: 'Both styles, light and dark, on the app', time: 'Q&A',
    notes: ['Solid Light with Chrome Rim, and Facet Field with embossed cards. One system, so they swap without a rebuild.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['sl-app-dark', 'Solid Light, dark'], ['sl-app-sport', 'Solid Light, Sport'], ['sl-app-light', 'Solid Light, light'], ['ff-app-dark', 'Facet Field, dark'], ['ff-app-light', 'Facet Field, light']].map(([n, t], i) => (
        <React.Fragment key={n}><OldPhone n={n} l={120 + i * 344} t={264} h={600} alt={t} /><div className="cap sm" style={{ left: 120 + i * 344, top: 884 }}><b>{t}</b></div></React.Fragment>
      ))}
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A3', section: 'Appendix', title: 'Ten themes and six patterns, to reach three', time: 'Q&A',
    notes: ['Ten free themes for the car and app landing. Then six surface patterns from the crystal mood board.', 'Kept: Facet Field, Solid Light, Chrome Rim. Dropped: Spectral Edge, Prism Sweep, Cut Glass Tile. Too decorative, or too close to platform glass.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="x-concepts" l={120} t={264} w={820} h={560} pos="0% 0%" alt="Ten concept themes" tag="Ten themes" tagInv />
      <Shot n="x-patterns" l={980} t={264} w={820} h={560} pos="0% 0%" alt="Six surface patterns" tag="Six patterns" tagInv />
      <p className="foot-line">Kept: Facet Field, Solid Light and Chrome Rim.</p>
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A4', section: 'Appendix', title: 'Why not platform glass', time: 'Q&A',
    notes: ['1, Liquid Glass: generic, and iOS only. Android stays flat.', '2, the car’s crystal copied: muddy and low contrast on a phone in daylight.', '3, a Bentley-owned material tuned for the phone: AA outdoors, identical on iOS and Android.', 'Contrast is calculated, not yet measured on devices.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[[1, 'Liquid Glass'], [2, 'Car glass, copied'], [3, 'Bentley-owned material']].map(([o, name], i) => (
        <React.Fragment key={o}>
          <div className={'s6-panel' + (o === 3 ? ' pick' : '')} style={{ left: 120 + i * 576 }}><img src={`./deck/f/opt${o}.jpg`} alt={`Option ${o}, ${name}`} /></div>
          <div className="s6-cap" style={{ left: 120 + i * 576 }}><div className="cap"><b>Option {o}</b><span>{name}</span></div><Verdict o={o} /></div>
        </React.Fragment>
      ))}
      <Go href="./?opt=3#/prototype/app" style={{ left: 1500, top: 880 }}>Run the app demo</Go>
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A5', section: 'Appendix', title: 'System one: parked, driving and edit', time: 'Q&A',
    notes: ['The widget home on system one, black glass. Parked, driving (the car steps back, navigation leads) and edit mode.', 'Run the in-car demo if asked: S for the mode switch, M to change mode.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['b1-parked', 'Parked'], ['b1-driving', 'Driving'], ['b1-edit', 'Edit']].map(([n, t], i) => <Shot key={n} n={n} l={120 + i * 570} t={264} w={540} h={515} cls="ol" alt={t} tag={t} tagInv />)}
      <Go href="./?demo=1#/prototype/in-car" style={{ left: 120, top: 860 }}>Run the in-car demo</Go>
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A6', section: 'Appendix', title: 'The widget library', time: 'Q&A',
    notes: ['Three tiers. Fixed: status, climate, lock. Picked by the owner: the library. Shows up when needed: charging complete, door open, cabin ready, incoming call, low range, a layout from the phone.', 'Three sizes on a four-column grid: 1 x 1, 2 x 1, 2 x 2.'],
    render: s => (<>
      <h1>{s.title}</h1>
      <Shot n="w-small" l={120} t={236} w={680} h={713} cls="ol" alt="Small widgets" tag="Picked by the owner" tagInv />
      <Shot n="w-ctx" l={840} t={236} w={880} h={711} cls="ol" alt="Contextual widgets" tag="Shows up when needed" tagInv />
    </>),
  },
]

const MAIN = X.length
// Export names a slide can take: sNN.jpg, and for stepped slides sNNa, sNNb (to sNNd on slide 38)
// Every slide can take sNN.jpg; extra frames sNNb, sNNc, sNNd (and sNNa as an alternative first frame) make it a stepped, crossfaded slide.
const exportsFor = k => { const base = 's' + nn(k); return [base, base + 'a', base + 'b', base + 'c', base + 'd'] }
export const SLIDES = [
  ...X.map((s, k) => ({ ...s, tone: s.t, no: k + 1, title: SCRIPT[k].title, time: SCRIPT[k].time, section: SECTIONS[SCRIPT[k].section], notes: notesFor(k) })),
  ...APPENDIX,
]
// For deck/slide-images.json (window.__deckManifest, read by the screenshot script)
const manifest = have => X.map((s, k) => {
  const ex = exportsFor(k + 1).filter(e => have.has(e))
  return { slide: k + 1, title: SCRIPT[k].title, export: 's' + nn(k + 1) + '.jpg', using: ex.length ? ex.map(e => e + '.jpg') : (s.uses || []).map(u => u + '.jpg'), waitingFor: ex.length ? [] : (s.todo || []), aiCaption: !!s.ai }
})

const label = n => (SLIDES[n].appendix ? SLIDES[n].appendix : nn(n + 1) + ' / ' + nn(MAIN))
// Deep link: ./?slide=3#/deck, and &step=1 to open a stepped slide on its end frame
const fromHash = () => { const m = window.location.search.match(/[?&]slide=(\d+)/) || window.location.hash.match(/deck\/(\d+)/); const n = m ? parseInt(m[1], 10) : 1; return Math.min(SLIDES.length, Math.max(1, n || 1)) - 1 }
const stepFromHash = () => { const m = window.location.search.match(/[?&]step=(\d+)/); return m ? parseInt(m[1], 10) : 0 }

// Which Figma exports are in public/deck/g: checked once when the deck opens
function useExports() {
  const [have, setHave] = useState(() => new Set()), [ready, setReady] = useState(false)
  useEffect(() => {
    const all = X.flatMap((_, k) => exportsFor(k + 1)), found = new Set()
    let left = all.length, done = false
    const finish = () => { if (done) return; done = true; setHave(new Set(found)); setReady(true) }
    all.forEach(n => { const im = new Image(); im.onload = () => { found.add(n); if (--left === 0) finish() }; im.onerror = () => { if (--left === 0) finish() }; im.src = g(n) })
    const t = setTimeout(finish, 1500)
    return () => clearTimeout(t)
  }, [])
  return [have, ready]
}

export default function Deck() {
  const [have, ready] = useExports()
  const [st, setSt] = useState(() => ({ i: fromHash(), step: stepFromHash() })), [notes, setNotes] = useState(false), [scale, setScale] = useState(1)
  const { i, step } = st
  // a slide's mode: a/b exports crossfade full-bleed; one export shows full-bleed; otherwise the layout
  const modeOf = n => {
    const s = SLIDES[n]
    if (s.appendix) return { kind: 'layout', steps: 1 }
    const [base, fa, ...more] = exportsFor(s.no), first = have.has(fa) ? fa : have.has(base) ? base : null, rest = more.filter(f => have.has(f))
    if (first && rest.length) { const f = [first, ...rest]; return { kind: 'frames', frames: f, steps: f.length } }
    if (first) return { kind: 'full', steps: 1, file: first }
    return { kind: 'layout', steps: s.steps || 1 }
  }
  const ref = useRef({}); ref.current = { modeOf }
  const memo = useRef({}); memo.current[i] = step
  const next = () => setSt(({ i, step }) => (step < ref.current.modeOf(i).steps - 1 ? { i, step: step + 1 } : { i: Math.min(SLIDES.length - 1, i + 1), step: i + 1 < SLIDES.length ? 0 : step }))
  const prev = () => setSt(({ i, step }) => (step > 0 ? { i, step: step - 1 } : i === 0 ? { i, step } : { i: i - 1, step: ref.current.modeOf(i - 1).steps - 1 }))
  const go = n => setSt({ i: Math.min(SLIDES.length - 1, Math.max(0, n)), step: 0 })
  useEffect(() => {
    const calc = () => setScale(Math.min(window.innerWidth / 1920, window.innerHeight / 1080))
    calc(); window.addEventListener('resize', calc); return () => window.removeEventListener('resize', calc)
  }, [])
  useEffect(() => {
    const key = e => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { if (e.target.closest && e.target.closest('a,button')) return; e.preventDefault(); next() }
      else if (['ArrowLeft', 'ArrowUp', 'PageUp'].includes(e.key)) { e.preventDefault(); prev() }
      else if (e.key === 'n' || e.key === 'N') setNotes(v => !v)
      else if (e.key === 'Home') go(0)
      else if (e.key === 'End') go(MAIN - 1)
    }
    const hash = () => { if (/deck/.test(window.location.hash)) setSt({ i: fromHash(), step: 0 }) }
    window.addEventListener('keydown', key); window.addEventListener('hashchange', hash)
    return () => { window.removeEventListener('keydown', key); window.removeEventListener('hashchange', hash) }
  }, [])
  // animated slides play their second frame by themselves after 1.5 s (or on a click)
  const mode = modeOf(i), s = SLIDES[i]
  useEffect(() => {
    // s.auto lists the views that move on by themselves; exported frames on slides 22 to 27 play their first step
    const auto = mode.kind === 'frames' ? (s.no >= 22 && s.no <= 27 ? [0] : []) : mode.kind === 'layout' ? (s.auto || []) : []
    if (!auto.includes(step) || step >= mode.steps - 1) return
    const t = setTimeout(() => setSt(v => (v.i === i && v.step === step ? { i, step: step + 1 } : v)), 1500)
    return () => clearTimeout(t)
  }, [i, step, mode.kind, mode.steps])
  useEffect(() => { try { window.history.replaceState(null, '', window.location.pathname + '?slide=' + (i + 1) + '#/deck') } catch (e) { /* ignore */ } document.title = `${SLIDES[i].appendix || i + 1}. ${SLIDES[i].title}` }, [i])
  useEffect(() => () => { try { window.history.replaceState(null, '', window.location.pathname + window.location.hash) } catch (e) { /* ignore */ } }, [])
  useEffect(() => { if (ready) window.__deckManifest = manifest(have) }, [ready, have])
  const click = e => { if (e.target.closest('a,button,.dk-notes,.dk-ui')) return; const r = e.currentTarget.getBoundingClientRect(); if (e.clientX - r.left < r.width * 0.25) prev(); else next() }
  const body = (x, n, stp) => {
    const m = modeOf(n)
    if (m.kind === 'full') return <img className="x-full" src={g(m.file)} alt={x.title} />
    if (m.kind === 'frames') return <div className="x-full">{m.frames.map((f, k) => <img key={f} src={g(f)} alt={k ? '' : x.title} className={'x-l' + (k ? ' x-b' + (stp >= k ? ' on' : '') : '')} />)}</div>
    return x.appendix ? x.render(x) : x.r({ step: stp })
  }
  return (
    <div className="dk" style={{ '--plate': 'url(./deck/g/plate-glass.jpg)' }} onClick={click} role="group" aria-roledescription="presentation" aria-label={`Presentation, ${MAIN} slides and an appendix`}>
      <div className="dk-stage" style={{ transform: `scale(${scale})`, marginLeft: -960 * scale, marginTop: -540 * scale, visibility: ready ? 'visible' : 'hidden' }}>
        {SLIDES.map((x, n) => {
          const m = modeOf(n), bleed = m.kind !== 'layout'
          return (
            <section key={n} className={'dk-slide ' + x.tone + (x.kind ? ' k-' + x.kind : '') + (n === i ? ' on' : '')} aria-hidden={n !== i} aria-label={`Slide ${label(n)}: ${x.title}`}>
              <div className={'dk-in ' + (x.appendix ? x.kind || '' : 'x')}>{Math.abs(n - i) <= 1 ? body(x, n, n === i ? step : (memo.current[n] || 0)) : <PrintOnly>{body(x, n, 99)}</PrintOnly>}</div>
              {!bleed && x.cap && <div className="x-cap"><b>{x.cap}</b>{x.sub && <span>{x.sub}</span>}</div>}
              {!bleed && x.foot !== false && (
                <div className="dk-foot"><img src={x.tone === 'dark' ? './assets/wings-negative.svg' : './assets/wings-positive.svg'} alt="Bentley" /><span className="sp" /><span className="ey">{label(n)}</span></div>
              )}
            </section>
          )
        })}
      </div>
      <div className="dk-prog" aria-hidden="true"><i style={{ width: (Math.min(i + 1, MAIN) / MAIN * 100) + '%' }} /></div>
      {notes && (
        <aside className="dk-notes" aria-label="Speaker notes">
          <div className="ey"><span>Slide {s.appendix || i + 1}, {s.time}</span><span>{s.section}</span></div>
          <h3 className="dk-nt">{s.title}</h3>
          <ul>{s.notes.map(t => <li key={t}>{t}</li>)}</ul>
        </aside>
      )}
      <div className="dk-ui">
        <a href="#/">Exit</a>
        <button onClick={() => setNotes(!notes)} aria-pressed={notes}>Notes</button>
        <button onClick={() => window.print()}>PDF</button>
        <button onClick={prev} disabled={i === 0 && step === 0} aria-label="Previous"><Icon name="back" size={16} /></button>
        <span aria-live="polite">{label(i)}</span>
        <button onClick={next} disabled={i === SLIDES.length - 1} aria-label="Next"><Icon name="chevron" size={16} /></button>
      </div>
    </div>
  )
}

// Slides far from the current one only mount their content when printing, so the first load stays light.
function PrintOnly({ children }) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    const a = () => setOn(true), b = () => setOn(false)
    window.addEventListener('beforeprint', a); window.addEventListener('afterprint', b)
    return () => { window.removeEventListener('beforeprint', a); window.removeEventListener('afterprint', b) }
  }, [])
  return on ? children : null
}
