import React, { useEffect, useRef, useState } from 'react'
import '../deck.css'
import { Icon } from '../icons.jsx'
import { checks } from '../directions.js'
import { SCRIPT, SECTIONS, notesFor, MAP } from '../deck-script.js'
import SPEC from '../deck-spec.json'

// 39 slides, one per slide line in claude-context/SCRIPT-FINAL-16-DEC.md (FIRST / NEXT SLIDE, the live demo and the divider after it), 15 minutes, 1920 x 1080, then an appendix for questions.
// The words live in ../deck-script.js (press N). The slides carry the pictures and a few words.
//
// Figma exports: drop public/deck/g/sNN.jpg (1920 x 1080, from the Figma page DECK SCREENS, section "Deck NN: ...") and slide NN shows it
// full-bleed instead of the layout below. Stepped slides also take sNNa.jpg and sNNb.jpg (and sNNc, sNNd on slide 38), crossfaded.
// No rebuild needed: the deck checks which exports exist when it opens. The list of what each slide uses is deck/slide-images.json.

const DIM = { 'f3/app-charging': [1206, 2622], 'f3/app-climate': [1206, 2622], 'f3/app-cur-1': [1206, 2622], 'f3/app-cur-2': [1206, 2622], 'f3/app-cur-3': [1206, 2622], 'f3/app-cur-4': [1206, 2622], 'f3/app-cur-5': [1206, 2622], 'f3/app-dark': [1206, 2622], 'f3/app-doors': [1206, 2622], 'f3/app-flat': [1206, 2622], 'f3/app-light': [1206, 2622], 'f3/app-splash': [1206, 2622], 'f3/bb-1': [3000, 1715], 'f3/bb-2': [3000, 3130], 'f3/bench-app-1': [491, 905], 'f3/bench-app-2': [491, 905], 'f3/bench-app-3': [491, 905], 'f3/bench-app-4': [491, 905], 'f3/bench-app-5': [404, 905], 'f3/bench-app-6': [491, 905], 'f3/bench-car-1': [1350, 760], 'f3/bench-car-2': [1352, 760], 'f3/bench-car-3': [1140, 760], 'f3/bench-car-4': [1140, 760], 'f3/bench-car-5': [1013, 760], 'f3/bench-car-6': [1013, 760], 'f3/car-carplay': [5004, 4776], 'f3/car-charging': [5004, 4776], 'f3/car-climate': [5004, 4776], 'f3/car-customise': [5004, 4776], 'f3/car-detox': [5004, 4776], 'f3/car-doors': [5004, 4776], 'f3/car-media': [3336, 3184], 'f3/car-nav': [5004, 4776], 'f3/car-populated': [5004, 4776], 'f3/car-rest': [5004, 4776], 'f3/car-rings': [5004, 4776], 'f3/car-template': [5004, 4776], 'f3/config-1': [2880, 2392], 'f3/config-2': [2880, 2392], 'f3/cur-1': [5004, 4776], 'f3/cur-2': [5004, 4776], 'f3/cur-3': [5004, 4776], 'f3/cur-4': [5004, 4776], 'f3/cur-5': [5004, 4776], 'f3/cur-6': [5004, 4776], 'f3/cur-dial': [5004, 4776], 'f3/kombi-1': [5760, 1518], 'f3/kombi-2': [5760, 1518], 'f3/lucid': [404, 905], 'f3/rest-1': [5004, 4776], 'f3/rest-2': [5004, 4776], 'f3/rest-3': [3336, 3184], 'f3/rest-4': [5004, 4776], 'f3/torcal-ref': [1880, 5762], 'f3/torcal-ref-1': [1920, 1280], 'f3/torcal-ref-2': [1706, 1280], 'f3/torcal-ref-3': [1920, 1280], 'f3/web-curation': [4320, 2958], 'f3/web-dark-desktop': [2880, 5200], 'f3/web-dark-mobile': [780, 5200], 'f3/web-light-desktop': [2880, 5200], 'f3/web-light-mobile': [780, 5200], 'torcal-press': [2000, 1334], 'bench-cayenne': [2400, 1351], 'ds-home-light': [1600, 1000], 'screens/15-kombi': [5760, 1518], 'screens/40-surfaces': [4096, 2669], 'screens/43-a': [1930, 4196], 'screens/43-b': [1930, 4196], 'bm-torcal-interior': [3840, 2560], 'bm-torcal-dusk': [3840, 2560], 'bm-crystal-light': [3840, 3072], 'bm-crystal-cut': [1920, 1280], 'bm-crystal-hand': [1920, 2880], 'bm-gt-interior': [1920, 1280], 'app-dark': [402, 874], 'app-today': [402, 874], 'bg-inlay': [900, 859], 'car-today': [1300, 1241], 'f-app-ask': [1206, 2622], 'f-app-askdef': [1206, 2622], 'f-app-charge': [1206, 2622], 'f-app-dark': [1248, 2664], 'f-app-doors': [1206, 2622], 'f-app-glass': [1206, 2622], 'f-app-light': [1248, 2664], 'f-app-reply': [1206, 2622], 'f-dash': [2988, 1408], 'f-web-home': [1440, 1800], 'f-web-torcal': [1440, 1800], 'ff-web-dark': [1400, 927], 'ff-web-light': [1400, 927], 'inlay-photo': [1200, 688], 'p-material': [500, 261], 's-home-glass': [2400, 1500], 's-home-light': [2400, 1500], 'sl-app-dark': [804, 1748], 'sl-app-sport': [804, 1748], 'sl-web-dark': [1400, 875], 'w-prepare': [700, 700], 'web-today': [1440, 1222], 'x-concepts': [1600, 1093], 'x-patterns': [1640, 1119], 'f/opt1': [239, 520], 'f/opt3': [239, 520] }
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
  // four stages; the band opens out while exploring (find the edges), then closes in on one design
  const st = [
    ['Discovery', ['Brand Book fundamentals', 'Audit: web, app, Torcal', 'Benchmarks, car and app']],
    ['Exploration', ['Several directions', 'Fall off the edges', 'To find where they are']],
    ['Review and refine', ['With the team', 'In front of users', 'Fewer, better options']],
    ['Final design', ['One direction', 'Built from the system', 'Ready to hand over']],
  ]
  const W = 1680, cw = W / 4, mid = 300
  // envelope: half-height at each x, smooth: narrow, wide through exploration, narrowing to a point
  const top = `M0 ${mid} C ${cw * 0.5} ${mid} ${cw * 0.7} ${mid - 150} ${cw * 1.5} ${mid - 160} C ${cw * 2.2} ${mid - 168} ${cw * 2.4} ${mid - 80} ${cw * 3} ${mid - 40} C ${cw * 3.4} ${mid - 14} ${cw * 3.6} ${mid} ${cw * 3.72} ${mid}`
  const bot = `C ${cw * 3.6} ${mid} ${cw * 3.4} ${mid + 14} ${cw * 3} ${mid + 40} C ${cw * 2.4} ${mid + 80} ${cw * 2.2} ${mid + 168} ${cw * 1.5} ${mid + 160} C ${cw * 0.7} ${mid + 150} ${cw * 0.5} ${mid} 0 ${mid} Z`
  // ideas: many while exploring, fewer while refining, one at the end
  const dots = [[0.55, -40], [0.75, 60], [0.95, -90], [1.1, 20], [1.2, -130], [1.3, 110], [1.45, -60], [1.55, 70], [1.65, -10], [1.75, 130], [1.85, -120], [1.95, 40], [2.05, -70], [2.15, 100], [2.3, -20], [2.5, 50], [2.6, -50], [2.8, 15], [2.95, -25]]
  return (
    <svg className="x-svg" style={{ left: 120, top: 250, width: W, height: 720 }} viewBox={`0 0 ${W} 720`} aria-label="Process: discovery, exploration, review and refine, final design">
      <path d={top + ' ' + bot} fill="url(#pf)" stroke={HW} strokeWidth="1" />
      <defs><linearGradient id="pf" x1="0" x2="1"><stop offset="0" stopColor={HW} stopOpacity="0" /><stop offset=".4" stopColor={HW} stopOpacity=".07" /><stop offset="1" stopColor={HW} stopOpacity=".02" /></linearGradient></defs>
      {dots.map(([x, y], k) => <rect key={k} x={x * cw - 4} y={mid + y - 4} width="8" height="8" fill="none" stroke="#ffffff" strokeOpacity=".7" strokeWidth="1" />)}
      <rect x={cw * 3.72 - 7} y={mid - 7} width="14" height="14" fill={HW} />
      {st.map(([name, lines], k) => (
        <g key={name}>
          {k > 0 && <line x1={k * cw} y1="40" x2={k * cw} y2="700" stroke="#ffffff" strokeOpacity=".14" strokeWidth="1" />}
          <T x={k * cw + 28} y={32} size={18} ex ls="5" fill={HW}>{'0' + (k + 1)}</T>
          <T x={k * cw + 28} y={84} size={40} fill="#ffffff">{name}</T>
          <line x1={k * cw + 28} y1="540" x2={k * cw + cw - 40} y2="540" stroke="#ffffff" strokeOpacity=".35" strokeWidth="1" />
          <T x={k * cw + 28} y={590} size={24} fill="#ffffff">{lines}</T>
        </g>
      ))}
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
  const who = ['Brand', 'HMI', 'Engineering', 'Digital', 'Retail', 'Dealership', 'Material experts']
  const cx = 380, cy = 380, r = 250
  return (
    <svg className="x-svg" style={{ left: 120, top: 250, width: 1680, height: 720 }} viewBox="0 0 1680 720" aria-label="Making it real: one design forum, and aligned delivery">
      <T x={0} y={24} size={18} ex ls="5" fill={HW}>01</T>
      <T x={0} y={70} size={34} fill="#ffffff">One forum</T>
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="#ffffff" strokeOpacity=".22" strokeWidth="1" />
      <circle cx={cx} cy={cy} r={r * 0.46} fill="none" stroke={HW} strokeOpacity=".6" strokeWidth="1" />
      {who.map((w, k) => {
        const a = -Math.PI / 2 + k * 2 * Math.PI / who.length, x = cx + r * Math.cos(a), y = cy + r * Math.sin(a), c = Math.cos(a), sn = Math.sin(a)
        const lx = cx + (r + 28) * c, ly = cy + (r + 28) * sn + 9
        return (
          <g key={w}>
            <line x1={cx + r * 0.46 * c} y1={cy + r * 0.46 * sn} x2={x} y2={y} stroke="#ffffff" strokeOpacity=".22" strokeWidth="1" />
            <rect x={x - 6} y={y - 6} width="12" height="12" fill="#040404" stroke="#ffffff" strokeWidth="1" />
            <T x={lx} y={sn < -0.95 ? ly - 14 : ly} size={26} anchor={c > 0.2 ? 'start' : c < -0.2 ? 'end' : 'middle'} fill="#ffffff">{w}</T>
          </g>
        )
      })}
      <T x={cx} y={cy - 4} size={30} anchor="middle" fill={HW}>Design</T>
      <T x={cx} y={cy + 32} size={30} anchor="middle" fill={HW}>forum</T>

      <g transform="translate(860 0)">
        <T x={0} y={24} size={18} ex ls="5" fill={HW}>02</T>
        <T x={0} y={70} size={34} fill="#ffffff">One release plan</T>
        {[['Car', 250], ['App', 410], ['Web', 570]].map(([n, y]) => (
          <g key={n}><T x={0} y={y + 10} size={28} fill="#ffffff">{n}</T><line x1="110" y1={y} x2="820" y2={y} stroke="#ffffff" strokeOpacity=".2" strokeWidth="1" /></g>
        ))}
        <rect x="140.5" y="226.5" width="660" height="47" fill="none" stroke={HW} strokeWidth="1" />
        <T x={160} y={258} size={22} fill={HW}>Model cycle</T>
        {Array.from({ length: 8 }, (_, k) => <rect key={k} x={152 + k * 86} y={398} width="24" height="24" fill="none" stroke="#ffffff" strokeWidth="1" />)}
        {Array.from({ length: 23 }, (_, k) => <line key={k} x1={150 + k * 29} y1={558} x2={150 + k * 29} y2={582} stroke="#ffffff" strokeOpacity=".8" strokeWidth="1" />)}
        <line x1="508" y1="160" x2="508" y2="422" stroke={HW} strokeWidth="1" strokeDasharray="4 6" />
        <rect x="496" y="398" width="24" height="24" fill={HW} />
        <rect x="498" y="240" width="20" height="20" fill={HW} />
        <T x={508} y={140} size={22} anchor="middle" fill={HW}>Car update and app release, together</T>
        <line x1="140" y1="180" x2="140" y2="620" stroke="#ffffff" strokeOpacity=".6" strokeWidth="1" />
        <T x={140} y={664} size={22} fill="#ffffff">Validated before launch</T>
      </g>
    </svg>
  )
}

// ---------- the 39 slides (SCRIPT-FINAL-16-DEC.md) ----------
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
    <div className="x-mock-hu"><img src={g(P_(src))} alt="Head unit" /><i className="x-sheen" /></div>
    <i className="x-mock-shade" />
  </div>
)
// a phone in a simple black device frame (radius 56, 12 px bezel)
const PhoneF = ({ n, l, t, h, android, todo, label }) => {
  const w = PH(h, android)
  return (
    <figure className="x-dev" style={{ left: l, top: t, width: Math.round(w), height: h }}>
      {n ? <img src={g(P_(n))} alt="" decoding="async" /> : <ToCome label={todo} />}
      {label && <figcaption className="x-lab c">{label}</figcaption>}
    </figure>
  )
}
// a web page in a thin browser frame, the top of the page shown (cover, from the top)
const Browser = ({ n, l, t, w, h }) => (
  <figure className="x-web" style={{ left: l, top: t, width: Math.round(w), height: Math.round(h) }}>
    <div className="x-bar"><i /><i /><i /><span /></div>
    <img src={g(P_(n))} alt="" decoding="async" />
  </figure>
)
const P_ = n => (n.includes('/') ? n : S_(n)) // a bare name is an old screens/ export; a path is used as it is
const CarS = ({ n, ...p }) => <Car n={P_(n)} {...p} />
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
const Grid4 = ({ ns, labels }) => { const h = labels ? 400 : 420, w = h * CAR, l = (1920 - 2 * w - 40) / 2, dy = labels ? 50 : 20; return ns.map((n, k) => <CarS key={n} n={n} l={l + (k % 2) * (w + 40)} t={TOP - (labels ? 10 : 0) + (k > 1 ? h + dy : 0)} h={h} label={labels && labels[k]} />) }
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

// a tilted mosaic of screens (rows of tiles, like a press collage); each tile keeps its own proportions
const Mosaic = ({ rows, h = 330, rot = -12, gap = 28, dim }) => (
  <div className="x-mos"><div className="x-mos-in" style={{ transform: `translate(-50%, -50%) rotate(${rot}deg)`, gap }}>
    {rows.map((r, k) => (
      <div key={k} className="x-mos-row" style={{ gap, marginLeft: k % 2 ? -260 : 0 }}>
        {r.map((n, j) => { const [file, kind] = n.split('|'); return <img key={j} src={g(file)} alt="" decoding="async" className={'x-mt ' + (kind || '')} style={{ height: h }} /> })}
      </div>
    ))}
  </div>{dim && <i className="x-mos-dim" />}</div>
)
// a small view of the three screens together: web behind, car, phone in front
const Trio = () => (
  <div className="x-trio">
    <img src={g('f3/web-dark-desktop')} alt="" className="w" />
    <img src={g('f3/car-rest')} alt="" className="c" />
    <img src={g('f3/app-dark')} alt="" className="p" />
  </div>
)

// Ways of working: requirements to delivery, with the design forum alongside
const WaysSVG = () => {
  const st = [['Requirements', ['Stakeholders and', 'functional owners']], ['Design', ['Explore, then', 'systemise']], ['Testing', ['With users', 'and owners']], ['Sprints', ['With developers']], ['Delivery', ['Over the air, with', 'the app release']]]
  const x0 = 110, dx = 365, y = 200
  const who = ['Brand', 'HMI', 'Engineering', 'Digital', 'Retail']
  return (
    <svg className="x-svg" style={{ left: 120, top: 250, width: 1680, height: 700 }} viewBox="0 0 1680 700" aria-label="Ways of working: requirements, design, testing, sprints and delivery, with a design forum">
      <line x1={x0} y1={y} x2={x0 + 4 * dx} y2={y} stroke="#ffffff" strokeOpacity=".35" strokeWidth="1" />
      <path d={`M${x0 + 4 * dx - 14} ${y - 8} L${x0 + 4 * dx} ${y} L${x0 + 4 * dx - 14} ${y + 8}`} fill="none" stroke="#ffffff" strokeOpacity=".6" strokeWidth="1" />
      {st.map(([n, sub], k) => (
        <g key={n}>
          <rect x={x0 + k * dx - 8} y={y - 8} width="16" height="16" fill={k === 4 ? HW : '#040404'} stroke={HW} strokeWidth="1" />
          <T x={x0 + k * dx} y={y - 96} size={18} ex ls="5" fill={HW} anchor="middle">{'0' + (k + 1)}</T>
          <T x={x0 + k * dx} y={y - 40} size={36} fill="#ffffff" anchor="middle">{n}</T>
          <T x={x0 + k * dx} y={y + 56} size={24} fill="#ffffff" anchor="middle">{sub}</T>
        </g>
      ))}
      {/* testing feeds back into design */}
      <path d={`M${x0 + 2 * dx} ${y + 130} C ${x0 + 2 * dx} ${y + 190} ${x0 + dx} ${y + 190} ${x0 + dx} ${y + 130}`} fill="none" stroke={HW} strokeWidth="1" strokeDasharray="4 6" />
      <path d={`M${x0 + dx - 7} ${y + 142} L${x0 + dx} ${y + 128} L${x0 + dx + 7} ${y + 142}`} fill="none" stroke={HW} strokeWidth="1" />
      <T x={x0 + 1.5 * dx} y={y + 214} size={22} fill={HW} anchor="middle">Iterate</T>
      {/* the design forum */}
      <rect x="160.5" y="500.5" width="1360" height="150" fill="rgba(255,255,255,.03)" stroke={HW} strokeOpacity=".7" strokeWidth="1" />
      <T x={200} y={548} size={18} ex ls="5" fill={HW}>DESIGN FORUM</T>
      {who.map((w, k) => <T key={w} x={200 + k * 260} y={610} size={30} fill="#ffffff">{w}</T>)}
      {[1, 2].map(k => <line key={k} x1={x0 + k * dx} y1={y + 8} x2={x0 + k * dx} y2="500" stroke={HW} strokeOpacity=".5" strokeWidth="1" />)}
    </svg>
  )
}
const F = n => 'f3/' + n
const F_ = ns => ns.map(F)
// an image slot Jake fills later: shows the file when it is there, a marked box when it is not
const Slot = ({ n, l, t, w, h, label, cap }) => (
  <figure className="x-slot" style={{ left: l, top: t, width: w, height: h }}>
    <div className="x-slot-ph"><b>Image slot</b><span>{label}</span><span className="f">deck/g/{n}.jpg</span></div>
    <img src={g(n)} alt={label} onError={e => { e.currentTarget.style.display = 'none' }} />
    {cap && <figcaption className="x-lab">{cap}</figcaption>}
  </figure>
)

const X0 = [
  // 1 Title
  { t: 'dark', r: () => (<>
    <div className="bgi"><img src={g('bm-torcal-interior')} alt="" /></div>
    <No top={300}>Design task</No>
    <H top={350} size="hero shine">Bentley Design System<br />and Concept</H>
    <i className="x-rule" style={{ top: 632 }} />
    <div className="x-meta" style={{ top: 668 }}><span>Jake Rayner</span><span>16 December 2026</span></div>
  </>) },
  // 2 Old My Bentley app and the Continental GT
  { t: 'dark', r: () => (<>
    <div className="x-halfimg l"><img src={g('jr-app-seat')} alt="The My Bentley app, 2018 to 2021" /></div>
    <div className="x-halfimg r"><img src={g('bm-gt-interior')} alt="The Continental GT cabin" /></div>
    <i className="x-foot-shade" />
    <span className="ey" style={{ left: 120, top: 720 }}>2018 to 2021</span>
    <h1 className="x-h big" style={{ left: 120, top: 770, width: 1400 }}>The First UX Playbook</h1>
  </>) },
  // 3 The brief
  { t: 'dark', r: () => (<>
    <H top={100} size="big">The Brief</H>
    {[0, 1, 2].map(k => <figure key={k} className="x-bimg" style={{ left: 120 + k * (1568 / 3 + 56), top: 300, width: 1568 / 3, height: 330 }}>
      {k === 0 ? <img src={g('ds-home-light')} alt="The design system" /> : k === 1 ? <Trio /> : <img src={g(S_('34-car-glass'))} alt="A new concept" className="tease" />}
    </figure>)}
    <ol className="x-list" style={{ top: 680 }}>
      <li><span className="ey">01</span><b>One Design System</b><i>Car, web and mobile, aligned to the Brand Book</i></li>
      <li><span className="ey">02</span><b>Three Screens From It</b><i>In-car home, app landing page, web page</i></li>
      <li><span className="ey">03</span><b>A New Concept</b><i>From scratch</i></li>
    </ol>
  </>) },
  // 4 Process
  { t: 'dark', r: () => (<><H>The Process</H><ProcessSVG /></>) },
  // 5 Benchmarking and Brand Book collage
  { t: 'dark', cap: 'Brand Book, Audit and Benchmarking', r: () => <Mosaic h={300} rot={-8} rows={[
    ['f3/bb-1', 'f3/bench-car-1', 'f3/bench-app-1|ph', 'f3/torcal-ref-1', 'f3/bench-car-4', 'f3/lucid|ph', 'f3/bench-car-2'],
    ['f3/bench-app-2|ph', 'f3/bb-2', 'f3/bench-car-3', 'f3/torcal-ref-2', 'f3/bench-app-3|ph', 'f3/bench-car-5', 'f3/bench-app-4|ph'],
    ['f3/bench-car-6', 'f3/bench-app-5|ph', 'f3/torcal-ref-3', 'f3/bb-1', 'f3/bench-app-6|ph', 'bench-cayenne', 'f3/bench-car-4'],
    ['f3/torcal-ref-2', 'f3/bench-car-2', 'f3/bb-2', 'f3/bench-app-1|ph', 'f3/bench-car-1', 'f3/lucid|ph', 'f3/torcal-ref-1'],
  ]} /> },
  // 6 Wall of Figma exploration
  { t: 'dark', r: () => { const w = ['01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '13', '14', '15', '16', '17', '18', '19', '20', '21', '22', '23', '24', '25', '26', '27', '28', '29', '30', '31', '32', '33', '34', '35', '36', '37', '38', '40', '41', '42', '43', '44', '45', '46', '47', '48'].map(k => 'f3/wall-' + k), rows = [0, 1, 2, 3, 4, 5].map(r => [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(c => w[(r * 7 + c * 3) % w.length])); return <Mosaic h={220} rot={-12} gap={20} rows={rows} /> } },
  // 7 Live website, mostly white
  { t: 'light', cap: 'The Brand Book Is Light', sub: 'So are the website and the app', r: () => { const h = 800, w = h * ar('web-today'), pw = h * PHONE, l = (1920 - w - pw - 120) / 2; return (<><Pic n="web-today" l={l} t={TOP + 20} h={h} /><Phone n="app-today" l={l + w + 120} t={TOP + 20} h={h} /></>) } },
  // 8 Torcal head unit
  { t: 'dark', cap: 'The Car Is Dark', sub: 'Glare, contrast, glanceability', r: () => (<>
    <figure className="x-f x-ph" style={{ left: 120, top: 110, width: 1000, height: 820 }}><img src={g('torcal-press')} alt="The Torcal cabin at night" /></figure>
    <Car n="car-today" l={1160} t={110} h={480} />
    <figure className="x-f x-ph" style={{ left: 1160, top: 630, width: 640, height: 300 }}><img src={g(F('torcal-ref-3'))} alt="The Torcal console" /></figure>
  </>) },
  // 9 Website, app and HMI side by side
  { t: 'dark', cap: 'Three Touchpoints, Three Different Bentleys', r: () => { const h = 520, a = h * ar('web-today'), b = h * PHONE, c = h * ar('torcal-press'), gap = (1680 - a - b - c) / 2; return (<><Pic n="web-today" l={120} t={200} h={h} label="Website" /><Phone n="app-today" l={120 + a + gap} t={200} h={h} label="App" /><Pic n="torcal-press" l={120 + a + b + 2 * gap} t={200} h={h} label="HMI" /></>) } },
  // 10 Light and dark themes
  { t: 'dark', foot: false, r: () => (<>
    <div className="x-half l" /><div className="x-half r"><img src={g('bg-dark')} alt="" /></div>
    <div className="x-card lt" style={{ left: 200, top: 390 }}><b>Light</b><span>The Brand Book</span></div>
    <div className="x-card dk2" style={{ left: 1160, top: 390 }}><b>Dark</b><span>Aligned to the car</span></div>
  </>) },
  // 11 Car home in dark
  { t: 'dark', cap: 'Car Home, Dark', views: [situ(F('car-rest')), () => <Big n={F('car-rest')} />] },
  // 12 App home in dark, light and flat
  { t: 'dark', cap: 'App Home, Dark, Light and Flat', r: () => <Phones ns={F_(['app-dark', 'app-light', 'app-flat'])} labels={['Dark', 'Light', 'Reduce transparency']} h={760} gap={160} /> },
  // 13 Web and configurator, light and dark
  { t: 'dark', cap: 'Website and Configurator, Light and Dark', views: [
    () => (<><Browser n={F('web-light-desktop')} l={120} t={TOP} w={1800 - 120 - PH(BIG) - 60} h={BIG} /><PhoneF n={F('web-light-mobile')} l={1800 - PH(BIG)} t={TOP} h={BIG} /></>),
    () => (<><Browser n={F('web-dark-desktop')} l={120} t={TOP} w={1800 - 120 - PH(BIG) - 60} h={BIG} /><PhoneF n={F('web-dark-mobile')} l={1800 - PH(BIG)} t={TOP} h={BIG} /></>),
    () => { const w = 820, h = w * 2392 / 2880 + 32; return (<><Browser n={F('config-1')} l={120} t={TOP + 100} w={w} h={h} /><Browser n={F('config-2')} l={980} t={TOP + 100} w={w} h={h} /></>) },
  ] },
  // 14 Curation Engine on the HMI
  { t: 'dark', cap: 'The Curation Engine on the HMI', views: [
    () => { const h = 410, w = h * CAR, l = (1920 - 3 * w - 60) / 2; return F_(['cur-1', 'cur-2', 'cur-3', 'cur-4', 'cur-5', 'cur-6']).map((n, k) => <CarS key={n} n={n} l={l + (k % 3) * (w + 30)} t={TOP + (k > 2 ? h + 24 : 0)} h={h} />) },
    () => <Big n={F('cur-dial')} />,
  ] },
  // 15 Curation in the app and on the web
  { t: 'dark', cap: 'Curation in the App and on the Web', views: [
    () => <Phones ns={F_(['app-cur-1', 'app-cur-2', 'app-cur-3', 'app-cur-4', 'app-cur-5'])} labels={['Bentley', 'Comfort', 'Sport', 'Refresh', 'Dirt and trail']} h={640} gap={40} />,
    () => { const w = 1400, h = w * 2958 / 4320 + 32; return <Browser n={F('web-curation')} l={(1920 - w) / 2} t={TOP} w={w} h={h} /> },
  ] },
  // 16 Live demo: the design system
  { t: 'dark', r: () => (<>
    <Mosaic dim h={300} rows={[
      ['wl-1', 'screens/10-app-light|ph', 'ds-colour', 'wd-1', 'f3/app-climate|ph', 'ds-button', 'wl-2'],
      ['ds-home-light', 'wd-2', 'f3/app-doors|ph', 'ds-card', 'wl-3', 'f3/app-dark|ph', 'ds-toggle'],
      ['wd-3', 'ds-widgets', 'f3/app-charging|ph', 'ds-imagery', 'wl-1', 'f3/app-light|ph', 'ds-motion'],
      ['ds-tokens', 'f3/app-cur-2|ph', 'wl-2', 'ds1-widgets', 'f3/app-flat|ph', 'wd-1', 'ds-home'],
    ]} />
    <H top={300} w={620} size="big">The Design System</H>
    <Lk href="#/" k="desktop" top={600}>Web design system</Lk>
    <Lk href="https://www.figma.com/design/b1439ZjOEc1e7kGeahpbtl/BY-26?node-id=735-112575" k="figma" top={672} blank>Figma</Lk>
  </>) },
  // 17 Divider
  { t: 'dark', r: () => (<>
    <No top={420}>Part 1</No>
    <H top={470} size="big" w={1500}>Design Examples of Alignment Between Platforms</H>
  </>) },
  // 18 Home wireframe, then the design
  { t: 'dark', cap: 'Home Screen Template', views: [0, 1].map(v => () => {
    const h = BIG, w = h * CAR, z = y => y / 1592 * h
    return (<>
      <CarS n={F(v ? 'car-populated' : 'car-template')} l={120} t={TOP} h={h} />
      <div className="x-zones" style={{ left: 120 + w + 72, top: TOP, height: h }}>
        <div style={{ top: z(160) }}><span className="ey">01</span><b>Hero</b><span>The owner's choice</span></div>
        <div style={{ top: z(1110) }}><span className="ey">02</span><b>Widget Zone</b><span>From the widget library</span></div>
        <div style={{ top: z(1460) }}><span className="ey">03</span><b>Climate Status</b></div>
      </div>
    </>)
  }) },
  // 19 Head unit and Kombi in the car
  { t: 'dark', cap: 'Head Unit and Kombi', views: [
    () => (<><div className="x-crop" style={{ height: 690 }}><CarMockup src={F('car-populated')} /></div><Pic n={F('kombi-1')} l={(1920 - 1300) / 2} t={700} w={1300} /></>),
    () => (<><CarS n={F('car-populated')} l={(1920 - 470 * CAR) / 2} t={TOP} h={470} /><Pic n={F('kombi-1')} l={120} t={600} w={820} /><Pic n={F('kombi-2')} l={980} t={600} w={820} /></>),
  ] },
  // 20 Climate, car and app
  { t: 'dark', cap: 'Climate, Car and App', r: () => <Duo car={F('car-climate')} phone={F('app-climate')} /> },
  // 21 Car controls, then charging
  { t: 'dark', cap: 'Controls Around the Car, and Charging', views: [situ(F('car-rings')), () => {
    const h = 620, t = TOP + 90, pw = PH(h)
    return (<><CarS n={F('car-rings')} l={120} t={t} h={h} /><CarS n={F('car-charging')} l={120 + h * CAR + 40} t={t} h={h} /><PhoneF n={F('app-charging')} l={1800 - pw} t={t} h={h} /></>)
  }] },
  // 22 Choosing the controls
  { t: 'dark', cap: 'Choosing the Controls', views: [situ(F('car-customise')), () => <Big n={F('car-customise')} />] },
  // 23 Home layouts and rest views
  { t: 'dark', cap: 'Home Layouts and Rest Views', views: [
    () => <Cars ns={F_(['car-populated', 'cur-dial', 'rest-3'])} labels={['Widgets', 'Dials', 'Photo']} h={510} />,
    () => <Grid4 ns={F_(['rest-1', 'rest-2', 'rest-4', 'car-detox'])} />,
  ] },
  // 24 Media, CarPlay and nav
  { t: 'dark', cap: 'Media, Navigation and CarPlay', r: () => <Cars ns={F_(['car-media', 'car-nav', 'car-carplay'])} labels={['Media', 'Navigation', 'CarPlay']} h={510} /> },
  // 25 Light app and web pages
  { t: 'dark', cap: 'App and Web, Light', r: () => (<><PhoneF n={F('app-light')} l={120} t={TOP} h={BIG} /><Browser n={F('web-light-desktop')} l={120 + PH(BIG) + 80} t={TOP} w={1800 - 120 - PH(BIG) - 80} h={BIG} /></>) },
  // 26 Detox screen and app splash
  { t: 'dark', cap: 'Detox and Splash', r: () => <Duo car={F('car-detox')} phone={F('app-splash')} /> },
  // 27 Cayenne Electric and Li Auto
  { t: 'dark', cap: 'Group-Aligned, Industry-Proven', r: () => { const h = 430, a = h * 1350 / 760, b = h * 1140 / 760, c = h * 404 / 905, gap = 48, l = (1920 - a - b - c - 2 * gap) / 2; return (<>
    {[['f3/bench-car-1', a, 'Porsche Cayenne Electric'], ['f3/bench-car-4', b, 'Li Auto L6'], ['f3/lucid', c, 'Lucid']].map(([n, w, t], k) => (
      <figure key={n} className="x-f x-ph" style={{ left: l + (k > 0 ? a + gap : 0) + (k > 1 ? b + gap : 0), top: 170, width: w, height: h }}><img src={g(n)} alt={t} /><figcaption className="x-lab">{t}</figcaption></figure>
    ))}
    <p className="x-sub x-c" style={{ top: 760 }}>Torcal and Cayenne Electric: one platform, PPE</p>
    <p className="x-credit" style={{ right: 120, top: 26 }}>Images: Porsche AG; Li Auto, Wikimedia Commons, Ethan Llamas, CC BY-SA 4.0; Lucid app, App Store</p>
  </>) } },
  // 28 Car render views
  { t: 'dark', cap: 'Render Driven', r: () => <Grid4 ns={[F('car-climate'), F('car-doors'), F('car-charging'), '31-car-tyres']} labels={['Fan direction', 'Doors', 'Charge status', 'Tyre pressure']} /> },
  // 29 All the Part 1 screens
  { t: 'dark', cap: 'All the Part 1 Screens', r: () => <Mosaic h={330} rot={-10} rows={[
    ['f3/car-rest', 'f3/app-light|ph', 'f3/web-light-desktop|web', 'f3/cur-2', 'f3/app-doors|ph', 'f3/car-nav', 'f3/config-1|web'],
    ['f3/web-curation|web', 'f3/cur-3', 'f3/app-dark|ph', 'f3/rest-3', 'f3/web-dark-desktop|web', 'f3/app-climate|ph', 'f3/car-media'],
    ['f3/car-doors', 'f3/app-charging|ph', 'f3/car-charging', 'f3/config-2|web', 'f3/app-cur-2|ph', 'f3/car-detox', 'f3/app-flat|ph'],
    ['f3/web-light-mobile|ph', 'f3/car-climate', 'f3/web-curation|web', 'f3/app-cur-3|ph', 'f3/car-carplay', 'f3/app-splash|ph', 'f3/cur-dial'],
  ]} /> },
  // 30 Part 2 opener
  { t: 'dark', r: () => (<>
    <div className="bgi"><img src={g('bm-crystal-light')} alt="" /></div>
    <No top={300}>Part 2</No>
    <H top={350} size="hero shine">A New Standard</H>
    <Sub top={510} w={900}>Three directions, on authentic surfaces</Sub>
  </>) },
  // 31 Mood boards: the three directions
  { t: 'dark', cap: 'Mood Boards', r: () => (<>
    <Pic n={S_('38-board-1')} l={120} t={TOP + 20} w={1020} h={574} cls="x-top" />
    <Pic n={S_('38-board-2')} l={1180} t={TOP + 20} w={620} h={277} cls="x-top" />
    <Pic n={S_('38-board-3')} l={1180} t={TOP + 317} w={620} h={277} cls="x-top" />
  </>) },
  // 32 The three directions
  { t: 'dark', cap: 'The Three Directions', views: [
    () => <Cars ns={['34-car-glass', '35-car', '36-car']} labels={['Glass', 'Metal and stone', 'Wood and copper']} h={510} />,
    () => <Duo car="34-car-glass" phone="34-app-glass" />,
    () => <Duo car="35-car" phone="35-app" />,
    () => <Duo car="36-car" phone="36-app" />,
  ] },
  // 33 Card surface options
  { t: 'dark', cap: 'Card Surface Options', r: () => <Pic n={S_('40-surfaces')} l={(1920 - 840 * 4096 / 2669) / 2} t={TOP} h={840} /> },
  // 34 More glass
  { t: 'dark', cap: 'More Glass', r: () => <Grid4 ns={['42-1', '42-2', '42-3', '42-4']} /> },
  // 35 Bentley glass and iOS glass
  { t: 'dark', cap: 'Bentley Glass and iOS Glass', r: () => { const h = BIG, w = h * 1930 / 4196, l = (1920 - 2 * w - 200) / 2; return (<><Pic n={S_('43-a')} l={l} t={TOP} h={h - 60} cls="xc" label="iOS-style glass" /><Pic n={S_('43-b')} l={l + w + 200} t={TOP} h={h - 60} cls="xc" label="Bentley glass" /></>) } },
  // 36 Torcal and Cumbria Crystal
  { t: 'dark', r: () => (<>
    <div className="bgi"><img src={g('bm-crystal-cut')} alt="Hand-cut crystal" /></div>
    <div className="x-pcard" style={{ left: 120, top: 250 }}>
      <h2>Torcal and Cumbria Crystal</h2>
      <ol>{['Develop the surface with expert partners', 'Capture it: light, photograph, film', 'Turn it into a material in the system', 'Build the UI on top, car and app'].map((t, k) => <li key={k}><span className="ey">{'0' + (k + 1)}</span><b>{t}</b></li>)}</ol>
    </div>
    <Slot n="comfort-particles" l={1100} t={250} w={700} h={480} label="Comfort mode particles, captured" cap="AI-generated stand-in" />
  </>) },
  // 37 Ways of working
  { t: 'dark', r: () => (<><H top={110}>Ways of Working</H><WaysSVG /></>) },
  // 38 Critical analysis and AI
  { t: 'dark', r: () => (<>
    <H>Critical Analysis and AI</H>
    {[S_('34-car-glass'), 'bm-torcal-interior', F('wall-29')].map((n, k) => <figure key={n} className="x-f x-ph" style={{ left: 120 + k * (1568 / 3 + 56), top: 230, width: 1568 / 3, height: 300 }}><img src={g(n)} alt="" /></figure>)}
    <div className="x-cols three" style={{ top: 580 }}>
      <div><span className="ey">01</span><b>Ambitious</b><i>A flavour of what I can bring. More prototyping next.</i></div>
      <div><span className="ey">02</span><b>AI to Move Faster</b><i>Images that illustrate a point. Real, not AI, is key to Bentley.</i></div>
      <div><span className="ey">03</span><b>The Ideas Are Mine</b><i>Claude for batch work, prototypes and pace. AI is a tool.</i></div>
    </div>
  </>) },
  // 39 Thank you, Q&A
  { t: 'dark', r: () => (<>
    <div className="bgi ctr"><img src={g('bm-torcal-dusk')} alt="" /></div>
    <h1 className="x-h hero shine x-c" style={{ top: 360 }}>Thank You</h1>
    <p className="x-qa x-c" style={{ top: 560 }}>Q&amp;A</p>
  </>) },
]
// every slide renders through r: views become crossfaded layers
X0.forEach(s => {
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

// Built in code: the Figma slide title -> its coded layout in X0 (animated). Slides not listed show the Figma export. Press F for the exact Figma export of any slide.
const CODE = { 'Title': 1, 'The First UX Playbook': 2, 'HMI vs App': 9, 'The Brief': 3, 'The Process': 4, 'Brand Book, Audit and Benchmarking': 5, 'Figma Exploration Wall': 6, 'The Brand Book Is Light': 7, 'The Car Is Dark': 8, 'Light and Dark': 10, 'Car Home, Dark': 11, 'App Home, Dark, Light and Flat': 12, 'Website and Configurator, Light and Dark': 13, 'The Curation Engine on the HMI': 14, 'Curation in the App and on the Web': 15, 'The Design System': 16, 'Part 1 Divider': 17, 'Home Screen Template': 18, 'Kombi Template and Layouts': 19, 'Climate, Car and App': 20, 'Charging, Car and App': 21, 'Media, Navigation and CarPlay': 24, 'App and Web, Light': 25, 'Detox and Splash': 26, 'Group-Aligned, Industry-Proven': 27, 'A New Standard': 30, 'Mood Boards': 31, 'Torcal and Cumbria Crystal': 36, 'Critical Analysis and AI': 38, 'Thank You': 39 }
const seen = new Set()
const X = MAP.map((o, k) => ({ ...X0[o - 1], fs: SPEC[k] }))

// Every slide is the frozen Figma slide (DECK SLIDES 1071:14710) built in code: deck-spec.json holds each layer at its Figma position.
// Images are 3x exports of each image box (public/deck/c/<node>.webp); text is live Bentley type with Figma's size, weight, leading, tracking and colour.
// Spec rows: ['i', node, x, y, w, h, opacity?] and ['t', x, y, w, h, text, L|R|S weight, size, lineHeight px (0 = normal), letterSpacing px, uppercase, colour, align L|C|R, noWrap, opacity].
const FW = { L: 300, R: 400, S: 600 }, FA = { L: 'left', C: 'center', R: 'right', J: 'justify' }
// slides whose Figma fill stack is black plus the soft top light (one shared 3x plate)
const BG_DARK = new Set([1, 2, 3, 4, 5, 7, 8, 10, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 42, 43, 45, 46, 47])
// Wrapped text keeps Figma's line count: the web font sets a hair narrower, so nudge the box width until the lines match.
const fitLines = root => root && root.querySelectorAll('.fg-t[data-l]').forEach(el => {
  const want = +el.dataset.l, lh = parseFloat(el.style.lineHeight), w0 = parseFloat(el.style.width)
  const lines = () => Math.round(el.offsetHeight / lh)
  for (let k = 0, w = w0; k < 80 && lines() !== want; k++) { w += lines() > want ? 1 : -1; el.style.width = w + 'px' }
})
const FigSlide = ({ s }) => {
  const [n, bg, num, els] = s, ref = useRef(null)
  useEffect(() => { const r = ref.current; if (document.fonts) document.fonts.ready.then(() => fitLines(r)); else fitLines(r) }, [])
  return (
    <div className="fg" ref={ref} style={{ background: BG_DARK.has(n) ? `#${bg} url(./deck/c/bg-dark.webp) center/cover` : '#' + bg }}>
      {els.map((e, j) => {
        // Text that sits on a screen moves with that screen, as one object: it takes the screen's timing
        let k = j
        if (e[0] === 't') { const cx = e[1] + e[3] / 2, cy = e[2] + e[4] / 2; let best = Infinity; els.forEach((b, bi) => { if (b[0] === 'i' && !(b[4] >= 1919 && b[5] >= 1079) && cx >= b[2] && cx <= b[2] + b[4] && cy >= b[3] && cy <= b[3] + b[5] && b[4] * b[5] < best) { best = b[4] * b[5]; k = bi } }) }
        const d = { '--d': Math.min(k, 16) * 45 + 'ms' }
        if (e[0] === 'i') {
          const [, id, x, y, w, h, op] = e, full = w >= 1919 && h >= 1079
          return <img key={j} className={'fg-e' + (full ? ' fg-bg' : '')} src={`./deck/c/${id.replace(':', '_')}.webp`} alt="" decoding="async" style={{ left: x, top: y, width: w, height: h, '--o': op ?? 1, ...d }} />
        }
        const [, x, y, w, h, t, st, sz, lh0, ls, up, c, al, nw, o] = e, lh = lh0 || sz * 1.375, nl = Math.round(h / lh)
        return <div key={j} data-l={!nw && nl > 1 ? nl : undefined} className="fg-e fg-t" style={{ left: x, top: y, width: w, fontWeight: FW[st], fontSize: sz, lineHeight: lh + 'px', letterSpacing: ls || 0, textTransform: up ? 'uppercase' : 'none', color: '#' + c, '--o': o ?? 1, textAlign: FA[al], whiteSpace: nw ? 'pre' : 'pre-wrap', ...d }}>{t}</div>
      })}
      <div className="fg-e fg-t fg-n" style={{ color: '#' + num }}>{String(n).padStart(2, '0')} / {String(SPEC.length).padStart(2, '0')}</div>
    </div>
  )
}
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
    </>),
  },
  {
    tone: 'dark', kind: 'apx', appendix: 'A5', section: 'Appendix', title: 'System one: parked, driving and edit', time: 'Q&A',
    notes: ['The widget home on system one, black glass. Parked, driving (the car steps back, navigation leads) and edit mode.', 'Run the in-car demo if asked: S for the mode switch, M to change mode.'],
    render: s => (<>
      <h1>{s.title}</h1>
      {[['b1-parked', 'Parked'], ['b1-driving', 'Driving'], ['b1-edit', 'Edit']].map(([n, t], i) => <Shot key={n} n={n} l={120 + i * 570} t={264} w={540} h={515} cls="ol" alt={t} tag={t} tagInv />)}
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

// 47 slides from the Figma page DECK SLIDES (editable, frozen 16 Dec): each shows public/deck/g/sNN.jpg; MAP gives the old layout kept as a fallback
const MAIN = X.length
// Export names a slide can take: sNN.jpg, and for stepped slides sNNa, sNNb (to sNNd on slide 38)
// Every slide can take sNN.jpg; extra frames sNNb, sNNc, sNNd (and sNNa as an alternative first frame) make it a stepped, crossfaded slide.
const exportsFor = k => { const base = 's' + nn(k); return [base, base + 'a', base + 'b', base + 'c', base + 'd'] }
// 16 Dec: the appendix (A1 and on) is out; the deck ends at slide 47
export const SLIDES = [
  ...X.map((s, k) => ({ ...s, tone: s.t, no: k + 1, title: SCRIPT[k].title, time: SCRIPT[k].time, section: SECTIONS[SCRIPT[k].section], notes: notesFor(k) })),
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
  // The Figma fallbacks s01 to s47 all ship in public/deck/g: no probing, so the slide's own images load first
  const [have] = useState(() => new Set(X.map((_, k) => 's' + nn(k + 1)))), [ready, setReady] = useState(false)
  // Show the deck only once the Bentley faces are in, so no slide ever flashes the fallback font
  useEffect(() => {
    let done = false
    const go = () => { if (!done) { done = true; setReady(true) } }
    Promise.all(['300', '400', '600'].map(w => document.fonts.load(`${w} 24px Bentley`))).then(() => document.fonts.ready).then(go, go)
    const t = setTimeout(go, 5000)
    return () => clearTimeout(t)
  }, [])
  return [have, ready]
}

// Warm the next slides' image boxes so they are ready before the click
const warm = new Set()
function preload(k) {
  const s = X[k] && X[k].fs
  if (!s) return
  for (const e of s[3]) if (e[0] === 'i') { const u = `./deck/c/${e[1].replace(':', '_')}.webp`; if (!warm.has(u)) { warm.add(u); const im = new Image(); im.decoding = 'async'; im.src = u } }
}

export default function Deck() {
  const [have, ready] = useExports()
  const [st, setSt] = useState(() => ({ i: fromHash(), step: stepFromHash() })), [notes, setNotes] = useState(false), [fig, setFig] = useState(() => /[?&]fig=1/.test(window.location.search)), [scale, setScale] = useState(1)
  const { i, step } = st
  // a slide's mode: a/b exports crossfade full-bleed; one export shows full-bleed; otherwise the layout
  const modeOf = n => {
    const s = SLIDES[n]
    if (s.appendix) return { kind: 'layout', steps: 1 }
    if (s.fs && !fig) return { kind: 'fig', steps: 1 }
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
      else if (e.key === 'f' || e.key === 'F') setFig(v => !v)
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
  useEffect(() => { const t = setTimeout(() => { for (let k = i + 1; k <= i + 3; k++) preload(k) }, 400); return () => clearTimeout(t) }, [i])
  const click = e => { if (e.target.closest('a,button,.dk-notes,.dk-ui')) return; const r = e.currentTarget.getBoundingClientRect(); if (e.clientX - r.left < r.width * 0.25) prev(); else next() }
  const body = (x, n, stp) => {
    const m = modeOf(n)
    if (m.kind === 'fig') return <FigSlide s={x.fs} />
    if (m.kind === 'full') return <img className="x-full" src={g(m.file)} alt={x.title} />
    if (m.kind === 'frames') return <div className="x-full">{m.frames.map((f, k) => <img key={f} src={g(f)} alt={k ? '' : x.title} className={'x-l' + (k ? ' x-b' + (stp >= k ? ' on' : '') : '')} />)}</div>
    return x.appendix ? x.render(x) : x.r({ step: stp })
  }
  return (
    <div className="dk" style={{ '--plate': 'url(./deck/g/bg-dark.jpg)' }} onClick={click} role="group" aria-roledescription="presentation" aria-label={`Presentation, ${MAIN} slides`}>
      <div className="dk-stage" style={{ transform: `scale(${scale})`, marginLeft: -960 * scale, marginTop: -540 * scale, visibility: ready ? 'visible' : 'hidden' }}>
        {SLIDES.map((x, n) => {
          const m = modeOf(n), bleed = m.kind !== 'layout'
          return (
            <section key={n} className={'dk-slide ' + x.tone + (x.kind ? ' k-' + x.kind : '') + (n === i ? ' on' : '')} aria-hidden={n !== i} aria-label={`Slide ${label(n)}: ${x.title}`}>
              <div className={'dk-in ' + (x.appendix ? x.kind || '' : 'x')}>{Math.abs(n - i) <= 1 ? body(x, n, n === i ? step : (memo.current[n] || 0)) : <PrintOnly>{body(x, n, 99)}</PrintOnly>}</div>
              {!bleed && x.cap && <div className="x-cap"><b>{x.cap}</b>{x.sub && <span>{x.sub}</span>}</div>}
              {!bleed && x.foot !== false && (
                <div className="dk-foot"><img src={x.tone === 'dark' ? './assets/wings-negative.svg' : './assets/wings-positive.svg'} alt="Bentley" /><span className="sp" />{m.steps > 1 && <span className="x-dots" aria-label={`Step ${(n === i ? step : 0) + 1} of ${m.steps}`}>{Array.from({ length: m.steps }, (_, k) => <i key={k} className={k === Math.min(n === i ? step : 0, m.steps - 1) ? 'on' : ''} />)}</span>}<span className="ey">{label(n)}</span></div>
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
