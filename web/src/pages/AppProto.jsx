// Example: the app, built from design system app components only, as the Figma screens
// "App A, Dashboard", "App A, Car remote" and "App A, Notifications" (2 App, Now, Design System Applied).
import React, { useState } from 'react'
import '../ds/board.css'
import '../ds/AppComponents.css'
import '../ds/Controls.css'
import { IosNavBar, NavAction, IosTabBar, CarCarousel, Greeting, VehicleNameAndStatus, Range, InfoCell, RemoteCard, AppButton, AppTabs, Banner, NotificationRow, DeviceFrame } from '../ds/AppComponents.jsx'
import './appx.css'

const ACTIONS = [<NavAction key="s" icon="search" label="Search" />, <NavAction key="b" icon="bell" label="Notifications" />]
const Bar = ({ title }) => <div className="ax-nav"><IosNavBar type="standard" title={title}>{ACTIONS}</IosNavBar></div>
const NOTES = [
  ['Torcal locked', '29 November 2026, 08:46', 'Your Torcal was locked successfully.'],
  ['Charging complete', '28 November 2026, 23:10', 'Your Torcal is charged to 80%.'],
  ['Climate ready', '28 November 2026, 07:30', 'The cabin is at 21°C for your journey.'],
  ['Torcal locked', '27 November 2026, 18:02', 'Your Torcal was locked successfully.'],
  ['Service reminder', '26 November 2026, 09:00', 'Your service is due in 225 days. Book a visit.'],
]
function Phone({ tab, setTab, children, title }) {
  return (
    <DeviceFrame platform="ios">
      <div className="ax-screen">
        <Bar title={title} />
        <div className="ax-body">{children}</div>
        <div className="ax-tabs"><IosTabBar selected={tab} onSelect={setTab} /></div>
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
      <header className="pp-head"><h1>App</h1><p className="pp-desc">Dashboard, Car remote and Notifications, built from the app components only, as the Figma designs.</p></header>
      <div className="ax-row">
        <figure className="ax-fig"><figcaption className="bd-cap">Dashboard</figcaption>
          <Phone title="Dashboard" tab={tab} setTab={setTab}>
            <CarCarousel index={car} onChange={setCar} />
            <Greeting />
            <VehicleNameAndStatus><AppButton icon="lock" label="Lock" /><AppButton icon="unlock" label="Unlock" /></VehicleNameAndStatus>
            <Range />
            <div className="ax-cells"><InfoCell icon="gauge" label="Mileage" value="1,919 mi" width="half" /><InfoCell icon="sun" label="Lights" value="Off" width="half" /></div>
          </Phone>
        </figure>
        <figure className="ax-fig"><figcaption className="bd-cap">Car Remote</figcaption>
          <Phone title="Car remote" tab="Remote" setTab={setTab}>
            <RemoteCard title="Activate climate" status="inactive" />
            <RemoteCard title="Remote parking" status="error" message="Preconditions not met" />
          </Phone>
        </figure>
        <figure className="ax-fig"><figcaption className="bd-cap">Notifications</figcaption>
          <Phone title="Notifications" tab="Alerts" setTab={setTab}>
            <AppTabs selected={alerts} onChange={setAlerts} />
            <Banner />
            {NOTES.map(([t, d, b], i) => <NotificationRow key={i} title={t} date={d} body={b} />)}
          </Phone>
        </figure>
      </div>
    </article>
  )
}
