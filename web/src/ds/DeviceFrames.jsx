// Device Frames: the Figma board "05 Device frames" (light 66:128, dark 381:22639) drawn as live frames.
// Every frame is real DOM built at its true pixel size and then shown at a fixed scale:
// web breakpoints 1:4, phones 1:2, in-car displays 1:2. The system parts at the end are 1:1.
import React from 'react'
import './board.css'
import './DeviceFrames.css'

const WEB_SCALE = 0.25
const PHONE_SCALE = 0.5
const CAR_SCALE = 0.5

// [name, width, height, grid]
const WEB = [
  ['Base', 360, 800, '4 columns, 16 gutter, 16 margin'],
  ['XS', 480, 900, '4 columns, 16 gutter, 24 margin'],
  ['S', 760, 1000, '8 columns, 16 gutter, 32 margin'],
  ['M', 1000, 900, '12 columns, 24 gutter, 40 margin'],
  ['L', 1300, 900, '12 columns, 24 gutter, 64 margin'],
  ['XL', 1760, 1000, '12 columns, 32 gutter, 1440 content centred'],
  ['2XL', 1920, 1080, '12 columns, 32 gutter, 1440 content centred'],
]

// [name, width, height, has an island, iPhone Duo pose]
// iPhone Duo (Apple HIG, Designing for iPhone Duo): the outer display has its camera in the top right corner with the
// status bar under it on the right edge; open in landscape the status bar stays on the right edge; open in portrait it
// sits in the top right corner. The inner camera is behind the display, so the open frames have no cut-out.
const IPHONE = [
  ['iPhone 17e', 390, 844, false],
  ['iPhone 17, 17 Pro, 18 Pro', 402, 874, true],
  ['iPhone Air', 420, 912, true],
  ['iPhone 17 Pro Max, 18 Pro Max', 440, 956, true],
  ['iPhone Duo, closed', 466, 678, false, 'closed'],
  ['iPhone Duo, open', 669, 951, false, 'open'],
  ['iPhone Duo, open, landscape', 951, 669, false, 'land'],
]

// [name, width, height]
const ANDROID = [
  ['Pixel 8', 412, 915],
  ['Pixel 8 Pro', 448, 998],
  ['Galaxy S24', 360, 780],
  ['Galaxy S24+', 384, 832],
  ['Galaxy S24 Ultra', 384, 824],
  ['Foldable, folded (compact)', 412, 917],
  ['Foldable, open (medium)', 700, 840],
  ['Foldable, open landscape (expanded)', 1280, 800],
]

// In-car zones: [label, x, y, width, height, kind]. The kind sets the fill, corner and where the label sits.
const STATUS = ['Status bar', 0, 0, 1668, 96, 'bar']
const CLIMATE = ['Climate status', 0, 1452, 1668, 140, 'bar']
const MENU = ['Menu', 48, 124, 560, 1296, 'panel']
const HEAD_UNIT = [
  ['Head unit, zones', [STATUS, ['Content', 0, 96, 1668, 974, 'content'], ['Curved area below the crease', 0, 1070, 1668, 382, 'curve'], CLIMATE]],
  ['Menu and two columns', [STATUS, CLIMATE, MENU, ['Column 1', 672, 124, 462, 1296, 'panel'], ['Column 2', 1158, 124, 462, 1296, 'panel']]],
  ['Menu and one column', [STATUS, CLIMATE, MENU, ['Column', 672, 124, 948, 1296, 'panel']]],
  ['Full screen', [STATUS, CLIMATE, ['Column 1', 48, 124, 774, 1296, 'panel'], ['Column 2', 846, 124, 774, 1296, 'panel']]],
  ['Car off', [['Goodbye header', 0, 0, 1668, 112, 'bar'], CLIMATE, ['Column 1', 48, 140, 774, 1280, 'panel'], ['Column 2', 846, 140, 774, 1280, 'panel']]],
]

const MESSAGES = [['Message', 180, 64, 400, 170, 'panel'], ['Message', 1340, 64, 400, 170, 'panel']]
const KOMBI_FIXED = [
  ['Range', 56, 250, 103, 38, 'chip'],
  ['Telltales', 56, 302, 228, 172, 'tell'],
  ['Telltales', 1724, 302, 148, 172, 'tell'],
  ['Mode\nGear', 1620, 294, 93, 90, 'chip'],
  ['Time', 1328, 448, 72, 38, 'chip'],
  ['Shortcuts', 900, 16, 120, 32, 'chip'],
]
const KOMBI = [
  ['Welcome', [...MESSAGES, ['Welcome', 760, 180, 400, 120, 'panel'], ...KOMBI_FIXED]],
  ['Single dial', [...MESSAGES, ['Dial', 770, 63, 380, 380, 'dial'], ...KOMBI_FIXED]],
  ['Two dials', [['Map', 518, 0, 904, 506, 'map'], ['Dial', 328, 63, 380, 380, 'dial'], ['Dial', 1231, 63, 380, 380, 'dial'], ...KOMBI_FIXED]],
]

// Holds a frame built at its true size and shows it at the given scale.
function Scaled({ w, h, scale, label, children }) {
  return (
    <div className="df-scaled" style={{ width: w * scale, height: h * scale }} role="img" aria-label={label}>
      <div className="df-real" style={{ width: w, height: h, transform: `scale(${scale})` }}>{children}</div>
    </div>
  )
}

function Item({ name, caption, children }) {
  return (
    <li className="df-item">
      <p className="df-name">{name}</p>
      <p className="df-cap">{caption}</p>
      {children}
    </li>
  )
}

// Status bar parts. Generic drawn shapes: signal bars, a fan and a cell.
function IosLevels() {
  return (
    <svg className="df-ios-levels" width="77.33" height="13" viewBox="0 0 77.33 13" aria-hidden="true" focusable="false">
      <rect x="0" y="8.24" width="3.29" height="4.75" rx="1" fill="currentColor" />
      <rect x="5.35" y="6.02" width="3.29" height="6.97" rx="1" fill="currentColor" />
      <rect x="10.7" y="3.46" width="3.29" height="9.53" rx="1" fill="currentColor" />
      <rect x="16.04" y="0.66" width="3.29" height="12.33" rx="1" fill="currentColor" />
      <path d="M26.7 5.52A10.4 10.4 0 0 1 42.64 5.52M29.61 7.96A6.6 6.6 0 0 1 39.73 7.96" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M34.67 12.6L32.14 10.08A3.3 3.3 0 0 1 37.2 10.08Z" fill="currentColor" />
      <rect x="50" y="0" width="24.6" height="13" rx="4.2" fill="currentColor" />
      <rect x="75.6" y="4.4" width="1.73" height="4.2" rx="0.86" fill="currentColor" />
    </svg>
  )
}

function IosStatus({ island, dark }) {
  return (
    <div className={'df-ios-bar' + (dark ? ' df-dark' : '')}>
      <span className="df-ios-time">9:41</span>
      {island && <span className="df-island" />}
      <IosLevels />
    </div>
  )
}

// iPhone Duo status bar, the Figma component "iOS / Status bar, iPhone Duo": the time and one round status mark
// (battery ring, Wi-Fi, four signal dots). layout "side" stacks them (closed and open landscape), "top" sets them in a row (open portrait).
function DuoStatus({ layout, className = '' }) {
  return (
    <div className={`df-duo-status df-duo-${layout} ${className}`}>
      <span className="df-duo-time">9:41</span>
      <svg className="df-duo-mark" width="39" height="40" viewBox="0 0 39 40" aria-hidden="true" focusable="false">
        <path d="M3.78 28.58A18.15 18.15 0 1 1 35.22 28.58" fill="none" stroke="currentColor" strokeWidth="2.7" strokeLinecap="round" />
        <circle cx="8.83" cy="34.18" r="1.8" fill="currentColor" />
        <circle cx="15.73" cy="37.25" r="1.8" fill="currentColor" />
        <circle cx="23.27" cy="37.25" r="1.8" fill="currentColor" />
        <circle cx="30.17" cy="34.18" r="1.8" fill="currentColor" />
        <g transform="translate(-15.18 12.02)">
          <path d="M26.7 5.52A10.4 10.4 0 0 1 42.64 5.52M29.61 7.96A6.6 6.6 0 0 1 39.73 7.96" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M34.67 12.6L32.14 10.08A3.3 3.3 0 0 1 37.2 10.08Z" fill="currentColor" />
        </g>
      </svg>
    </div>
  )
}

// Wi-Fi, signal and battery, the vector from the Figma component "Android / Status bar".
function AndroidStatus({ dark }) {
  return (
    <div className={'df-and-bar' + (dark ? ' df-dark' : '')}>
      <span className="df-and-time">9:30</span>
      <span className="df-and-cam" />
      <svg className="df-and-levels" width="45.5" height="11.5" viewBox="0 0 45.5 11.5" aria-hidden="true" focusable="false">
        <path d="M7.5 11.5L0 2.7C4.3 -.9 10.7 -.9 15 2.7L7.5 11.5ZM19.5 11.5L30.5 .5L30.5 11.5L19.5 11.5ZM37.5 .5L43.5 .5L43.5 2L45.5 2L45.5 11.5L35.5 11.5L35.5 2L37.5 2L37.5 .5Z" />
      </svg>
    </div>
  )
}

function Phone({ os, name, w, h, island, duo }) {
  const unit = os === 'ios' ? 'points' : 'density-independent pixels'
  return (
    <Scaled w={w + 14} h={h + 14} scale={PHONE_SCALE} label={`${name} frame, ${w} by ${h} ${unit}`}>
      <div className={'df-phone df-phone-' + os + (duo ? ' df-phone-duo df-phone-duo-' + duo : '')}>
        <div className="df-screen">
          {duo === 'closed' && <span className="df-duo-cam" />}
          {duo
            ? <DuoStatus layout={duo === 'open' ? 'top' : 'side'} className="df-duo-placed" />
            : os === 'ios' ? <IosStatus island={island} /> : <AndroidStatus />}
          {os === 'ios'
            ? <span className="df-ios-home" />
            : <><span className="df-and-home" /><span className="df-and-gesture"><span className="df-and-handle" /></span></>}
        </div>
      </div>
    </Scaled>
  )
}

function Zone({ zone }) {
  const [label, x, y, w, h, kind] = zone
  return <div className={'df-zone df-zone-' + kind} style={{ left: x, top: y, width: w, height: h }}><span>{label}</span></div>
}

function HeadUnit({ name, zones }) {
  return (
    <Scaled w={1668} h={1592} scale={CAR_SCALE} label={`${name} wireframe, 1668 by 1592 pixels: ${zones.map(z => z[0].toLowerCase()).join(', ')}`}>
      <div className="df-wire">
        {zones.map((z, i) => <Zone key={i} zone={z} />)}
        <span className="df-crease" />
      </div>
    </Scaled>
  )
}

function Kombi({ name, zones }) {
  return (
    <Scaled w={1920} h={506} scale={CAR_SCALE} label={`${name} cluster wireframe, 1920 by 506 pixels: ${zones.map(z => z[0].replace('\n', ' ').toLowerCase()).join(', ')}, blocked by driver camera`}>
      <div className="df-wire">
        {zones.map((z, i) => <Zone key={i} zone={z} />)}
        <svg className="df-notch" width="645" height="92" viewBox="0 0 374 53" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M15.6396 25.3701C24.5141 9.69181 41.1367 0 59.1524 0H314.848C332.863 0 349.486 9.69183 358.36 25.3701L374 53H0L15.6396 25.3701Z" />
        </svg>
        <span className="df-notch-lab">Blocked by driver camera</span>
      </div>
    </Scaled>
  )
}

// embedded: rendered inside the Layout page, without its own page shell and title
export default function DeviceFrames({ shellLight, embedded }) {
  const Tag = embedded ? 'div' : 'article'
  return (
    <Tag className={(embedded ? 'df' : 'bd df') + (shellLight ? '' : ' df-night')}>
      {!embedded && <header><h1>Device Frames</h1></header>}

      <section className="bd-sec df-sec">
        <h2>Web Breakpoints</h2>
        <div className="bd-scroll" tabIndex={0} role="group" aria-label="Web breakpoints, scrolls sideways">
          <ul className="df-row">
            {WEB.map(([name, w, h, grid]) => (
              <Item key={name} name={<><span>{name}</span><span>{w}</span></>} caption={grid}>
                <div className="df-web" style={{ width: w * WEB_SCALE + 2, height: h * WEB_SCALE + 2 }} role="img" aria-label={`${name} frame, ${w} by ${h} pixels`} />
              </Item>
            ))}
          </ul>
        </div>
      </section>

      <section className="bd-sec df-sec">
        <h2>iPhone</h2>
        <div className="bd-scroll" tabIndex={0} role="group" aria-label="iPhone frames, scrolls sideways">
          <ul className="df-row">
            {IPHONE.map(([name, w, h, island, duo]) => (
              <Item key={name} name={name} caption={`${w} × ${h} pt`}>
                <Phone os="ios" name={name} w={w} h={h} island={island} duo={duo} />
              </Item>
            ))}
          </ul>
        </div>
      </section>

      <section className="bd-sec df-sec">
        <h2>Android</h2>
        <div className="bd-scroll" tabIndex={0} role="group" aria-label="Android frames, scrolls sideways">
          <ul className="df-row">
            {ANDROID.map(([name, w, h]) => (
              <Item key={name} name={name} caption={`${w} × ${h} dp`}>
                <Phone os="android" name={name} w={w} h={h} />
              </Item>
            ))}
          </ul>
        </div>
      </section>

      <section className="bd-sec df-parts">
        <h2>App OS Components</h2>
        <div className="df-grid">
          <div className="df-part">
            <h3>iOS / Status bar</h3>
            <div className="bd-scroll" tabIndex={0} role="group" aria-label="iOS status bar appearances, scrolls sideways">
              <div className="df-set df-set-ios">
                <div className="df-tile" role="img" aria-label="iOS status bar, light appearance"><IosStatus island /></div>
                <div className="df-tile df-dark" role="img" aria-label="iOS status bar, dark appearance"><IosStatus island dark /></div>
              </div>
            </div>
          </div>
          <div className="df-part">
            <h3>iOS / Status bar, iPhone Duo</h3>
            <div className="df-set df-set-duo">
              <div role="img" aria-label="iPhone Duo status bar, side layout: time above the status mark"><DuoStatus layout="side" /></div>
              <div role="img" aria-label="iPhone Duo status bar, top layout: time beside the status mark"><DuoStatus layout="top" /></div>
            </div>
          </div>
          <div className="df-part">
            <h3>iOS / Dynamic Island</h3>
            <span className="df-island-solo" role="img" aria-label="Dynamic Island, 126 by 37 points" />
          </div>
          <div className="df-part df-part-tight">
            <h3>Android / Status bar</h3>
            <div className="bd-scroll" tabIndex={0} role="group" aria-label="Android status bar appearances, scrolls sideways">
              <div className="df-set df-set-and">
                <div className="df-tile" role="img" aria-label="Android status bar, light appearance"><AndroidStatus /></div>
                <div className="df-tile df-dark" role="img" aria-label="Android status bar, dark appearance"><AndroidStatus dark /></div>
              </div>
            </div>
          </div>
          <div className="df-part df-part-tight">
            <h3>Android / Gesture bar</h3>
            <span className="df-and-gesture df-gesture-solo" role="img" aria-label="Android gesture bar, 412 by 24"><span className="df-and-handle" /></span>
          </div>
        </div>
      </section>

      <section className="bd-sec df-sec df-car">
        <h2>In-Car</h2>
        {/* 17 Dec (Jake): the car layout frames from Figma, Home template 1056:226491 and Kombi template 1044:51064 */}
        <div className="bd-scroll" tabIndex={0} role="group" aria-label="Car layouts, scrolls sideways">
          <ul className="df-row df-car-frames">
            <Item name="Head unit, home template" caption="1668 × 1592 px. Car and ring controls above the crease, widgets below it (S 292, M 608 × 292), page dots, climate strip">
              <img className="df-car-img" src="./ds/layout/home-template.png" width="834" height="796" alt="Head unit home template: status bar, car and ring controls zone, the crease, two medium widgets and a small widget, page dots, climate strip" />
            </Item>
          </ul>
        </div>
        <ul className="df-row df-kombi-frames">
            {/* 16 Dec (Jake): both Kombi templates in the deck style, Figma slide instances 1108:66680 (single dial) and 1108:66804 (dual dial), exactly as they are; stacked full width so both show */}
            <Item name="Kombi, single dial template" caption="1920 × 506 px. One dial in the centre, a message either side">
              <img className="df-car-img df-kombi-img" src="./ds/layout/kombi-template-single.png" width="1440" height="380" alt="Kombi single dial template: a dial in the centre, a message zone left and right, telltale zones, the zone blocked by the driver camera" />
            </Item>
            <Item name="Kombi, dual dial template" caption="1920 × 506 px. Two dials, the centre view between them">
              <img className="df-car-img df-kombi-img" src="./ds/layout/kombi-template-dual.png" width="1440" height="380" alt="Kombi dual dial template: a dial left and right, the centre view between them, telltale zones, the zone blocked by the driver camera" />
            </Item>
        </ul>
      </section>
    </Tag>
  )
}
