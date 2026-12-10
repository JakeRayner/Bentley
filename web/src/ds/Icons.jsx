// Icons and Telltales: the Figma board "04 Icons and telltales" (light 37:2, dark 381:21614) drawn live.
// Every glyph is inline SVG built from the vector paths exported from Figma (Icons.data.js).
import React from 'react'
import './board.css'
import './Icons.css'
import { ICONS, ICON_GROUPS, TELLTALES } from './Icons.data.js'

// Section titles are Title Case on the site; the icon names stay as written on the board.
const GROUP_TITLE = {
  'Navigation': 'Navigation',
  'Vehicle': 'Vehicle',
  'Climate and comfort': 'Climate and Comfort',
  'Journey and media': 'Journey and Media',
  'Status': 'Status',
  'Torcal set': 'Torcal Set',
}

// The Sizes row shows the Lock icon at every size.
const LOCK = ICONS.find(icon => icon.name === 'Lock').paths

// Sizes row: [box size, centre x on the board, label lines]
const SIZES = [
  [16, 18, ['16px', 'Dense']],
  [20, 140, ['20', 'Buttons']],
  [24, 268, ['24', 'Default']],
  [32, 394, ['32', 'Large']],
  [48, 530, ['48 HMI']],
]

// Colour rules: [name, hex, meaning, token]
const RULES = [
  ['Red', '#F2453D', 'Danger. Stop or act now.', 'telltale/red'],
  ['Amber', '#FFB020', 'Caution. Check soon, or a system is limited.', 'telltale/amber'],
  ['Green', '#3FCF6E', 'A function is on.', 'telltale/green'],
  ['Blue', '#3D7DFF', 'Main beam on.', 'telltale/blue'],
  ['White', '#FFFFFF', 'Information or standby.', 'telltale/white'],
]

const PLACEMENT = [
  'Always in a fixed position inside the reserved telltale bands of the cluster (see Device frames). Never covered by pop-ups, widgets or animation.',
  'Regulated colours only. They never follow the Curation mood, the theme or Detox.',
  'Lamp check: every telltale lights briefly at start-up.',
  'Red telltales pair with a chime and a message in the cluster; amber telltales with a message only.',
  'Minimum size and luminance are validated on the target display, by day and by night.',
  'Turn signals sit at the outer edges; safety-critical red telltales nearest the driver’s line of sight.',
]

// A library icon: 24 x 24 box, 1 px line at any size, the colour of the text around it.
function Glyph({ paths, size = 24 }) {
  return (
    <svg className="ico-svg" width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
      {paths.map(([d, x, y, kind], i) => kind === 'f'
        ? <path key={i} d={d} transform={`translate(${x} ${y})`} fill="currentColor" />
        : <path key={i} d={d} transform={`translate(${x} ${y})`} stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" vectorEffect="non-scaling-stroke" />)}
    </svg>
  )
}

// A telltale: 32 x 32 box, its regulated colour whatever the theme.
function TelltaleGlyph({ colour, paths }) {
  return (
    <svg className="ico-svg" width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true" focusable="false">
      {paths.map((p, i) => {
        const [d, x, y, kind] = p
        if (kind === 't') {
          const [, , , , w, h, size] = p
          return <text key={i} x={x + w / 2} y={y + h / 2} fill={colour} fontFamily="Bentley, sans-serif" fontWeight="600" fontSize={size} textAnchor="middle" dominantBaseline="central">{d}</text>
        }
        if (kind === 'f') return <path key={i} d={d} transform={`translate(${x} ${y})`} fill={colour} />
        return <path key={i} d={d} transform={`translate(${x} ${y})`} stroke={colour} strokeWidth={p[4]} />
      })}
    </svg>
  )
}

export default function Icons() {
  return (
    <article className="bd ico">
      <header><h1>Icons and Telltales</h1></header>

      <section className="bd-sec">
        <h2>Sizes</h2>
        <div className="bd-scroll" tabIndex={0} role="group" aria-label="Icon sizes, scrolls sideways">
          <ul className="ico-sizes">
            {SIZES.map(([size, cx, lines]) => (
              <li key={size} className="ico-size" style={{ left: cx }}>
                <span className="ico-size-box"><Glyph paths={LOCK} size={size} /></span>
                <span className="ico-size-lab">{lines.map((l, i) => <span key={i}>{l}</span>)}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bd-sec ico-lib">
        <h2>Library</h2>
        {ICON_GROUPS.map(group => (
          <div key={group} className="ico-group">
            <h3>{GROUP_TITLE[group]}</h3>
            <ul className="ico-grid">
              {ICONS.filter(icon => icon.group === group).map(icon => (
                <li key={icon.name} className="ico-cell">
                  <Glyph paths={icon.paths} />
                  <span>{icon.name}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <div className="ico-tt">
        <header className="ico-tt-head">
          <p className="bd-lab">In-car</p>
          <h2>Telltales</h2>
        </header>

        <section className="bd-sec ico-rules-sec">
          <h3>Colour Rules</h3>
          <div className="bd-scroll" tabIndex={0} role="group" aria-label="Colour rules, scrolls sideways">
            <ul className="ico-rules">
              {RULES.map(([name, hex, meaning, token]) => (
                <li key={name} className="ico-rule">
                  <span className="ico-rule-sw" style={{ background: hex }} aria-hidden="true" />
                  <span className="ico-rule-name">{name}</span>
                  <span className="ico-rule-text">
                    <span>{meaning}</span>
                    <span className="ico-rule-token"><span>{token}</span><span>{hex}</span></span>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="ico-group">
          <h3>Telltales</h3>
          <ul className="ico-tiles">
            {TELLTALES.map(t => (
              <li key={t.name} className="ico-tile">
                <TelltaleGlyph colour={t.colour} paths={t.paths} />
                <span className="ico-tile-name">{t.name}</span>
                <span className="ico-tile-text">{t.description}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="ico-place">
          <h3>Placement and Behaviour</h3>
          <ol>
            {PLACEMENT.map(line => <li key={line}>{line}</li>)}
          </ol>
        </section>
      </div>
    </article>
  )
}
