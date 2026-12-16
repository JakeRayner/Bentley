// App components, built live after the Figma boards "09 App components" (light 110:1453, dark 408:24774).
// Every component is real DOM at Figma's sizes: iOS parts are 402 px wide, Android parts 412 px.
// PARTS lists each component once; the page below is PARTS in board order, so the two cannot drift apart.
// Each part is a specimen: its title and a stage. Bars stack, cards and buttons sit in a row.
// A component is never split by platform: the iOS and Android versions of one thing share a page
// (Device Frames, Nav Bar, Tab Bar, Templates). App components are Brand only.
import React, { useState } from 'react'
import './board.css'
import './AppComponents.css'
import { Icon } from '../icons.jsx'
import { Vars, Var, Spec } from './Controls.kit.jsx'
import { LIB, ALIAS } from '../icon-paths.js'

const CAR = './ds/app/car.webp'
const CABIN = './ds/app/interior.webp'
const TABS = [['Home', 'b'], ['Remote', 'grid'], ['Navigate', 'nav'], ['Alerts', 'bell'], ['Profile', 'user']]

/* ---------- Icons the shared set cannot give ---------- */

// A selected tab is the same icon as a solid shape. Same 24 px grid, same paths and the same 1 px edge as the
// library line icon, so the silhouette does not move, but every part is closed and filled: the bell's clapper is a
// solid half disc and the user's shoulders a solid dome. Not in the Figma library yet. [path, x, y]
const FILLED = {
  grid: [LIB[ALIAS.grid][0]],
  nav: [LIB[ALIAS.nav][0]],
  bell: [['M1.5 11.5L1.5 6C1.5 4.41 2.13 2.88 3.26 1.76C4.38.63 5.91 0 7.5 0C9.09 0 10.62.63 11.74 1.76C12.87 2.88 13.5 4.41 13.5 6L13.5 11.5L15 13L0 13L1.5 11.5ZM5.5 15.5C5.5 16.03 5.71 16.54 6.09 16.91C6.46 17.29 6.97 17.5 7.5 17.5C8.03 17.5 8.54 17.29 8.91 16.91C9.29 16.54 9.5 16.03 9.5 15.5L5.5 15.5Z', 4.5, 5]],
  user: [['M7 7C8.93 7 10.5 5.43 10.5 3.5C10.5 1.57 8.93 0 7 0C5.07 0 3.5 1.57 3.5 3.5C3.5 5.43 5.07 7 7 7ZM0 15C0 13.14.74 11.36 2.05 10.05C3.36 8.74 5.14 8 7 8C8.86 8 10.64 8.74 11.95 10.05C13.26 11.36 14 13.14 14 15L0 15Z', 5, 5]],
}
// The Bentley B is a solid mark already, so it is the same selected or not.
export function TabIcon({ name, selected, size = 24 }) {
  const parts = selected && FILLED[name]
  if (!parts) return <Icon name={name} size={size} />
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      {parts.map(([d, x, y], i) => <path key={i} d={d} transform={`translate(${x} ${y})`} fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}
// Icon / Arrow Left is in the Figma library but not yet in icon-paths.js. Geometry from Figma.
const ArrowLeft = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
    <path d="M19 12H5M5 12l6-6M5 12l6 6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
  </svg>
)

/* ---------- Status bars, drawn simply ---------- */

export const IosStatus = ({ island = true }) => (
  <div className="app-istat" aria-hidden="true">
    <span className="app-istat-time">9:41</span>
    {island && <span className="app-istat-island" />}
    <svg className="app-istat-lv" width="78" height="13" viewBox="0 0 78 13" fill="currentColor">
      <rect x="0" y="7.9" width="3.3" height="4.8" rx="1" /><rect x="5.35" y="5.7" width="3.3" height="7" rx="1" /><rect x="10.7" y="3.1" width="3.3" height="9.6" rx="1" /><rect x="16.05" y="0.3" width="3.3" height="12.4" rx="1" />
      <path d="M27.6 4.3a10.2 10.2 0 0 1 14.1 0M30.4 7.4a6.1 6.1 0 0 1 8.5 0" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
      <circle cx="34.65" cy="10.6" r="1.9" />
      <rect x="50" y="0" width="25" height="13" rx="4.3" /><rect x="76" y="4.3" width="1.4" height="4.4" rx="0.7" />
    </svg>
  </div>
)
const AndroidStatus = () => (
  <div className="app-astat" aria-hidden="true">
    <span className="app-astat-time">9:30</span>
    <span className="app-astat-cam" />
    <svg className="app-astat-lv" width="45.5" height="11.5" viewBox="0 0 45.5 11.5" fill="currentColor" strokeWidth="1">
      <path d="M7.5 11.5 0 2.7c4.3-3.59 10.69-3.59 15 0L7.5 11.5ZM19.5 11.5l11-11v11h-11ZM37.5.5h6V2h2v9.5h-10V2h2V.5Z" />
    </svg>
  </div>
)

/* ---------- Navigation, iOS ---------- */

// The iOS glass material, as Apple draws it: a layer of its own behind a bar button or the tab bar.
export const Glass = () => <i className="app-glass app-gbg" aria-hidden="true" />

export function AppHeader({ title = 'Title', action, onAction }) {
  return (
    <div className="app-header">
      <span className="app-header-t">{title}</span>
      {action === 'close'
        ? <button type="button" className="app-gbtn" aria-label="Close" onClick={onAction}><Glass /><Icon name="close" size={16} /></button>
        : action ? <button type="button" className="app-header-txt" onClick={onAction}><Glass /><span>{action}</span></button> : null}
    </div>
  )
}

export function AppTabs({ tabs = ['Actions', 'Alerts'], selected, onChange }) {
  const [sel, setSel] = useState(selected || tabs[0])
  const pick = t => { setSel(t); if (onChange) onChange(t) }
  // Left and right arrows move between tabs, as a tab list should.
  const key = (e, i) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
    const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length
    pick(tabs[n]); e.currentTarget.parentNode.children[n].focus()
  }
  return (
    <div className="app-tabs" role="tablist" aria-label={tabs.join(' and ')}>
      {tabs.map((t, i) => <button key={t} type="button" role="tab" aria-selected={sel === t} tabIndex={sel === t ? 0 : -1} onClick={() => pick(t)} onKeyDown={e => key(e, i)}>{t}</button>)}
    </div>
  )
}

export const NavAction = ({ icon, label, onPress }) => (
  <button type="button" className="app-gbtn" aria-label={label} onClick={onPress}><Glass /><Icon name={icon} /></button>
)
const NAV_ACTIONS = [<NavAction key="s" icon="search" label="Search" />, <NavAction key="b" icon="bell" label="Notifications" />]

// back: false leaves the back button out (a top-level screen). No children: the title alone.
export function IosNavBar({ type = 'large', title = 'Settings', onBack, back = true, children = NAV_ACTIONS }) {
  // bare: a screen with no header keeps the status bar alone (the Dashboard)
  if (type === 'bare') return <div className="app-inav bare"><IosStatus /></div>
  return (
    <div className={'app-inav ' + type}>
      <IosStatus />
      {back && <button type="button" className="app-gbtn app-inav-back" aria-label="Back" onClick={onBack}><Glass /><Icon name="back" /></button>}
      <span className="app-inav-t">{title}</span>
      <div className="app-inav-acts">{children}</div>
    </div>
  )
}

// appearance: 'light' or 'dark' pins the glass; leave it out and the bar follows the theme around it.
export function IosTabBar({ appearance, selected = 'Home', onSelect }) {
  const [sel, setSel] = useState(selected)
  const pick = n => { setSel(n); if (onSelect) onSelect(n) }
  return (
    <div className="app-itab" role="group" aria-label={'Tab bar, ' + sel + ' selected'} data-cap-name={sel + (appearance === 'light' ? ' Light' : appearance === 'dark' ? ' Dark' : '')} data-theme={appearance === 'light' ? 'daylight' : appearance === 'dark' ? 'bentley' : undefined}>
      <div className="app-itab-pill">
        <Glass />
        {TABS.map(([n, ic], i) => (
          <button key={n} type="button" aria-label={n} aria-pressed={sel === n} style={{ left: 4 + 68 * i }} onClick={() => pick(n)}>
            <TabIcon name={ic} selected={sel === n} size={28} />
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------- Navigation, Android ---------- */

export const BarAction = ({ icon, label, onPress }) => (
  <button type="button" className="app-abtn" aria-label={label} onClick={onPress}><Icon name={icon} /></button>
)
const BAR_ACTIONS = [<BarAction key="s" icon="search" label="Search" />, <BarAction key="b" icon="bell" label="Notifications" />]

export function AndroidTopAppBar({ type = 'large', title = 'Settings', onBack, children = BAR_ACTIONS }) {
  return (
    <div className={'app-atop ' + type}>
      <AndroidStatus />
      <button type="button" className="app-abtn app-atop-back" aria-label="Back" onClick={onBack}><ArrowLeft /></button>
      <span className="app-atop-t">{title}</span>
      <div className="app-atop-acts">{children}</div>
    </div>
  )
}

export function AndroidNavigationBar({ selected = 'Home', onSelect }) {
  const [sel, setSel] = useState(selected)
  const pick = n => { setSel(n); if (onSelect) onSelect(n) }
  return (
    <div className="app-anav" role="group" aria-label={'Navigation bar, ' + sel + ' selected'} data-cap-name={sel}>
      {TABS.map(([n, ic]) => (
        <button key={n} type="button" aria-pressed={sel === n} onClick={() => pick(n)}><TabIcon name={ic} selected={sel === n} /><span>{n}</span></button>
      ))}
    </div>
  )
}

/* ---------- Home screen ---------- */

const TORCAL = { name: 'Torcal First Edition', image: CAR }
// the carousel steps through every angle of the car we have, all at 0 saturation
const CARS = [TORCAL, ...[['side-left', 'side'], ['rear34', 'rear three quarter'], ['front', 'front']].map(([f]) => ({ name: 'Torcal First Edition', image: './ds/car/' + f + '.webp' }))]

export function CarCarousel({ cars = CARS, index = 0, onChange, onInfo }) {
  const [i, setI] = useState(index)
  const go = d => { const n = (i + d + cars.length) % cars.length; setI(n); if (onChange) onChange(n) }
  return (
    <div className="app-car" role="group" aria-roledescription="carousel" aria-label="Your cars">
      <img className="app-car-img" src={cars[i].image} alt={cars[i].name} width="300" height="142" />
      <button type="button" className="app-car-prev" aria-label="Previous car" onClick={() => go(-1)}><Icon name="back" /></button>
      <button type="button" className="app-car-next" aria-label="Next car" onClick={() => go(1)}><Icon name="chevron" /></button>
      <button type="button" className="app-car-info" aria-label="Vehicle information" onClick={onInfo}><Icon name="info" size={22} /></button>
      <div className="app-car-dots" role="img" aria-label={'Car ' + (i + 1) + ' of ' + cars.length}>
        {cars.map((c, k) => <i key={k} className={k === i ? 'on' : undefined} />)}
      </div>
    </div>
  )
}

export function Greeting({ greeting = 'Good afternoon, Jake', date = 'Sunday 29 November' }) {
  return (
    <div className="app-greet">
      <span className="g1">{greeting}</span>
      <span className="g2">{date}</span>
    </div>
  )
}

// The car's name, when it was last heard from and its state. children: the actions that sit above the state, as on Home.
export function VehicleNameAndStatus({ name = 'Torcal First Edition', contact = 'Last vehicle contact: Sunday 29 November 08:43', status = 'Vehicle locked', icon = 'lock', children }) {
  return (
    <div className="app-veh">
      <span className="v1">{name}</span>
      <span className="v2">{contact}</span>
      {children && <div className="app-veh-acts">{children}</div>}
      <div className="app-veh-status"><Icon name={icon} size={18} /><span>{status}</span></div>
    </div>
  )
}

export function Range({ label = 'Electric range', value = '176 mi', percent = 74 }) {
  // Figma 110:1517: an 80 px ring, open for a quarter turn at the bottom. A 1.4 px track, a 3 px progress arc
  // on the same outer edge, and the percentage in the middle.
  const turn = 0.75, rt = 39.3, rp = 38.5
  const dash = (r, part) => 2 * Math.PI * r * turn * part + ' ' + 2 * Math.PI * r
  return (
    <div className="app-range">
      <div className="app-ring">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" role="img" aria-label={'Battery at ' + percent + '%'}>
          <g transform="rotate(135 40 40)">
            <circle className="trk" cx="40" cy="40" r={rt} strokeWidth="1.4" strokeDasharray={dash(rt, 1)} />
            <circle className="prg" cx="40" cy="40" r={rp} strokeWidth="3" strokeDasharray={dash(rp, Math.max(0, Math.min(100, percent)) / 100)} />
          </g>
        </svg>
        <span className="app-ring-pc" aria-hidden="true">{percent}%</span>
      </div>
      <div className="app-range-t"><span>{label}</span><b>{value}</b></div>
    </div>
  )
}

export function InfoCell({ icon = 'gauge', label = 'Mileage', value = '4,041 mi', width = 'full', chevron, onPress }) {
  const inner = <><Icon name={icon} size={28} /><span className="app-info-t"><span>{label}</span><b>{value}</b></span>{chevron && <Icon name="chevron" size={22} />}</>
  const cls = 'app-info' + (width === 'half' ? ' half' : '')
  return chevron ? <button type="button" className={cls} onClick={onPress}>{inner}</button> : <div className={cls}>{inner}</div>
}

export function DoorsDiagram({ title = 'Doors', front = ['Closed', 'Closed'], rear = ['Closed', 'Closed'] }) {
  const doors = [['fl', 'Front left', front[0]], ['fr', 'Front right', front[1]], ['rl', 'Rear left', rear[0]], ['rr', 'Rear right', rear[1]]]
  return (
    <div className="app-doors" role="group" aria-label={title}>
      <span className="app-doors-h">{title}</span>
      <svg className="app-doors-car" width="48" height="108" viewBox="0 0 48 108" aria-hidden="true">
        <path className="body" d="M5 12C5 4 12 0 24 0s19 4 19 12v84c0 8-7 12-19 12S5 104 5 96V12Z" />
        <path fill="none" d="M10 32c7-5 21-5 28 0l-2 14c-7-2-17-2-24 0l-2-14ZM12 80c7 2 17 2 24 0l2 10c-7 4-21 4-28 0l2-10ZM43 36l5 3M5 36l-5 3" />
      </svg>
      <img className="app-doors-top" src="./ds/kombi/car-top.webp" alt="" width="66" height="140" />
      {doors.map(([k, name, state]) => <span key={k} className={'app-doors-l ' + k}><span className="app-vh">{name}: </span>{state}</span>)}
    </div>
  )
}

const REMOTE = { inactive: 'Not active', active: 'Currently active', error: 'Preconditions not met' }
export function RemoteCard({ title = 'Activate climate', image = CABIN, status = 'inactive', message }) {
  return (
    <div className={'app-remote ' + status}>
      <img src={image} alt="Torcal cabin, seen from the rear seats" width="402" height="190" loading="lazy" decoding="async" />
      <div className="app-remote-t">
        <b>{title}</b>
        <span><i aria-hidden="true" />{message || REMOTE[status]}</span>
      </div>
    </div>
  )
}

/* ---------- Actions and messages ---------- */

export const AppButton = ({ icon = 'lock', label = 'Lock', variant = 'primary', onPress }) => (
  <button type="button" className={'app-btn ' + variant} aria-label={label} onClick={onPress}><Icon name={icon} size={26} /></button>
)

export const Banner = ({ children = 'Last updated: 29 November at 15:59' }) => <div className="app-banner">{children}</div>

export function NotificationRow({ title = 'Torcal locked', date = '29 November 2026, 08:46', body = 'Your Torcal was locked successfully.', image = CAR }) {
  return (
    <div className="app-note">
      <img src={image} alt="" width="56" height="28" loading="lazy" decoding="async" />
      <div><b>{title}</b><span>{date}</span><span>{body}</span></div>
    </div>
  )
}

/* ---------- Device frames and templates ---------- */

// [name, width, height, has an island]: the sizes on the Device Frames board (Figma 66:128).
const IPHONES = [
  ['iPhone 17e', 390, 844, false],
  ['iPhone 17, 17 Pro, 18 Pro', 402, 874, true],
  ['iPhone Air', 420, 912, true],
  ['iPhone 17 Pro Max, 18 Pro Max', 440, 956, true],
  ['iPhone Duo, closed', 466, 678, false],
  ['iPhone Duo, open, portrait', 626, 890, false],
  ['iPhone Duo, open, landscape', 890, 626, false],
]
const ANDROIDS = [
  ['Pixel 8', 412, 915],
  ['Pixel 8 Pro', 448, 998],
  ['Galaxy S24', 360, 780],
  ['Galaxy S24+', 384, 832],
  ['Galaxy S24 Ultra', 384, 824],
  ['Foldable, folded (compact)', 412, 917],
  ['Foldable, open (medium)', 700, 840],
  ['Foldable, open landscape (expanded)', 1280, 800],
]

// A plain drawn phone: a 7 px body round the screen, the status bar and the home indicator. The body is part of
// the box, so nothing is drawn outside it. children: the screen; left out, the frame is empty.
// scale: built at its true size and shown smaller (the frames page shows them at 1:2).
export function DeviceFrame({ platform = 'ios', width, height, island = true, scale = 1, name, children }) {
  const ios = platform === 'ios'
  const w = width || (ios ? 402 : 412), h = height || (ios ? 874 : 915)
  const frame = (
    <div className={'app-dev ' + platform} style={{ width: w + 14, height: h + 14 }}>
      <div className="app-dev-screen">
        {children || (ios ? <IosStatus island={island} /> : <AndroidStatus />)}
        {ios ? <span className="app-home" aria-hidden="true" /> : <div className="app-gesture" aria-hidden="true"><span /></div>}
      </div>
    </div>
  )
  if (scale === 1) return frame
  return (
    <div className="app-dev-fit" style={{ width: (w + 14) * scale, height: (h + 14) * scale }} role="img" aria-label={`${name || 'Device'} frame, ${w} by ${h} ${ios ? 'points' : 'density-independent pixels'}`}>
      <div style={{ width: w + 14, height: h + 14, transform: `scale(${scale})` }}>{frame}</div>
    </div>
  )
}
export const ScreenContent = ({ children = 'Content' }) => <div className="app-content"><span>{children}</span></div>

/* ---------- The board: one stage per component ---------- */

// The stage. Variants sit in a row and wrap; col stacks bars that share a width.
const Back = ({ col, w, cls, children }) => (
  <div className="bd-stage back app-x"><Vars col={col} w={w} className={cls}>{children}</Vars></div>
)
// One platform's version of a component, named, beside the others in the same stage.
const Plat = ({ name, children }) => (
  <div className="app-plat"><h2 className="app-plat-h">{name}</h2><Vars col>{children}</Vars></div>
)
const cap = s => s[0].toUpperCase() + s.slice(1)
const Frames = ({ platform, list, unit }) => (
  <div className="app-frames">
    {list.map(([name, w, h, island]) => (
      <Var key={name}>
        <DeviceFrame platform={platform} name={name} width={w} height={h} island={island} scale={0.5} />
        <p className="app-frame-n">{name}</p>
        <p className="bd-cap">{w} × {h} {unit}</p>
      </Var>
    ))}
  </div>
)

export const PARTS = [
  {
    id: 'frames', title: 'Device Frames', label: 'Device Frames', group: 'Devices',
    Render: () => (
      <div className="bd-stage back app-x">
        <div className="bd-vars col app-plats">
          <div className="app-plat"><h2 className="app-plat-h">iPhone</h2><Frames platform="ios" list={IPHONES} unit="pt" /></div>
          <div className="app-plat"><h2 className="app-plat-h">Android</h2><Frames platform="android" list={ANDROIDS} unit="dp" /></div>
        </div>
      </div>
    ),
    code: `<DeviceFrame platform="ios" width={402} height={874} />
<DeviceFrame platform="ios" width={390} height={844} island={false} />
<DeviceFrame platform="android" width={412} height={915} />`,
  },
  {
    id: 'nav-bar', title: 'Nav Bar', label: 'Nav Bar', group: 'Navigation',
    Render: () => (
      <Back cls="app-plats">
        <Plat name="iOS Nav Bar">{['large', 'standard'].map(t => <Var key={t} name={cap(t)}><IosNavBar type={t} /></Var>)}<Var name="Top Level"><IosNavBar type="standard" back={false} /></Var><Var name="Title Only"><IosNavBar type="standard" back={false}>{[]}</IosNavBar></Var><Var name="Status Only"><IosNavBar type="bare" /></Var></Plat>
        <Plat name="Android Top App Bar">{['large', 'small'].map(t => <Var key={t} name={cap(t)}><AndroidTopAppBar type={t} /></Var>)}</Plat>
      </Back>
    ),
    code: `<IosNavBar type="large" title="Settings" onBack={back}>
  <NavAction icon="search" label="Search" />
  <NavAction icon="bell" label="Notifications" />
</IosNavBar>
<IosNavBar type="standard" title="Settings" onBack={back} />

<AndroidTopAppBar type="large" title="Settings" onBack={back}>
  <BarAction icon="search" label="Search" />
  <BarAction icon="bell" label="Notifications" />
</AndroidTopAppBar>
<AndroidTopAppBar type="small" title="Settings" onBack={back} />`,
  },
  {
    id: 'tabs', title: 'Header Tabs', label: 'Header Tabs', group: 'Navigation',
    Render: () => <Back col><AppTabs selected="Actions" /><AppTabs selected="Alerts" /></Back>,
    code: `<AppTabs
  tabs={['Actions', 'Alerts']}
  selected="Actions"
  onChange={setTab}
/>`,
  },
  {
    id: 'tab-bar', title: 'Tab Bar', label: 'Tab Bar', group: 'Navigation',
    // light or dark follows the page switch; the selected tab's icon is solid
    Render: ({ shellLight }) => {
      const a = shellLight ? 'light' : 'dark'
      return (
        <Back cls="app-plats">
          <Plat name="iOS Tab Bar"><div className={'app-itab-set ' + a}>{TABS.map(([n]) => <IosTabBar key={n} appearance={a} selected={n} />)}</div></Plat>
          <Plat name="Android Navigation Bar">{TABS.map(([n]) => <AndroidNavigationBar key={n} selected={n} />)}</Plat>
        </Back>
      )
    },
    code: `<IosTabBar
  appearance="light"
  selected="Home"
  onSelect={setTab}
/>

<AndroidNavigationBar
  selected="Home"
  onSelect={setTab}
/>`,
  },
  {
    id: 'car-carousel', title: 'Car Carousel', label: 'Car Carousel', group: 'Home Screen',
    Render: () => <Back><CarCarousel /></Back>,
    code: `<CarCarousel
  cars={cars}
  index={0}
  onChange={setCar}
  onInfo={openVehicleInfo}
/>`,
  },
  {
    id: 'greeting', title: 'Greeting', label: 'Greeting', group: 'Home Screen',
    Render: () => <Back><Greeting /></Back>,
    code: `<Greeting
  greeting="Good afternoon, Jake"
  date="Sunday 29 November"
/>`,
  },
  {
    id: 'vehicle-name-and-status', title: 'Vehicle Name And Status', label: 'Vehicle Name And Status', group: 'Home Screen',
    Render: () => (
      <Back w={402}>
        <Var name="Default"><VehicleNameAndStatus /></Var>
        <Var name="With Actions"><VehicleNameAndStatus><AppButton icon="lock" label="Lock" /><AppButton icon="unlock" label="Unlock" /></VehicleNameAndStatus></Var>
      </Back>
    ),
    code: `<VehicleNameAndStatus
  name="Torcal First Edition"
  contact="Last vehicle contact: Sunday 29 November 08:43"
  status="Vehicle locked"
  icon="lock"
/>

<VehicleNameAndStatus name="Torcal First Edition" contact={contact} status="Vehicle locked" icon="lock">
  <AppButton icon="lock" label="Lock" onPress={lock} />
  <AppButton icon="unlock" label="Unlock" onPress={unlock} />
</VehicleNameAndStatus>`,
  },
  {
    id: 'range', title: 'Range', label: 'Range', group: 'Home Screen',
    Render: () => <Back><Range /></Back>,
    code: `<Range
  label="Electric range"
  value="176 mi"
  percent={74}
/>`,
  },
  {
    id: 'info-cell', title: 'Info Cell', label: 'Info Cell', group: 'Home Screen',
    Render: () => <Back col><Var name="Half"><InfoCell width="half" /></Var><Var name="Full"><InfoCell /></Var><Var name="Chevron"><InfoCell chevron /></Var></Back>,
    code: `<InfoCell icon="gauge" label="Mileage" value="4,041 mi" width="half" />
<InfoCell icon="gauge" label="Mileage" value="4,041 mi" />
<InfoCell icon="gauge" label="Mileage" value="4,041 mi" chevron onPress={open} />`,
  },
  {
    id: 'doors-diagram', title: 'Doors Diagram', label: 'Doors Diagram', group: 'Home Screen',
    Render: () => <Back><DoorsDiagram /></Back>,
    code: `<DoorsDiagram
  title="Doors"
  front={['Closed', 'Closed']}
  rear={['Closed', 'Closed']}
/>`,
  },
  {
    id: 'remote-card', title: 'Remote Card', label: 'Remote Card', group: 'Home Screen',
    Render: () => <Back w={402}>{['inactive', 'active', 'error'].map(t => <Var key={t} name={cap(t)}><RemoteCard status={t} /></Var>)}</Back>,
    code: `<RemoteCard
  title="Activate climate"
  image="./ds/app/interior.webp"
  status="active"
/>`,
  },
  {
    id: 'ios-glass', title: 'iOS Glass', label: 'iOS Glass', group: 'Bars',
    // 17 Dec: from Apple's iOS and iPadOS 27 kit, Liquid Glass, Regular, Small (dark 5426:6767, light 5564:42811), 48 round
    Render: () => <Back>{[['Light', 'daylight', '#ffffff'], ['Dark', 'bentley', '#040404']].map(([n, t, bg]) => <Var key={n} name={n}><div className="app-x app-glass-demo" data-theme={t} style={{ background: bg, padding: 24, display: 'flex', gap: 24, alignItems: 'center' }}><span className="app-gbtn" style={{ width: 48, height: 48 }}><Glass /><Icon name="back" /></span><span style={{ position: 'relative', width: 360, height: 62, borderRadius: 31, display: 'block' }}><i className="app-glass app-gbg" style={{ position: 'absolute', inset: 0, borderRadius: 31 }} /></span></div></Var>)}</Back>,
    code: `<Glass />   // the layer behind a bar button (44 round) or the tab bar (360 x 62)`,
  },
  {
    id: 'button', title: 'App Button', label: 'App Button', group: 'Actions and Messages',
    Render: () => <Back>{['primary', 'secondary'].map(t => <Var key={t} name={cap(t)}><AppButton variant={t} /></Var>)}</Back>,
    code: `<AppButton icon="lock" label="Lock" onPress={lock} />
<AppButton icon="lock" label="Lock" variant="secondary" onPress={lock} />`,
  },
  {
    id: 'banner', title: 'Banner', label: 'Banner', group: 'Actions and Messages',
    Render: () => <Back><Banner /></Back>,
    code: `<Banner>
  Last updated: 29 November at 15:59
</Banner>`,
  },
  {
    id: 'notification-row', title: 'Notification Row', label: 'Notification Row', group: 'Actions and Messages',
    Render: () => <Back><NotificationRow /></Back>,
    code: `<NotificationRow
  title="Torcal locked"
  date="29 November 2026, 08:46"
  body="Your Torcal was locked successfully."
/>`,
  },
  {
    id: 'templates', title: 'Templates', label: 'Templates', group: 'Templates',
    Render: () => (
      <Back cls="app-tpls">
        <Var name="iOS, Large Title"><DeviceFrame platform="ios"><IosNavBar type="large" /><ScreenContent /><IosTabBar /></DeviceFrame></Var>
        <Var name="iOS, Standard"><DeviceFrame platform="ios"><IosNavBar type="standard" /><ScreenContent /><IosTabBar /></DeviceFrame></Var>
        <Var name="Android, Large Title"><DeviceFrame platform="android"><AndroidTopAppBar type="large" /><ScreenContent /><AndroidNavigationBar /></DeviceFrame></Var>
        <Var name="Android, Small Bar"><DeviceFrame platform="android"><AndroidTopAppBar type="small" /><ScreenContent /><AndroidNavigationBar /></DeviceFrame></Var>
      </Back>
    ),
    code: `<DeviceFrame platform="ios">
  <IosNavBar type="large" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <IosTabBar selected="Home" />
</DeviceFrame>

<DeviceFrame platform="ios">
  <IosNavBar type="standard" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <IosTabBar selected="Home" />
</DeviceFrame>

<DeviceFrame platform="android">
  <AndroidTopAppBar type="large" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <AndroidNavigationBar selected="Home" />
</DeviceFrame>

<DeviceFrame platform="android">
  <AndroidTopAppBar type="small" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <AndroidNavigationBar selected="Home" />
</DeviceFrame>`,
  },
]

// Board sections, in board order. This page is Brand only, so exp is not used.
const GROUPS = ['Devices', 'Navigation', 'Home Screen', 'Actions and Messages', 'Templates']

export default function AppComponents(props) {
  return (
    <article className="bd">
      <header><h1>App Components</h1></header>
      {GROUPS.map(g => (
        <section className="bd-sec" key={g}>
          <h2 className="bd-h">{g}</h2>
          <div className="bd-specs">
            {PARTS.filter(p => p.group === g).map(p => (
              <Spec key={p.id} title={p.label} data-part={p.id}><p.Render {...props} /></Spec>
            ))}
          </div>
        </section>
      ))}
    </article>
  )
}
