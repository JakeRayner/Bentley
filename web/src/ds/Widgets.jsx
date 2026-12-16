// Widget library (16 Dec), rebuilt from Figma BY-26: Widgets 712:1524 (Light 712:1525, Dark 712:1542,
// Glass 712:1559) and New widgets 996:16138. One library for the car and the app.
// Anatomy: label and icon on top, one value, one line of context, one action or control. Sentence case.
// App sizes: S 175 x 175, M 370 x 175, L 370 x 370, padding 20. Car sizes are native components, not scaled:
// S 292 x 292, M 608 x 292, padding 32, type 32 / 64 / 24.
// Modes: Light = paper (white, soft shadow). Dark = the glass card. Reduce transparency (inside Dark) = the flat #121212 tile.
// theme prop: 'light' | 'glass' (Dark) | 'dark' (Dark with reduce transparency).
import React from 'react'
import { Icon } from '../icons.jsx'
import { StreetMap } from './Kombi.views.jsx'
import './Widgets.css'

const CAR_SIDE = './ds/car/side-right.webp', CAR_34 = './ds/car/front34.webp', CAR_TOP = './ds/incar/car-top.webp'
const CRYSTAL = './img/crystal-alpha.png', ORB = './ds/assistant/orb-default.webp'
export const SIZE = { app: { S: [175, 175], M: [370, 175], L: [370, 370] }, car: { S: [292, 292], M: [608, 292], L: [608, 608] } }

// building blocks, all sized by the widget's CSS variables
const Head = ({ label, icon }) => <div className="wg-head"><span className="wg-label">{label}</span>{icon && <span className="wg-ic"><Icon name={icon} size={18} /></span>}</div>
const Val = ({ v, u }) => <div className="wg-val"><b>{v}</b>{u && <span>{u}</span>}</div>
const Ctx = ({ children }) => <p className="wg-ctx">{children}</p>
const Row = ({ l, r }) => <div className="wg-row"><span>{l}</span><span>{r}</span></div>
const Bar = ({ p = 60, knob, charge }) => <div className={'wg-bar' + (knob ? ' knob' : '') + (charge ? ' charge' : '')}><i style={{ width: p + '%' }} />{knob && <b style={{ left: p + '%' }} />}</div>
const Segs = ({ n = 3, on = 1, ok }) => <div className={'wg-segs' + (ok ? ' ok' : '')}>{Array.from({ length: n }, (_, i) => <i key={i} className={i < on ? 'on' : ''} />)}</div>
const Bars = ({ list = [3, 5, 4, 6, 4, 7, 5, 6, 8, 6, 5, 7, 6, 10] }) => <div className="wg-bars" aria-hidden="true">{list.map((h, i) => <i key={i} className={i === list.length - 1 ? 'on' : ''} style={{ height: h * 10 + '%' }} />)}</div>
const Round = ({ icon, on, label }) => <span className="wg-round-w"><span className={'wg-round' + (on ? ' on' : '')}>{/^[A-Z]$/.test(icon) ? <b>{icon}</b> : <Icon name={icon} size={16} />}</span>{label && <span className="wg-round-l">{label}</span>}</span>
const Switch = ({ on = true }) => <span className={'wg-switch' + (on ? ' on' : '')} role="img" aria-label={on ? 'On' : 'Off'}><i /></span>
const Btn = ({ kind = 'primary', children }) => <span className={'wg-btn ' + kind}>{children}</span>
const Img = ({ src, cls }) => <img className={'wg-img ' + (cls || '')} src={src} alt="" loading="lazy" />
const Map = ({ w, h }) => <div className="wg-map"><StreetMap w={w} h={h} label="Map" /></div>
// Now playing: the album artwork as in the Figma widgets (1040:33835), Tame Impala, Currents
const Art = () => <img className="wg-art" src="./ds/media/currents.jpg" alt="Album artwork: Tame Impala, Currents" loading="lazy" />

// [name, group, sizes, icon, render(size, platform)]
export const WIDGETS = [
  ['Navigation', 'Drive', ['S', 'M', 'L'], 'nav', (s, p) => s === 'S' ? <>
    <Head label="Navigation" icon="nav" />
    <div className="wg-stack"><Icon name="back" size={p === 'car' ? 40 : 28} /><Val v="0.4" u="mi" /><Ctx>Turn left, A500</Ctx></div>
  </> : s === 'M' ? <div className="wg-split">
    <Map w={SIZE[p].M[0] / 2} h={SIZE[p].M[1]} />
    <div className="wg-pad wg-col"><div className="wg-stack"><Icon name="back" size={p === 'car' ? 40 : 28} /><Val v="0.4" u="mi" /><Ctx>Turn left, A500</Ctx></div><div className="wg-stack"><span className="wg-label">Pyms Lane, Crewe</span><Ctx>Arrive 19:42, 38 mi</Ctx></div></div>
  </div> : <div className="wg-tall">
    <Map w={SIZE[p].L[0]} h={SIZE[p].L[1] * .57} />
    <div className="wg-pad wg-col"><div className="wg-line"><Round icon="back" /><div className="wg-stack"><Val v="0.4" u="mi" /><Ctx>Turn left onto A500</Ctx></div></div><div className="wg-line sb"><div className="wg-stack"><span className="wg-label">Pyms Lane, Crewe</span><Ctx>38 mi, 52 min</Ctx></div><div className="wg-stack r"><span className="wg-label">19:42</span><Ctx>Arrive</Ctx></div></div></div>
  </div>],
  ['Range and charge', 'Drive', ['S', 'M'], 'battery', s => s === 'S' ? <>
    <Head label="Range" icon="battery" /><Val v="322" u="mi" /><div className="wg-stack"><Bar p={86} charge /><Ctx>86%</Ctx></div>
  </> : <>
    <Img src={CAR_SIDE} cls="wg-car-side" /><div className="wg-stack"><span className="wg-label">Range</span><Val v="322" u="mi" /></div>
    <div className="wg-stack"><Bar p={86} charge /><Row l="86%, charging" r="Full by 06:40" /></div>
  </>],
  ['Trip energy', 'Drive', ['M'], 'gauge', () => <>
    <Head label="This trip" icon="gauge" /><div className="wg-line sb end"><Val v="3.4" u="mi/kWh" /><Ctx>38 mi, 11.2 kWh</Ctx></div><Bars />
  </>],
  ['Next appointment', 'Drive', ['M'], 'calendar', () => <>
    <Head label="Next" icon="calendar" /><Val v="19:30" />
    <div className="wg-line sb end"><div className="wg-stack"><span className="wg-label">Dinner at Pyms Lane</span><Ctx>Leave in 12 min</Ctx></div><Round icon="nav" on /></div>
  </>],
  ['Charge limit', 'Drive', ['S', 'M'], 'bolt', s => <>
    <Head label="Charge limit" icon="bolt" /><Val v="80" u="%" /><div className="wg-stack"><Bar p={80} knob={s === 'M'} />{s === 'M' ? <Row l="Daily" r="100% for long trips" /> : <Ctx>Daily</Ctx>}</div>
  </>],
  ['Scheduled charging', 'Drive', ['S', 'M'], 'clock', s => <>
    <Head label={s === 'S' ? 'Scheduled' : 'Scheduled charging'} icon="clock" /><Val v="06:40" />
    <div className="wg-line sb end"><Ctx>Ready by, weekdays</Ctx>{s === 'M' && <Switch />}</div>
  </>],
  ['Charging', 'Drive', ['S', 'M'], 'charge', s => <>
    <Head label="Charging" icon="charge" /><Val v="18" u={s === 'M' ? 'min to 80%' : 'min'} /><div className="wg-stack"><Bar p={62} />{s === 'M' ? <Row l="165 kW" r="+142 mi added" /> : <Ctx>165 kW, +142 mi</Ctx>}</div>
  </>],
  ['Charging stop', 'Drive', ['M'], 'pin', () => <>
    <Head label="Charging stop" icon="pin" /><Val v="14:05" u="arrive, 20 min stop" /><div className="wg-stack"><Bar p={55} knob /><Row l="Ionity, Tamworth" r="34% on arrival" /></div>
  </>],
  ['Cabin', 'Comfort', ['S'], 'seat', () => <>
    <Head label="Cabin" icon="seat" /><div className="wg-stack"><Val v="21.5°" /><Ctx>Ready at 07:30</Ctx></div>
  </>],
  ['Climate', 'Comfort', ['M'], 'climate', () => <div className="wg-cols">
    {[['Driver', '21.5°', true], ['Passenger', '21.0°', false]].map(([l, v, on]) => <div key={l} className="wg-col"><span className="wg-label">{l}</span><Val v={v} /><div className="wg-line"><Round icon="seatHeat" on={on} /><Round icon="fan" /></div></div>)}
  </div>],
  ['Massage', 'Comfort', ['S'], 'sliders', () => <>
    <Head label="Massage" icon="sliders" /><div className="wg-stack"><Val v="Wave" /><Ctx>Low, driver</Ctx><Segs n={3} on={1} /></div>
  </>],
  ['Air quality', 'Comfort', ['S'], 'fan', () => <>
    <Head label="Air quality" icon="fan" /><div className="wg-stack"><Val v="Clean" /><Ctx>PM2.5 at 6</Ctx><Segs n={5} on={1} ok /></div>
  </>],
  ['Curation mood', 'Curation', ['S', 'M'], 'mode', s => s === 'S' ? <>
    <Head label="Curation" icon="mode" /><div className="wg-stack"><Icon name="b" size={20} /><Val v="Bentley" /><Ctx>Curated Experience</Ctx></div>
  </> : <>
    <Head label="Curation" icon="mode" /><div className="wg-line sb">{[['b', 'Bentley', true], ['comfort', 'Comfort'], ['sport', 'Sport'], ['refresh', 'Refresh']].map(([i, l, on]) => <Round key={l} icon={i} on={on} label={l} />)}</div>
  </>],
  ['Prepare my Torcal', 'Curation', ['L'], 'mode', () => <>
    <Head label="Prepare my Torcal" icon="mode" /><Img src={CAR_34} cls="wg-car-34" />
    <div className="wg-stack"><Val v="Ready at 07:30" /><div className="wg-list"><Row l="Cabin" r="21.5°" /><Row l="Charge to" r="90%" /><Row l="Curation" r="Comfort" /></div><Btn>Start now</Btn></div>
  </>],
  ['Fragrance', 'Curation', ['S'], 'Leaf', () => <>
    <Head label="Fragrance" icon="Leaf" /><div className="wg-stack"><Val v="Cedar" /><Ctx>Intensity 72%</Ctx><Bar p={72} /></div>
  </>],
  ['Crystal light', 'Curation', ['S'], 'crystal', () => <div className="wg-tall">
    <div className="wg-crystal-pane"><Img src={CRYSTAL} cls="wg-crystal" /></div><div className="wg-pad wg-stack wg-end"><Ctx>Crystal light</Ctx><span className="wg-title">Soft white</span><Bar p={60} /></div>
  </div>],
  ['Wellbeing', 'Curation', ['S'], 'heart', () => <>
    <Head label="Wellbeing" icon="heart" /><div className="wg-stack"><Val v="Breathe" /><Ctx>3 min, massage</Ctx></div>
  </>],
  ['Wellbeing detail', 'Curation', ['M'], 'heart', () => <>
    <Head label="Wellbeing" icon="heart" /><div className="wg-line sb end"><Val v="62" u="bpm" /><Ctx>Calm, last 2 hours</Ctx></div><Bars list={[3, 4, 3, 5, 4, 6, 5, 4, 6, 7, 6, 5, 7, 10]} />
  </>],
  ['Ask Bentley', 'Curation', ['M'], 'mic', () => <>
    <Head label="Ask Bentley" /><div className="wg-line sb"><Val v="Table for two" /><Img src={ORB} cls="wg-orb" /></div><Row l="Booked, The Pig, 12:30" r="2 min ago" />
  </>],
  ['Now playing', 'Media and people', ['M', 'L'], 'music', s => s === 'M' ? <div className="wg-split">
    <Art /><div className="wg-pad wg-col"><div className="wg-stack"><span className="wg-title">Let It Happen</span><Ctx>Tame Impala</Ctx></div><div className="wg-stack"><Bar p={40} /><div className="wg-line c"><Icon name="prev" size={16} /><Round icon="pause" /><Icon name="next" size={16} /></div></div></div>
  </div> : <div className="wg-tall">
    <Art /><div className="wg-pad wg-col"><div className="wg-line sb end"><div className="wg-stack"><span className="wg-title">Let It Happen</span><Ctx>Tame Impala</Ctx></div><Icon name="volume" size={16} /></div><div className="wg-stack"><Bar p={36} /><Row l="1:52" r="5:03" /></div><div className="wg-line c"><Icon name="prev" size={16} /><Round icon="pause" /><Icon name="next" size={16} /></div></div>
  </div>],
  ['Favourites', 'Media and people', ['M'], 'phone', () => <>
    <Head label="Favourites" icon="phone" /><div className="wg-line sb">{[['S', 'Sophie'], ['J', 'James'], ['home', 'Home'], ['pin', 'Office']].map(([i, l]) => <Round key={l} icon={i} label={l} />)}</div>
  </>],
  ['Phone', 'Media and people', ['S'], 'phone', () => <>
    <Head label="Phone" icon="phone" /><div className="wg-stack"><Val v="Sophie" /><Ctx>Missed call, 18:52</Ctx></div>
  </>],
  ['Torcal', 'Car and home', ['L'], 'car', () => <>
    <div className="wg-line sb"><div className="wg-stack"><span className="wg-label">Torcal</span><Val v="Locked" /></div><div className="wg-stack r"><span className="wg-label">86%</span><Val v="322 mi" /></div></div>
    <Img src={CAR_34} cls="wg-car-34" /><div className="wg-line two"><Btn>Unlock</Btn><Btn kind="secondary">Climate</Btn></div>
  </>],
  ['Tyres', 'Car and home', ['S'], 'gauge', () => <>
    <Head label="Tyres, bar" icon="gauge" /><div className="wg-tyres"><span>2.6</span><Img src={CAR_TOP} cls="wg-car-top" /><span>2.6</span><span>2.6</span><span>2.6</span></div>
  </>],
  ['Service', 'Car and home', ['S'], 'key', () => <>
    <Head label="Service" icon="key" /><div className="wg-stack"><Val v="4,200" u="mi" /><Ctx>Until next visit</Ctx></div>
  </>],
  ['Weather at destination', 'Car and home', ['S'], 'moon', () => <>
    <Head label="Crewe" icon="moon" /><div className="wg-stack"><Val v="8°" /><Ctx>Clear tonight</Ctx></div>
  </>],
  ['Home gate', 'Car and home', ['S'], 'home', () => <>
    <Head label="Home gate" icon="home" /><div className="wg-stack"><Round icon="key" /><Val v="Closed" /><Ctx>Hold to open</Ctx></div>
  </>],
  ['Sunroof', 'Car and home', ['S', 'M'], 'sun', s => <>
    <Head label="Sunroof" icon="sun" /><Val v="Tilted" /><div className="wg-stack"><Bar p={25} knob={s === 'M'} />{s === 'M' ? <Row l="Clear glass" r="Open fully" /> : <Ctx>Clear glass</Ctx>}</div>
  </>],
  ['Doors', 'Car and home', ['S', 'M'], 'lock', s => <>
    <Head label="Doors" icon="lock" /><Val v="Closed" />{s === 'M' ? <Row l="Auto-close on" r="All locked" /> : <Ctx>Auto-close on</Ctx>}
  </>],
  ['Location', 'Car and home', ['S', 'M', 'L'], 'pin', (s, p) => s === 'S' ? <>
    <div className="wg-locs" aria-hidden="true"><Map w={SIZE[p].S[0]} h={SIZE[p].S[1]} /><i className="wg-dot" /></div>
    <Head label="Location" icon="pin" /><div className="wg-stack"><span className="wg-title">Pyms Lane</span><Ctx>Crewe, 2 min walk</Ctx></div>
  </> : s === 'M' ? <div className="wg-split">
    <Map w={SIZE[p].M[0] / 2} h={SIZE[p].M[1]} /><div className="wg-pad wg-col"><div className="wg-stack"><Ctx>Parked</Ctx><span className="wg-title">Pyms Lane, Crewe</span></div><Ctx>Locked, 2 min ago</Ctx></div>
  </div> : <div className="wg-tall">
    <Map w={SIZE[p].L[0]} h={SIZE[p].L[1] * .55} /><div className="wg-pad wg-col"><div className="wg-stack"><span className="wg-title">Pyms Lane, Crewe</span><Ctx>Parked and locked, 2 min ago</Ctx></div><div className="wg-line two"><Btn>Navigate</Btn><Btn kind="secondary">Flash lights</Btn></div></div>
  </div>],
]
export const GROUPS = ['Drive', 'Comfort', 'Curation', 'Media and people', 'Car and home']
const NEW = ['Charging', 'Charging stop', 'Ask Bentley', 'Wellbeing detail', 'Sunroof', 'Doors']

// One widget. theme: light | glass | dark. platform: app | car.
export function Widget({ name, size = 'M', theme = 'glass', platform = 'app', mood = 'bentley' }) {
  const w = WIDGETS.find(x => x[0] === name)
  if (!w) return null
  const [W, H] = SIZE[platform][size]
  return (
    <div className={'wg wg-' + size + ' wg-' + platform} data-wt={theme} data-theme={theme === 'light' ? (mood === 'bentley' ? 'daylight' : 'daylight-' + mood) : mood} style={{ width: W, height: H }} role="group" aria-label={name + ' widget'}>
      {w[4](size, platform)}
    </div>
  )
}

const THEMES = [['light', 'Light'], ['glass', 'Dark'], ['dark', 'Dark, reduce transparency']]
// The library page: every widget in every size, in the theme the page switch picks; app or car sizes.
export function WidgetLibrary({ shellLight, glass }) {
  const [plat, setPlat] = React.useState('app')
  const theme = shellLight ? 'light' : glass ? 'glass' : 'dark'
  return (
    <div className={'wg-lib wg-stage-' + theme + ' wg-plat-' + plat} data-theme={theme === 'light' ? 'daylight' : 'bentley'}>
      <div className="wg-lib-bar">
        <div className="pp-seg" role="group" aria-label="App or car sizes">{[['app', 'App'], ['car', 'Car']].map(([k, l]) => <button key={k} type="button" aria-pressed={plat === k} onClick={() => setPlat(k)}>{l}</button>)}</div>
        <p className="wg-lib-note">{THEMES.find(t => t[0] === theme)[1]}. {plat === 'app' ? 'App sizes: S 175 x 175, M 370 x 175, L 370 x 370.' : 'Car sizes, native components: S 292 x 292, M 608 x 292, L 608 x 608.'} Switch Light or Dark, and Reduce transparency, at the top of the page.</p>
      </div>
      {theme === 'glass' && <div className="wg-lights" aria-hidden="true"><i /><i /><i /></div>}
      {GROUPS.map(g => (
        <section key={g} className="wg-group">
          <h2 className="ctl-gh">{g}</h2>
          <div className="wg-grid">
            {WIDGETS.filter(x => x[1] === g).flatMap(([n, , sizes]) => sizes.map(s => (
              <figure key={n + s} className="wg-fig">
                <figcaption>{n}, {({ S: 'Small', M: 'Medium', L: 'Large' })[s]}{NEW.includes(n) ? ', new' : ''}</figcaption>
                <Widget name={n} size={s} theme={theme} platform={plat} />
              </figure>
            )))}
          </div>
        </section>
      ))}
    </div>
  )
}

export const WIDGET_CODE = `import { Widget } from './ds/Widgets.jsx'

// theme: 'light' | 'glass' (Dark) | 'dark' (Dark, reduce transparency)   platform: 'app' | 'car'   size: 'S' | 'M' | 'L'
<Widget name="Range and charge" size="M" theme="glass" platform="app" />
<Widget name="Charging stop" size="M" theme="glass" platform="car" />
<Widget name="Now playing" size="L" theme="light" />

/* The three surfaces (Widgets.css), from the glass tokens */
.wg[data-wt=light] { background: var(--surface-overlay); box-shadow: 0 8px 24px #0404040d, 0 1px 2px #04040408; }
.wg[data-wt=glass] { background: linear-gradient(180deg, var(--glass-sheen-top), var(--glass-sheen-bottom)), var(--glass-fill);
  backdrop-filter: blur(24px) saturate(140%);
  box-shadow: inset 0 1px 0 var(--glass-specular), 0 20px 60px -15px var(--glass-shadow); }
.wg[data-wt=dark]  { background: #121212; }   /* reduce transparency: solid, no blur */`
