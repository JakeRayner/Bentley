// App components, built live after the Figma boards "09 App components" (light 110:1453, dark 408:24774).
// Every component is real DOM at Figma's sizes: iOS parts are 402 px wide, Android parts 412 px.
// PARTS lists each component once; the page below is PARTS in board order, so the two cannot drift apart.
// Each part is a specimen: its title and a stage on the grey backing. Bars stack, cards and buttons sit in a row,
// and the specimens flow side by side, so the phone templates sit two to a row.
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

// The selected iOS tab is the same library icon, filled. As in Figma, only closed shapes take the fill:
// the bell's clapper and the user's shoulders stay as lines.
function Solid({ name, size = 24 }) {
  const parts = LIB[ALIAS[name]] || []
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" style={{ flex: 'none', display: 'block' }}>
      {parts.map(([d, x, y], i) => d.split(/(?=M)/).map((sub, k) => (
        <path key={i + '-' + k} d={sub} transform={`translate(${x} ${y})`} fill={/Z\s*$/i.test(sub) ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />
      )))}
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

const IosStatus = () => (
  <div className="app-istat" aria-hidden="true">
    <span className="app-istat-time">9:41</span>
    <span className="app-istat-island" />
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

export function AppHeader({ title = 'Title', action, onAction }) {
  return (
    <div className="app-header">
      <span className="app-header-t">{title}</span>
      {action === 'close'
        ? <button type="button" className="app-glass app-gbtn" aria-label="Close" onClick={onAction}><Icon name="close" /></button>
        : action ? <button type="button" className="app-glass app-header-txt" onClick={onAction}>{action}</button> : null}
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
  <button type="button" className="app-glass app-gbtn" aria-label={label} onClick={onPress}><Icon name={icon} /></button>
)
const NAV_ACTIONS = [<NavAction key="s" icon="search" label="Search" />, <NavAction key="b" icon="bell" label="Notifications" />]

export function IosNavBar({ type = 'large', title = 'Settings', onBack, children = NAV_ACTIONS }) {
  return (
    <div className={'app-inav ' + type}>
      <IosStatus />
      <button type="button" className="app-glass app-gbtn app-inav-back" aria-label="Back" onClick={onBack}><Icon name="back" /></button>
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
    <div className="app-itab" role="group" aria-label={'Tab bar, ' + sel + ' selected'} data-theme={appearance === 'light' ? 'daylight' : appearance === 'dark' ? 'bentley' : undefined}>
      <div className="app-glass app-itab-pill">
        {TABS.map(([n, ic], i) => (
          <button key={n} type="button" aria-label={n} aria-pressed={sel === n} style={{ left: 4 + 68 * i }} onClick={() => pick(n)}>
            {sel === n && ic !== 'b' ? <Solid name={ic} size={28} /> : <Icon name={ic} size={28} />}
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
    <div className="app-anav" role="group" aria-label={'Navigation bar, ' + sel + ' selected'}>
      {TABS.map(([n, ic]) => (
        <button key={n} type="button" aria-pressed={sel === n} onClick={() => pick(n)}><Icon name={ic} /><span>{n}</span></button>
      ))}
    </div>
  )
}

/* ---------- Home screen ---------- */

const TORCAL = { name: 'Torcal First Edition', image: CAR }
const CARS = [TORCAL, TORCAL, TORCAL, TORCAL, TORCAL]

export function CarCarousel({ cars = CARS, index = 0, onChange, onInfo }) {
  const [i, setI] = useState(index)
  const go = d => { const n = (i + d + cars.length) % cars.length; setI(n); if (onChange) onChange(n) }
  return (
    <div className="app-car" role="group" aria-roledescription="carousel" aria-label="Your cars">
      <img className="app-car-img" src={cars[i].image} alt={cars[i].name + ', front three quarter view'} width="300" height="142" />
      <button type="button" className="app-car-prev" aria-label="Previous car" onClick={() => go(-1)}><Icon name="back" /></button>
      <button type="button" className="app-car-next" aria-label="Next car" onClick={() => go(1)}><Icon name="chevron" /></button>
      <button type="button" className="app-car-info" aria-label="Vehicle information" onClick={onInfo}><Icon name="info" size={22} /></button>
      <div className="app-car-dots" role="img" aria-label={'Car ' + (i + 1) + ' of ' + cars.length}>
        {cars.map((c, k) => <i key={k} className={k === i ? 'on' : undefined} />)}
      </div>
    </div>
  )
}

export function Greeting({ greeting = 'Good afternoon, Jake', date = 'Sunday 29 November', model = 'Torcal First Edition', contact = 'Last vehicle contact: Sunday 29 November 08:43' }) {
  return (
    <div className="app-greet">
      <span className="g1">{greeting}</span>
      <span className="g2">{date}</span>
      <span className="g3">{model}</span>
      <span className="g4">{contact}</span>
    </div>
  )
}

export const StatusLine = ({ icon = 'lock', children = 'Vehicle locked' }) => (
  <div className="app-status"><Icon name={icon} size={18} /><span>{children}</span></div>
)

export function Range({ label = 'Electric range', value = '276 mi', percent = 74 }) {
  // Figma: an 80 px ring, 4.8 px thick, open for a quarter turn at the bottom.
  const r = 37.6, c = 2 * Math.PI * r, arc = c * 0.75
  return (
    <div className="app-range">
      <div className="app-ring">
        <svg width="80" height="80" viewBox="0 0 80 80" fill="none" role="img" aria-label={'Battery at ' + percent + '%'}>
          <g transform="rotate(135 40 40)" strokeWidth="4.8">
            <circle className="trk" cx="40" cy="40" r={r} strokeDasharray={arc + ' ' + c} />
            <circle className="prg" cx="40" cy="40" r={r} strokeDasharray={arc * percent / 100 + ' ' + c} />
          </g>
        </svg>
        <span className="app-ring-ic"><Icon name="battery" size={28} /></span>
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

export const Banner = ({ children = 'Last updated: 29/11 at 15:59' }) => <div className="app-banner">{children}</div>

export function NotificationRow({ title = 'Torcal locked', date = '29/11/2026 08:46', body = 'Your Torcal was locked successfully.', image = CAR }) {
  return (
    <div className="app-note">
      <img src={image} alt="" width="56" height="28" loading="lazy" decoding="async" />
      <div><b>{title}</b><span>{date}</span><span>{body}</span></div>
    </div>
  )
}

export const SectionGap = () => <div className="app-gap" />

/* ---------- Templates ---------- */

// A plain drawn phone: a rounded rectangle around the screen, nothing more.
export function Screen({ platform = 'ios', children }) {
  return (
    <div className={'app-phone ' + platform}>
      {children}
      {platform === 'ios' ? <span className="app-home" aria-hidden="true" /> : <div className="app-gesture" aria-hidden="true"><span /></div>}
    </div>
  )
}
export const ScreenContent = ({ children = 'Content' }) => <div className="app-content"><span>{children}</span></div>

/* ---------- The board: one stage per component, on the backing as in Figma ---------- */

// col: bars that share a width stack. Otherwise the variants sit in a row and wrap.
const Back = ({ col, w, children }) => (
  <div className="bd-stage back app-x"><Vars col={col} w={w}>{children}</Vars></div>
)
const cap = s => s[0].toUpperCase() + s.slice(1)

export const PARTS = [
  {
    id: 'header', title: 'App / Header', label: 'App / Header', group: 'Navigation, iOS',
    Render: () => <Back col><AppHeader /><AppHeader action="Edit" /><AppHeader action="close" /></Back>,
    code: `<AppHeader title="Title" />
<AppHeader title="Title" action="Edit" onAction={edit} />
<AppHeader title="Title" action="close" onAction={close} />`,
  },
  {
    id: 'tabs', title: 'App / Tabs', label: 'App / Tabs', group: 'Navigation, iOS',
    Render: () => <Back col><AppTabs selected="Actions" /><AppTabs selected="Alerts" /></Back>,
    code: `<AppTabs
  tabs={['Actions', 'Alerts']}
  selected="Actions"
  onChange={setTab}
/>`,
  },
  {
    id: 'nav-bar', title: 'iOS / Nav Bar', label: 'iOS / Nav bar', group: 'Navigation, iOS',
    Render: () => <Back col>{['large', 'standard'].map(t => <Var key={t} name={cap(t)}><IosNavBar type={t} /></Var>)}</Back>,
    code: `<IosNavBar type="large" title="Settings" onBack={back}>
  <NavAction icon="search" label="Search" />
  <NavAction icon="bell" label="Notifications" />
</IosNavBar>`,
  },
  {
    id: 'tab-bar', title: 'iOS / Tab Bar, Glass', label: 'iOS / Tab bar, Glass', group: 'Navigation, iOS',
    Render: () => (
      <Back>
        {['light', 'dark'].map(a => (
          <Var key={a} name={cap(a)}>
            <div className={'app-itab-set ' + a}>{TABS.map(([n]) => <IosTabBar key={n} appearance={a} selected={n} />)}</div>
          </Var>
        ))}
      </Back>
    ),
    code: `<IosTabBar
  appearance="light"
  selected="Home"
  onSelect={setTab}
/>`,
  },
  {
    id: 'top-app-bar', title: 'Android / Top App Bar', label: 'Android / Top app bar', group: 'Navigation, Android',
    Render: () => <Back col>{['large', 'small'].map(t => <Var key={t} name={cap(t)}><AndroidTopAppBar type={t} /></Var>)}</Back>,
    code: `<AndroidTopAppBar type="large" title="Settings" onBack={back}>
  <BarAction icon="search" label="Search" />
  <BarAction icon="bell" label="Notifications" />
</AndroidTopAppBar>`,
  },
  {
    id: 'navigation-bar', title: 'Android / Navigation Bar', label: 'Android / Navigation bar', group: 'Navigation, Android',
    Render: () => <Back col>{TABS.map(([n]) => <AndroidNavigationBar key={n} selected={n} />)}</Back>,
    code: `<AndroidNavigationBar
  selected="Home"
  onSelect={setTab}
/>`,
  },
  {
    id: 'car-carousel', title: 'App / Car Carousel', label: 'App / Car carousel', group: 'Home Screen',
    Render: () => <Back><CarCarousel /></Back>,
    code: `<CarCarousel
  cars={cars}
  index={0}
  onChange={setCar}
  onInfo={openVehicleInfo}
/>`,
  },
  {
    id: 'greeting', title: 'App / Greeting', label: 'App / Greeting', group: 'Home Screen',
    Render: () => <Back><Greeting /></Back>,
    code: `<Greeting
  greeting="Good afternoon, Jake"
  date="Sunday 29 November"
  model="Torcal First Edition"
  contact="Last vehicle contact: Sunday 29 November 08:43"
/>`,
  },
  {
    id: 'status-line', title: 'App / Status Line', label: 'App / Status line', group: 'Home Screen',
    Render: () => <Back><StatusLine /></Back>,
    code: `<StatusLine icon="lock">
  Vehicle locked
</StatusLine>`,
  },
  {
    id: 'range', title: 'App / Range', label: 'App / Range', group: 'Home Screen',
    Render: () => <Back><Range /></Back>,
    code: `<Range
  label="Electric range"
  value="276 mi"
  percent={74}
/>`,
  },
  {
    id: 'info-cell', title: 'App / Info Cell', label: 'App / Info cell', group: 'Home Screen',
    Render: () => <Back col><Var name="Half"><InfoCell width="half" /></Var><Var name="Full"><InfoCell /></Var><Var name="Chevron"><InfoCell chevron /></Var></Back>,
    code: `<InfoCell icon="gauge" label="Mileage" value="4,041 mi" width="half" />
<InfoCell icon="gauge" label="Mileage" value="4,041 mi" />
<InfoCell icon="gauge" label="Mileage" value="4,041 mi" chevron onPress={open} />`,
  },
  {
    id: 'doors-diagram', title: 'App / Doors Diagram', label: 'App / Doors diagram', group: 'Home Screen',
    Render: () => <Back><DoorsDiagram /></Back>,
    code: `<DoorsDiagram
  title="Doors"
  front={['Closed', 'Closed']}
  rear={['Closed', 'Closed']}
/>`,
  },
  {
    id: 'remote-card', title: 'App / Remote Card', label: 'App / Remote card', group: 'Home Screen',
    Render: () => <Back w={402}>{['inactive', 'active', 'error'].map(t => <Var key={t} name={cap(t)}><RemoteCard status={t} /></Var>)}</Back>,
    code: `<RemoteCard
  title="Activate climate"
  image="./ds/app/interior.webp"
  status="active"
/>`,
  },
  {
    id: 'button', title: 'App / Button', label: 'App / Button', group: 'Actions and Messages',
    Render: () => <Back>{['primary', 'secondary'].map(t => <Var key={t} name={cap(t)}><AppButton variant={t} /></Var>)}</Back>,
    code: `<AppButton icon="lock" label="Lock" onPress={lock} />
<AppButton icon="lock" label="Lock" variant="secondary" onPress={lock} />`,
  },
  {
    id: 'banner', title: 'App / Banner', label: 'App / Banner', group: 'Actions and Messages',
    Render: () => <Back><Banner /></Back>,
    code: `<Banner>
  Last updated: 29/11 at 15:59
</Banner>`,
  },
  {
    id: 'notification-row', title: 'App / Notification Row', label: 'App / Notification row', group: 'Actions and Messages',
    Render: () => <Back><NotificationRow /></Back>,
    code: `<NotificationRow
  title="Torcal locked"
  date="29/11/2026 08:46"
  body="Your Torcal was locked successfully."
/>`,
  },
  {
    id: 'section-gap', title: 'App / Section Gap', label: 'App / Section gap', group: 'Actions and Messages',
    Render: () => <Back><SectionGap /></Back>,
    code: `<Greeting />
<SectionGap />
<Range />`,
  },
  {
    id: 'template-ios-large-title', title: 'Template / iOS, Large Title', label: 'Template / iOS, large title', group: 'Templates',
    Render: () => <Back><Screen platform="ios"><IosNavBar type="large" /><ScreenContent /><IosTabBar /></Screen></Back>,
    code: `<Screen platform="ios">
  <IosNavBar type="large" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <IosTabBar selected="Home" />
</Screen>`,
  },
  {
    id: 'template-ios-standard', title: 'Template / iOS, Standard', label: 'Template / iOS, standard', group: 'Templates',
    Render: () => <Back><Screen platform="ios"><IosNavBar type="standard" /><ScreenContent /><IosTabBar /></Screen></Back>,
    code: `<Screen platform="ios">
  <IosNavBar type="standard" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <IosTabBar selected="Home" />
</Screen>`,
  },
  {
    id: 'template-android-large-title', title: 'Template / Android, Large Title', label: 'Template / Android, large title', group: 'Templates',
    Render: () => <Back><Screen platform="android"><AndroidTopAppBar type="large" /><ScreenContent /><AndroidNavigationBar /></Screen></Back>,
    code: `<Screen platform="android">
  <AndroidTopAppBar type="large" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <AndroidNavigationBar selected="Home" />
</Screen>`,
  },
  {
    id: 'template-android-small-bar', title: 'Template / Android, Small Bar', label: 'Template / Android, small bar', group: 'Templates',
    Render: () => <Back><Screen platform="android"><AndroidTopAppBar type="small" /><ScreenContent /><AndroidNavigationBar /></Screen></Back>,
    code: `<Screen platform="android">
  <AndroidTopAppBar type="small" title="Settings" />
  <ScreenContent>Content</ScreenContent>
  <AndroidNavigationBar selected="Home" />
</Screen>`,
  },
]

// Board sections, in board order. This page is Brand only, so exp is not used.
const GROUPS = ['Navigation, iOS', 'Navigation, Android', 'Home Screen', 'Actions and Messages', 'Templates']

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
