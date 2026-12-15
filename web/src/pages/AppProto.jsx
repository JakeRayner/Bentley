// Example: the app, built from design system app components only, as the Figma screens
// "App A, Dashboard", "App A, Car remote" and "App A, Notifications" (2 App, Now, Design System Applied).
import React, { useState } from 'react'
import '../ds/board.css'
import '../ds/AppComponents.css'
import '../ds/Controls.css'
import { IosNavBar, IosStatus, NavAction, IosTabBar, CarCarousel, Greeting, VehicleNameAndStatus, Range, InfoCell, RemoteCard, AppButton, AppTabs, Banner, NotificationRow, DeviceFrame } from '../ds/AppComponents.jsx'
import { AskBentley } from '../ds/Assistant.jsx'
import { Icon } from '../icons.jsx'
import './appx.css'
import { Inspector, I } from '../docs/Inspect.jsx'

const ACTIONS = [<NavAction key="s" icon="search" label="Search" />, <NavAction key="b" icon="bell" label="Notifications" />]
// The nav bar title is all caps. Dashboard has no header, only the status bar. Notifications has its title and no actions.
const Bar = ({ title, bar }) => bar === 'none'
  ? <div className="ax-nav"><IosNavBar type="bare" /></div>
  : <div className="ax-nav"><IosNavBar type="standard" title={title} back={false}>{bar === 'title' ? [] : ACTIONS}</IosNavBar></div>
const NOTES = [
  ['Torcal locked', '29 November 2026, 08:46', 'Your Torcal was locked successfully.'],
  ['Charging complete', '28 November 2026, 23:10', 'Your Torcal is charged to 80%.'],
  ['Climate ready', '28 November 2026, 07:30', 'The cabin is at 21°C for your journey.'],
  ['Torcal locked', '27 November 2026, 18:02', 'Your Torcal was locked successfully.'],
  ['Service reminder', '26 November 2026, 09:00', 'Your service is due in 225 days. Book a visit.'],
]
function Phone({ tab, setTab, children, title, bar }) {
  return (
    <DeviceFrame platform="ios">
      <div className={'ax-screen' + (bar === 'none' ? ' no-bar' : '')}>
        <I n="Nav Bar" to="/components/app/nav-bar"><Bar title={title} bar={bar} /></I>
        <div className="ax-body">{children}</div>
        <I n="Tab Bar" to="/components/app/tab-bar"><div className="ax-tabs"><IosTabBar selected={tab} onSelect={setTab} /></div></I>
      </div>
    </DeviceFrame>
  )
}
export default function AppProto() {
  const [tab, setTab] = useState('Home')
  const [car, setCar] = useState(0)
  const [alerts, setAlerts] = useState('Actions')
  return (
    <article className="bd pp">
      <header className="pp-head"><h1>App</h1><p className="pp-desc">Dashboard, Car remote, Notifications and Ask Bentley, built from the design system components only. The app follows the phone: light mode gives Light, dark mode gives Dark (the glass), and the owner can override it. With Reduce Transparency on, Dark goes flat.</p></header>
      <Inspector><div className="ax-row app-x">
        <figure className="ax-fig"><figcaption className="bd-cap">Dashboard</figcaption>
          <Phone title="Dashboard" bar="none" tab={tab} setTab={setTab}>
            <I n="Car Carousel" to="/components/app/car-carousel"><CarCarousel index={car} onChange={setCar} /></I>
            <I n="Greeting" to="/components/app/greeting"><Greeting /></I>
            <I n="Vehicle Name And Status" to="/components/app/vehicle-name-and-status"><VehicleNameAndStatus><AppButton icon="lock" label="Lock" /><AppButton icon="unlock" label="Unlock" /></VehicleNameAndStatus></I>
            <I n="Range" to="/components/app/range"><Range /></I>
            <I n="Info Cell" to="/components/app/info-cell"><div className="ax-cells"><InfoCell icon="gauge" label="Mileage" value="1,919 mi" width="half" /><InfoCell icon="sun" label="Lights" value="Off" width="half" /></div></I>
          </Phone>
        </figure>
        <figure className="ax-fig"><figcaption className="bd-cap">Car Remote</figcaption>
          <Phone title="Car remote" tab="Remote" setTab={setTab}>
            <I n="Remote Card" to="/components/app/remote-card"><RemoteCard title="Activate climate" status="inactive" /></I>
            <I n="Remote Card" to="/components/app/remote-card"><RemoteCard title="Remote parking" status="error" message="Preconditions not met" /></I>
          </Phone>
        </figure>
        <figure className="ax-fig"><figcaption className="bd-cap">Notifications</figcaption>
          <Phone title="Notifications" bar="title" tab="Alerts" setTab={setTab}>
            <I n="Header Tabs" to="/components/app/tabs"><AppTabs selected={alerts} onChange={setAlerts} /></I>
            <I n="Banner" to="/components/app/banner"><Banner /></I>
            {NOTES.map(([t, d, b], i) => <I key={i} n="Notification Row" to="/components/app/notification-row"><NotificationRow title={t} date={d} body={b} /></I>)}
          </Phone>
        </figure>
        {/* Talking to Ask Bentley: a dark screen in every mode, because the orb is light on black */}
        <figure className="ax-fig"><figcaption className="bd-cap">Ask Bentley</figcaption>
          <DeviceFrame platform="ios">
            <div className="ax-screen ax-ask" data-theme="bentley">
              <I n="Nav Bar" to="/components/app/nav-bar"><Bar title="Ask Bentley" bar="title" /></I>
              <div className="ax-ask-body">
                <p className="ax-ask-you">Warm the car for seven tomorrow</p>
                <I n="Ask Bentley" to="/components/assistant/ask-bentley"><AskBentley state="Speaking" size={300} /></I>
                <p className="ax-ask-say">The cabin will be at 21° by 07:00. Shall I warm the seats as well?</p>
                <div className="ax-ask-acts ctl-stage ctl-car" data-theme="bentley">
                  <I n="Buttons" to="/components/controls/button"><button type="button" className="ctl-btn primary lg full"><span>Warm the seats</span></button></I>
                  <I n="Buttons" to="/components/controls/button"><button type="button" className="ctl-btn secondary lg full"><span>Not now</span></button></I>
                  <I n="Buttons" to="/components/controls/button"><button type="button" className="ctl-btn tertiary icon" aria-label="Speak"><Icon name="mic" size={24} /></button></I>
                </div>
              </div>
            </div>
          </DeviceFrame>
        </figure>
      </div></Inspector>
    </article>
  )
}
